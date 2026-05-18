from fastapi import FastAPI, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
import datetime

import models
from database import engine, get_db

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="LearnFlow AI Analytics Service")

class EventLog(BaseModel):
    user_id: str
    event_type: str
    course_id: Optional[str] = None
    lesson_id: Optional[str] = None
    data: dict = {}

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "analytics-service"}

@app.post("/api/analytics/track")
def track_event(event: EventLog, db: Session = Depends(get_db)):
    db_event = models.AnalyticsEvent(
        user_id=event.user_id,
        course_id=event.course_id,
        lesson_id=event.lesson_id,
        event_type=event.event_type,
        data=event.data
    )
    db.add(db_event)
    db.commit()
    return {"status": "success"}

@app.get("/api/analytics/courses/{course_id}/stats")
def get_course_stats(course_id: str, db: Session = Depends(get_db)):
    # Simple aggregation for demonstration
    total_starts = db.query(models.AnalyticsEvent).filter(
        models.AnalyticsEvent.course_id == course_id,
        models.AnalyticsEvent.event_type == "lesson_start"
    ).count()
    
    total_completes = db.query(models.AnalyticsEvent).filter(
        models.AnalyticsEvent.course_id == course_id,
        models.AnalyticsEvent.event_type == "lesson_complete"
    ).count()
    
    return {
        "course_id": course_id,
        "total_lesson_starts": total_starts,
        "total_completions": total_completes,
        "completion_rate": (total_completes / total_starts * 100) if total_starts > 0 else 0
    }

@app.get("/api/analytics/users/{user_id}/study-time")
def get_user_study_time(user_id: str, db: Session = Depends(get_db)):
    # Calculate watch time from events
    watch_events = db.query(models.AnalyticsEvent).filter(
        models.AnalyticsEvent.user_id == user_id,
        models.AnalyticsEvent.event_type == "watch_time"
    ).all()
    
    total_seconds = sum([e.data.get("seconds", 0) for e in watch_events])
    return {
        "user_id": user_id,
        "total_study_minutes": round(total_seconds / 60, 2)
    }
