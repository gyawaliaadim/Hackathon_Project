import inspect
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import Column, DateTime, Integer, JSON, String, Text
from sqlalchemy.orm import Session, declarative_base

from app.api.v1.items import ITEM
from app.core.database import SessionLocal

import os
import urllib.error
import urllib.request
import json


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

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434/api/chat")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "tinyllama")


def _ask_ollama(disease: Optional[str], question: str) -> Optional[str]:
    system_prompt = (
    "You are a concise agricultural and plant-pathology assistant helping with "
    "PlantVillage crop leaf disease questions. Give practical, clear advice. "
    "First explain what the disease is, then provide relevant recommendations."
)
    user_prompt = (
        f"Detected crop/disease: {disease}\nQuestion: {question}"
        if disease
        else f"Question: {question}"
    )

    payload = {
        "model": OLLAMA_MODEL,
        "stream": False,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
    }

    req = urllib.request.Request(
        OLLAMA_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            content = (data.get("message") or {}).get("content")
            return content.strip() if isinstance(content, str) and content.strip() else None
    except (urllib.error.URLError, TimeoutError, ValueError, KeyError) as e:
        print(f"[chat] Ollama request failed ({OLLAMA_URL}, model={OLLAMA_MODEL}): {e}")
        return None


def generate_ai_reply(db: Session, item_id: str, question: str) -> tuple[str, Optional[str]]:
    item = db.query(ITEM).filter(ITEM.item_id == item_id).first()
    disease = item.disease if item else None

    ollama_reply = _ask_ollama(disease, question)
    if ollama_reply:
        return ollama_reply, disease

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