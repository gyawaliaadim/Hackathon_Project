import uuid
from typing import Optional

from fastapi import APIRouter, File, HTTPException, Query, UploadFile
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy import Column, LargeBinary, String, Text
from sqlalchemy.orm import Session, declarative_base

from app.core.database import SessionLocal
from app.ml.predict import predict

Base = declarative_base()


class ITEM(Base):
    __tablename__ = "items"
    __table_args__ = {"extend_existing": True}

    item_id = Column(String, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    disease = Column(Text, nullable=True)
    original_image = Column(LargeBinary, nullable=True)


class ItemUploadResponse(BaseModel):
    item_id: str
    filename: str
    disease: Optional[str] = None
    confidence: Optional[float] = None
    status: str
    message: str


router = APIRouter(prefix="/items", tags=["ITEMs"])


def _parse_prediction(pred_result) -> tuple[str, Optional[float]]:
    if isinstance(pred_result, dict):
        disease = str(
            pred_result.get("disease")
            or pred_result.get("label")
            or pred_result.get("prediction")
            or "Unknown"
        ).strip()
        conf = pred_result.get("confidence")
        confidence = float(conf) if conf is not None else None
        return disease, confidence
    return str(pred_result).strip(), None


@router.post("/", response_model=ItemUploadResponse)
async def upload_item(file: UploadFile = File(...)):
    db: Session = SessionLocal()
    try:
        item_id = str(uuid.uuid4())
        contents = await file.read()
        if not contents:
            raise HTTPException(status_code=400, detail="Uploaded file is empty")
        pred_result = await predict(contents)
        disease_text, confidence = _parse_prediction(pred_result)

        new_item = ITEM(
            item_id=item_id,
            filename=file.filename or "leaf.png",
            disease=disease_text,
            original_image=contents,
        )

        db.add(new_item)
        db.commit()
        db.refresh(new_item)

        return ItemUploadResponse(
            item_id=item_id,
            filename=new_item.filename,
            disease=new_item.disease,
            confidence=confidence,
            status="success",
            message="Leaf image analyzed and disease saved successfully",
        )
    except HTTPException:
        db.rollback()
        raise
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
        return [
            {
                "item_id": item.item_id,
                "filename": item.filename,
                "disease": item.disease,
            }
            for item in items
        ]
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

    return {
        "item_id": doc.item_id,
        "filename": doc.filename,
        "disease": doc.disease,
    }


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
    kind: str = Query("original", pattern="^(original|disease)$"),
):
    db: Session = SessionLocal()
    try:
        doc = db.query(ITEM).filter(ITEM.item_id == item_id).first()
    finally:
        db.close()

    if not doc:
        raise HTTPException(status_code=404, detail="ITEM not found")

    if kind == "disease":
        return {"item_id": doc.item_id, "disease": doc.disease}

    if not doc.original_image:
        raise HTTPException(status_code=404, detail="Original image not found")

    return Response(
        content=doc.original_image,
        media_type="application/octet-stream",
        headers={"Content-Disposition": f'inline; filename="{doc.filename}"'},
    )