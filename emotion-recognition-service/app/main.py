from datetime import datetime, timedelta, date
from typing import Dict, List, Counter

from fastapi import FastAPI, UploadFile, File, Request
from fastapi.responses import JSONResponse
from deepface import DeepFace
import cv2
import tempfile

from sqlalchemy import func, select
from starlette.middleware.cors import CORSMiddleware

from app.database import GroupEmotions, session, EmotionalProfile
from app.dto import EmotionsRequest
from app.recommendation import get_recommendations

app = FastAPI(title="Crowd Emotion Recognition Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/analyze")
async def analyze_crowd_emotions(file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    img = cv2.imread(tmp_path)
    if img is None:
        return JSONResponse({"error": "Invalid image"}, status_code=400)

    try:
        results = DeepFace.analyze(
            img_path=tmp_path,
            actions=['emotion'],
            enforce_detection=False
        )
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

    faces = results if isinstance(results, list) else [results]

    emotion_summary = {}
    for face in faces:
        dominant = face.get("dominant_emotion", "unknown")
        emotion_summary[dominant] = emotion_summary.get(dominant, 0) + 1

    # calculate AEP
    aep = {}
    for face in faces:
        for emotion, value in face["emotion"].items():
            aep[emotion] = aep.get(emotion, 0) + value

    # calculate DGE
    if emotion_summary:
        max_val = max(emotion_summary.values())
        dge = [k for k, v in emotion_summary.items() if v == max_val]
    else:
        dge = ["none"]

    data = {
        "total_faces": len(faces),
        "aggregated_emotional_profile": {k: v for k, v in sorted(aep.items(), key=lambda item: item[1], reverse=True)},
        "dominant_group_emotion": dge,
        "emotion_summary": emotion_summary,
        "details": faces
    }

    entity = GroupEmotions(**{
        "total_faces": data.get("total_faces"),
        "aggregated_emotional_profile": data.get("aggregated_emotional_profile"),
        "dominant_group_emotion": data.get("dominant_group_emotion"),
        "emotion_summary": data.get("emotion_summary"),
    })
    session.add(entity)
    session.commit()

    return data


@app.post("/emotional-profile")
async def create_emotional_profile(user_id: int, file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    img = cv2.imread(tmp_path)
    if img is None:
        return JSONResponse({"error": "Invalid image"}, status_code=400)

    try:
        results = DeepFace.analyze(
            img_path=tmp_path,
            actions=['emotion'],
            enforce_detection=False
        )
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

    faces = [results[0]] if isinstance(results, list) else [results]

    emotion_summary = {}
    for face in faces:
        dominant = face.get("dominant_emotion", "unknown")
        emotion_summary[dominant] = emotion_summary.get(dominant, 0) + 1

    # calculate AEP
    aep = {}
    for face in faces:
        for emotion, value in face["emotion"].items():
            aep[emotion] = aep.get(emotion, 0) + value

    # calculate DGE
    if emotion_summary:
        max_val = max(emotion_summary.values())
        dge = [k for k, v in emotion_summary.items() if v == max_val]
    else:
        dge = ["none"]

    entity = EmotionalProfile(
        user_id=user_id,
        aggregated_emotional_profile=aep,
        dominant_group_emotion=dge,
        emotion_summary=emotion_summary
    )

    session.add(entity)
    session.commit()

    return {"message": "created"}


@app.get("/")
def root():
    return {"message": "Crowd Emotion Recognition API is running"}


@app.get("/stats/day")
def get_stats_day(date: date):
    rows = session.query(GroupEmotions).filter(
        func.date_trunc('day', GroupEmotions.created_at) == func.date_trunc('day', date)
    ).all()

    print(f"Fetched {len(rows)} rows with ids: {[row.id for row in rows]}")

    if not rows:
        return {"aggregated_emotional_profile": {}, "dominant_group_emotion": []}

    # AEP - sum of all aggregated_emotional_profile
    aep: Dict[str, float] = {}
    for row in rows:
        for emotion, value in row.aggregated_emotional_profile.items():
            aep[emotion] = aep.get(emotion, 0) + value

    # DGE - dominant_group_emotion merged and take the most common
    all_dge: List[str] = []
    for row in rows:
        all_dge.extend(row.dominant_group_emotion)
    counts = Counter(all_dge)
    max_count = max(counts.values())
    dge = [emotion for emotion, cnt in counts.items() if cnt == max_count]

    return {
        "total_faces": sum([row.total_faces for row in rows]),
        "aggregated_emotional_profile": {k: v for k, v in sorted(aep.items(), key=lambda item: item[1], reverse=True)},
        "dominant_group_emotion": dge
    }


@app.post("/recommendations/calculate")
def calculate_recommendations(request: EmotionsRequest):
    return get_recommendations(request.emotions)


@app.post("/extended-emotional-profile")
async def get_extended_emotional_profile(user_id: int):
    q = (
        select(EmotionalProfile)
        .where(EmotionalProfile.user_id == user_id)
        .order_by(EmotionalProfile.created_at.desc())
        .limit(2)
    )

    result = session.execute(q)
    rows = result.scalars().all()

    current = rows[0] if len(rows) > 0 else None
    previous = rows[1] if len(rows) > 1 else None

    two_months_ago = datetime.utcnow() - timedelta(days=60)

    q_days = (
        select(func.date(EmotionalProfile.created_at))
        .where(
            EmotionalProfile.user_id == user_id,
            EmotionalProfile.created_at >= two_months_ago
        )
        .group_by(func.date(EmotionalProfile.created_at))
        .order_by(func.date(EmotionalProfile.created_at))
    )

    result_days = session.execute(q_days)
    days = [str(r[0]) for r in result_days.all()]

    is_regular = len(days) >= 7

    return {
        "current_emotions": {
            "emotions": current.aggregated_emotional_profile,
            "created_at": current.created_at.isoformat()
        } if current else None,
        "previous_emotions": {
            "emotions": previous.aggregated_emotional_profile,
            "created_at": previous.created_at.isoformat()
        } if previous else None,
        "days_visited": days,
        "is_regular": is_regular
    }


GOOD = {"happy", "surprise"}
BAD = {"sad", "fear", "angry", "disgust"}
NEUTRAL = {"neutral"}


def classify(change: float, emotion: str) -> float:
    if emotion in GOOD:
        return change
    if emotion in BAD:
        return -change
    return change


WEIGHTS = {
    "happy": 1.5,
    "surprise": 1.2,
    "neutral": 1,
    "sad": 1.0,
    "fear": 1.2,
    "angry": 1.3,
    "disgust": 1.1
}


@app.post("/predict")
async def predict(request: Request):
    data = await request.json()

    current = data["current_emotions"]["emotions"]
    previous = data["previous_emotions"]["emotions"]

    diffs = {}
    norm = {}
    weighted = {}

    for emo in current:
        diffs[emo] = current[emo] - previous.get(emo, 0)

    for emo, diff in diffs.items():
        norm[emo] = diff / max(current[emo], previous[emo])

    for emo, n in norm.items():
        signed = classify(n, emo)
        weighted[emo] = signed * WEIGHTS.get(emo)

    score = sum(weighted.values())

    dge = ['happy']
    if diffs[dge[0]] < 0.2:
        score = score * 1.1

    return {
        "diffs": diffs,
        "normalized": norm,
        "weighted": weighted,
        "score": score,
        "should_recommend_new_meal": score > 1.4,
        "should_recommend_discount": score < -1.6
    }
