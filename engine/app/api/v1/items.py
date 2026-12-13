import io
import uuid
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from fastapi import APIRouter, File, HTTPException, Query, UploadFile
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy import Column, LargeBinary, String
from sqlalchemy.orm import Session, declarative_base

from app.core.database import SessionLocal
from app.ml.predict import predict

Base = declarative_base()


class ITEM(Base):
    __tablename__ = "items"
    __table_args__ = {"extend_existing": True}

    item_id = Column(String, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    original_image = Column(LargeBinary, nullable=True)  # image sent by user
    output_image = Column(LargeBinary, nullable=True)    # combined 1x3 plot received from AI


class ItemUploadResponse(BaseModel):
    item_id: str
    filename: str
    status: str
    message: str


router = APIRouter(prefix="/items", tags=["ITEMs"])


def build_comparison_plot_bytes(
    img_rgb: np.ndarray,
    prob_map: np.ndarray,
    pred_mask: np.ndarray,
) -> bytes:
    fig, axes = plt.subplots(1, 3, figsize=(15, 5))
    axes[0].imshow(img_rgb)
    axes[0].set_title("Satellite Image")
    axes[1].imshow(prob_map, cmap="jet")
    axes[1].set_title("Probability Map")
    axes[2].imshow(pred_mask, cmap="gray")
    axes[2].set_title("Predicted Lake Mask")

    for ax in axes:
        ax.axis("off")

    plt.tight_layout()

    buf = io.BytesIO()
    try:
        fig.savefig(buf, format="png", dpi=150)
        buf.seek(0)
        return buf.getvalue()
    finally:
        plt.close(fig)
        buf.close()


@router.post("/", response_model=ItemUploadResponse)
async def upload_item(file: UploadFile = File(...)):
    db: Session = SessionLocal()
    try:
        item_id = str(uuid.uuid4())
        contents = await file.read()
        await file.seek(0)

        img_rgb, prob_map, pred_mask = await predict(file)
        output_bytes = build_comparison_plot_bytes(img_rgb, prob_map, pred_mask)

        new_item = ITEM(
            item_id=item_id,
            filename=file.filename or "upload.png",
            original_image=contents,
            output_image=output_bytes,
        )

        db.add(new_item)
        db.commit()
        db.refresh(new_item)

        return ItemUploadResponse(
            item_id=item_id,
            filename=new_item.filename,
            status="success",
            message="Image processed and output plot saved successfully",
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()


@router.get("/")
def get_items():
    db: Session = SessionLocal()
    try:
        items = db.query(ITEM).all()
        return [{"item_id": item.item_id, "filename": item.filename} for item in items]
    finally:
        db.close()


@router.get("/{item_id}")
def get_item(item_id: str):
    db: Session = SessionLocal()
    try:
        doc = db.query(ITEM).filter(ITEM.item_id == item_id).first()
    finally:
        db.close()

    if not doc:
        raise HTTPException(status_code=404, detail="ITEM not found")

    return {"item_id": doc.item_id, "filename": doc.filename}


@router.delete("/{item_id}")
def delete_item(item_id: str):
    db: Session = SessionLocal()
    try:
        doc = db.query(ITEM).filter(ITEM.item_id == item_id).first()
        if not doc:
            raise HTTPException(status_code=404, detail="ITEM not found")
        db.delete(doc)
        db.commit()
        return {"status": "deleted", "item_id": item_id}
    finally:
        db.close()


@router.get("/{item_id}/download")
def download_item(
    item_id: str,
    kind: str = Query("original", pattern="^(original|output|mask)$"),
):
    db: Session = SessionLocal()
    try:
        doc = db.query(ITEM).filter(ITEM.item_id == item_id).first()
    finally:
        db.close()

    if not doc:
        raise HTTPException(status_code=404, detail="ITEM not found")

    is_output = kind in ("output", "mask")
    blob = doc.output_image if is_output else doc.original_image
    if not blob:
        raise HTTPException(status_code=404, detail=f"{kind} image not found")

    out_name = f"output_{doc.filename}.png" if is_output else doc.filename
    return Response(
        content=blob,
        media_type="image/png" if is_output else "application/octet-stream",
        headers={"Content-Disposition": f'inline; filename="{out_name}"'},
    )