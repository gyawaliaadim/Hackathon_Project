import inspect
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import Column, DateTime, Integer, JSON, String, Text
from sqlalchemy.orm import Session, declarative_base

from app.api.v1.items import ITEM
from app.core.database import SessionLocal

Base = declarative_base()


class Message(Base):
    __tablename__ = "messages"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    item_id = Column(String, index=True, nullable=False)
    role = Column(String, nullable=False)  # "user" | "assistant"
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    contexts = Column(JSON, nullable=True)


class ChatRequest(BaseModel):
    item_id: str
    question: str


class ChatResponse(BaseModel):
    status: str
    answer: Optional[str] = None
    disease: Optional[str] = None


router = APIRouter(prefix="/chat", tags=["Chat"])


def _call_chat_service(chat_fn, item_id: str, question: str, disease: Optional[str]):
    params = inspect.signature(chat_fn).parameters
    if "disease" in params:
        return chat_fn(item_id=item_id, question=question, disease=disease)
    if len(params) == 1:
        return chat_fn(ChatRequest(item_id=item_id, question=question))
    return chat_fn(item_id, question)


def generate_ai_reply(db: Session, item_id: str, question: str) -> tuple[str, Optional[str]]:
    item = db.query(ITEM).filter(ITEM.item_id == item_id).first()
    disease = item.disease if item else None
    enriched_question = (
        f"[Detected crop/disease: {disease}] {question}" if disease else question
    )

    try:
        from app.services.chat_services.chat_service import chat  # type: ignore

        res = _call_chat_service(chat, item_id, enriched_question, disease)
        if isinstance(res, str):
            return res, disease
        if hasattr(res, "answer") and res.answer:
            return res.answer, disease
    except Exception as e:
        print(f"[chat] AI service fallback triggered: {e}")

    if disease:
        return (
            f"Detected condition: {disease}. "
            f"For '{question}', check leaf moisture, remove heavily infected foliage if needed, "
            f"and consult local agronomic guidance for treatment options.",
            disease,
        )
    return (
        f"Received your crop question about item {item_id}: {question}",
        None,
    )


@router.post("/", response_model=ChatResponse)
def chat_docs(request: ChatRequest):
    db: Session = SessionLocal()
    try:
        user_msg = Message(
            item_id=request.item_id,
            role="user",
            content=request.question,
        )
        db.add(user_msg)
        db.commit()

        answer, disease = generate_ai_reply(db, request.item_id, request.question)

        ai_msg = Message(
            item_id=request.item_id,
            role="assistant",
            content=answer,
        )
        db.add(ai_msg)
        db.commit()

        return ChatResponse(status="success", answer=answer, disease=disease)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()


@router.get("/")
def get_chat():
    return {"status": "ok"}


@router.get("/{item_id}")
def get_chat_history(item_id: str):
    db: Session = SessionLocal()
    try:
        messages = (
            db.query(Message)
            .filter(Message.item_id == item_id)
            .order_by(Message.created_at.asc())
            .all()
        )
        return [
            {
                "id": msg.id,
                "item_id": msg.item_id,
                "role": msg.role,
                "content": msg.content,
                "created_at": msg.created_at.isoformat() if msg.created_at else None,
                "contexts": msg.contexts,
            }
            for msg in messages
        ]
    finally:
        db.close()