from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import chat as chat_module
from app.api.v1 import items as items_module
from app.api.v1.chat import router as chat_router
from app.api.v1.items import router as items_router
from app.core.database import engine
from app.ml.predict import get_model


@asynccontextmanager
async def lifespan(app: FastAPI):
    items_module.Base.metadata.create_all(bind=engine)
    chat_module.Base.metadata.create_all(bind=engine)
    try:
        get_model()
        print("PlantVillage Keras model loaded.")
    except Exception as e:
        print(f"[startup] Model warmup skipped/failed: {e}")
    yield


app = FastAPI(title="PlantVillage Crop Disease API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/v1")
app.include_router(items_router, prefix="/v1")


@app.get("/")
def root():
    return {"status": "ok", "domain": "plantvillage"}