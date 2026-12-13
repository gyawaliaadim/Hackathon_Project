def predict(image_bytes: bytes) -> dict:
    return {
        "plant": "Tomato",
        "disease": "Early blight",
        "is_healthy": False,
        "confidence": 0.93,
        "top_predictions": [
            {"label": "Tomato___Early_blight", "confidence": 0.93},
            {"label": "Tomato___Late_blight", "confidence": 0.05},
            {"label": "Tomato___healthy", "confidence": 0.02},
        ],
    }