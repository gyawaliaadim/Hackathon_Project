# app/core/config.py
# app/core/paths.py

from pathlib import Path

APP_DIR = Path(__file__).resolve().parents[1]
ML_DIR = APP_DIR / "ml"
TRAINED_MODEL_DIR = ML_DIR / "trained_model"
DB_PATH = APP_DIR.parent / "db.db"   # -> engine/db.db

USE_CACHE = False
LLM_URL = "http://localhost:11434"
print(TRAINED_MODEL_DIR/"glacierlake_model.pth.zip")