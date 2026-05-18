from sqlalchemy import Column, String, Integer, Float, DateTime, JSON
from database import Base
import datetime

class AnalyticsEvent(Base):
    __tablename__ = "analytics_events"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    course_id = Column(String, index=True, nullable=True)
    lesson_id = Column(String, index=True, nullable=True)
    event_type = Column(String, index=True) # lesson_start, lesson_complete, watch_time, ai_query, quiz_score, feedback_sentiment
    data = Column(JSON) # Store extra metadata like watch duration, score, etc.
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

class CourseInsight(Base):
    __tablename__ = "course_insights"

    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(String, unique=True, index=True)
    total_enrollments = Column(Integer, default=0)
    avg_completion_rate = Column(Integer, default=0)
    avg_sentiment_score = Column(Float, default=0.0)
    last_updated = Column(DateTime, default=datetime.datetime.utcnow)
