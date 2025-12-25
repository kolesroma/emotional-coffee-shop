import datetime

from sqlalchemy import create_engine, Column, Integer, JSON, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker

engine = create_engine(
    "postgresql+psycopg2://postgres:password@localhost:5431/coffee_robot"
)

Session = sessionmaker(bind=engine)
session = Session()

Base = declarative_base()


class GroupEmotions(Base):
    __tablename__ = "group_emotions"

    id = Column(Integer, primary_key=True, autoincrement=True)
    total_faces = Column(Integer, nullable=False)
    aggregated_emotional_profile = Column(JSON, nullable=False)
    dominant_group_emotion = Column(JSON, nullable=False)
    emotion_summary = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.now)


class EmotionalProfile(Base):
    __tablename__ = "emotional_profile"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, nullable=False)
    aggregated_emotional_profile = Column(JSON, nullable=False)
    dominant_group_emotion = Column(JSON, nullable=False)
    emotion_summary = Column(JSON, nullable=False)
    created_at = Column(DateTime(timezone=True), default=datetime.datetime.now)
