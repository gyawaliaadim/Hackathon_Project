from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import chat as chat_module
from app.api.v1 import items as items_module
from app.api.v1.chat import router as chat_router
from app.api.v1.items import router as items_router
from app.core.database import engine

app = FastAPI(title="RAG Backend")

# CORS (so Next.js can talk to backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(chat_router, prefix="/v1")
app.include_router(items_router, prefix="/v1")


# Startup event (CRITICAL for local models)
@app.on_event("startup")
def startup_event():
    items_module.Base.metadata.create_all(bind=engine)
    chat_module.Base.metadata.create_all(bind=engine)
    print("Server started. Ready to process PDFs and queries!")


# Health check
@app.get("/")
def root():
    return {"status": "ok"}