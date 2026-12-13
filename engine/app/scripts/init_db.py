# /app/scripts/init_db.py
from app.core.database import engine
from app.api.v1 import chat, items

items.Base.metadata.create_all(bind=engine)
chat.Base.metadata.create_all(bind=engine)
print("DB initialized")