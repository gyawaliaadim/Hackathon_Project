import io
import json
import os
import warnings
from typing import Union

import numpy as np
import tensorflow as tf
from fastapi import File, UploadFile
from PIL import Image

warnings.filterwarnings("ignore")

working_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(working_dir, "trained_model", "crop_disease_model.keras")
class_names_path = os.path.join(working_dir, "trained_model", "class_names.json")

_model = None
_class_names = None


def get_model():
    global _model
    if _model is None:
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model not found at: {model_path}")
        _model = tf.keras.models.load_model(model_path)
    return _model


def get_class_names() -> list[str]:
    global _class_names
    if _class_names is None:
        if not os.path.exists(class_names_path):
            raise FileNotFoundError(f"class_names.json not found at: {class_names_path}")
        with open(class_names_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, list):
            _class_names = [str(item) for item in data]
        elif isinstance(data, dict):
            _class_names = [str(data[str(i)]) for i in range(len(data)) if str(i) in data]
        else:
            raise ValueError(f"Unsupported JSON format in {class_names_path}")
    return _class_names


def _get_target_size(model, default_size=(128, 128)) -> tuple[int, int]:
    shape = model.input_shape
    if isinstance(shape, list):
        shape = shape[0]
    height = shape[1] or default_size[0]
    width = shape[2] or default_size[1]
    return int(height), int(width)


def load_and_preprocess_image(image_input, target_size=(128, 128)):
    height, width = target_size[0], target_size[1]
    img = Image.open(image_input).convert("RGB")
    img = img.resize((width, height))
    img_array = np.array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = img_array.astype("float32") / 255.0
    return img_array


def predict_image_class(model, image_input, class_names: list[str]):
    target_size = _get_target_size(model, default_size=(128, 128))
    preprocessed_img = load_and_preprocess_image(image_input, target_size=target_size)
    predictions = model.predict(preprocessed_img, verbose=0)
    predicted_class_index = int(np.argmax(predictions, axis=1)[0])
    confidence = float(predictions[0][predicted_class_index])

    if 0 <= predicted_class_index < len(class_names):
        predicted_class_name = class_names[predicted_class_index]
    else:
        predicted_class_name = f"Class_{predicted_class_index}"

    return predicted_class_name, confidence, predicted_class_index


async def predict(
    file: Union[UploadFile, bytes, bytearray, Image.Image, io.BytesIO, str, os.PathLike] = File(...)
) -> dict:
    model = get_model()
    class_names = get_class_names()

    if isinstance(file, (bytes, bytearray)):
        if not file:
            raise ValueError("Uploaded file is empty")
        source = io.BytesIO(file)
    elif isinstance(file, Image.Image):
        buf = io.BytesIO()
        file.convert("RGB").save(buf, format="PNG")
        buf.seek(0)
        source = buf
    elif hasattr(file, "read"):
        contents = file.read()
        if hasattr(contents, "__await__"):
            contents = await contents
        if not contents:
            raise ValueError("Uploaded file is empty")
        source = io.BytesIO(contents)
    elif isinstance(file, (str, os.PathLike)):
        source = file
    else:
        raise TypeError(f"Unsupported input type for predict(): {type(file)}")

    disease_name, confidence, class_idx = predict_image_class(model, source, class_names)
    return {
        "disease": disease_name,
        "confidence": round(confidence, 4),
        "class_index": class_idx,
    }