from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import Column, DateTime, Integer, JSON, String, Text
from sqlalchemy.orm import declarative_base, Session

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


router = APIRouter(prefix="/chat", tags=["Chat"])


def generate_ai_reply(db: Session, item_id: str, question: str) -> str:
    try:
        from app.services.chat_services.chat_service import chat  # type: ignore

        res = chat(ChatRequest(item_id=item_id, question=question))
        if isinstance(res, str):
            return res
        if hasattr(res, "answer") and res.answer:
            return res.answer
    except Exception:
        pass

    return f"Received your question about item {item_id}: {question}"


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

        answer = generate_ai_reply(db, request.item_id, request.question)

        ai_msg = Message(
            item_id=request.item_id,
            role="assistant",
            content=answer,
        )
        db.add(ai_msg)
        db.commit()

        return ChatResponse(status="success", answer=answer)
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
                "created_at": msg.created_at,
                "contexts": msg.contexts,
            }
            for msg in messages
        ]
    finally:
        db.close()