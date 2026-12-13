import warnings
import cv2
import numpy as np
import segmentation_models_pytorch as smp
import torch
import albumentations as A
from albumentations.pytorch import ToTensorV2
from fastapi import File, UploadFile

from app.core.config import TRAINED_MODEL_DIR

warnings.filterwarnings("ignore")

device = "cpu"
MODEL_PATH = TRAINED_MODEL_DIR / "glacierlake_model.pth.zip"

model = smp.UnetPlusPlus(
    encoder_name="efficientnet-b3",
    encoder_weights="imagenet",
    in_channels=3,
    classes=1,
    activation=None,
).to(device)
model.eval()


def predict_lake_mask_tta(img: np.ndarray, threshold: float = 0.50, min_area: int = 50):
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    orig_h, orig_w = img_rgb.shape[:2]

    scales = [384, 512, 640]
    probs_accum = np.zeros((orig_h, orig_w), dtype=np.float32)

    tta_images = [
        img_rgb,
        np.fliplr(img_rgb),
        np.flipud(img_rgb),
        np.rot90(img_rgb, 1),
        np.rot90(img_rgb, 2),
        np.rot90(img_rgb, 3),
    ]

    with torch.no_grad():
        for scale in scales:
            scale_probs = np.zeros((orig_h, orig_w), dtype=np.float32)

            preprocess = A.Compose([
                A.Resize(scale, scale),
                A.Normalize(mean=(0.485, 0.456, 0.406), std=(0.229, 0.224, 0.225)),
                ToTensorV2(),
            ])

            for i, aug_img in enumerate(tta_images):
                x = preprocess(image=aug_img.copy())["image"].unsqueeze(0).float().to(device)
                prob = torch.sigmoid(model(x)).squeeze().cpu().numpy()

                if i == 1:
                    prob = np.fliplr(prob)
                elif i == 2:
                    prob = np.flipud(prob)
                elif i == 3:
                    prob = np.rot90(prob, -1)
                elif i == 4:
                    prob = np.rot90(prob, -2)
                elif i == 5:
                    prob = np.rot90(prob, -3)

                prob = cv2.resize(prob, (orig_w, orig_h), interpolation=cv2.INTER_LINEAR)
                scale_probs += prob

            probs_accum += scale_probs / len(tta_images)

    prob_map = probs_accum / len(scales)
    binary = (prob_map > threshold).astype(np.uint8)

    kernel = np.ones((3, 3), np.uint8)
    binary = cv2.morphologyEx(binary, cv2.MORPH_OPEN, kernel)
    binary = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel)

    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(binary, connectivity=8)
    filtered = np.zeros_like(binary)
    for lbl in range(1, num_labels):
        if stats[lbl, cv2.CC_STAT_AREA] >= min_area:
            filtered[labels == lbl] = 1

    return img_rgb, prob_map, filtered


async def predict(file: UploadFile = File(...)):
    contents = await file.read()
    np_arr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Uploaded file is not a valid image")
    return predict_lake_mask_tta(img)