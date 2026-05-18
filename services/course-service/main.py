from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid

import models, schemas
from database import engine, get_db

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="LearnFlow AI Course Service")

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "course-service"}

# --- Courses ---

@app.get("/", response_model=List[schemas.Course])
def read_courses(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    courses = db.query(models.Course).filter(models.Course.is_published == True).offset(skip).limit(limit).all()
    return courses

@app.get("/{course_id}", response_model=schemas.Course)
def read_course(course_id: str, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    return course

@app.post("/", response_model=schemas.Course, status_code=status.HTTP_201_CREATED)
def create_course(course: schemas.CourseCreate, db: Session = Depends(get_db)):
    course_data = course.model_dump()
    if not course_data.get("id"):
        course_data["id"] = str(uuid.uuid4())
    db_course = models.Course(**course_data)
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

@app.patch("/{course_id}", response_model=schemas.Course)
def update_course(course_id: str, course: schemas.CourseUpdate, db: Session = Depends(get_db)):
    db_course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not db_course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    update_data = course.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_course, key, value)
    
    db.commit()
    db.refresh(db_course)
    return db_course

# --- Enrollments ---

@app.post("/enrollments", response_model=schemas.Enrollment)
def enroll_student(enrollment: schemas.EnrollmentCreate, db: Session = Depends(get_db)):
    # Check if already enrolled
    existing = db.query(models.Enrollment).filter(
        models.Enrollment.user_id == enrollment.user_id,
        models.Enrollment.course_id == enrollment.course_id
    ).first()
    
    if existing:
        return existing
        
    enroll_data = enrollment.model_dump()
    if not enroll_data.get("id"):
        enroll_data["id"] = str(uuid.uuid4())
    db_enrollment = models.Enrollment(**enroll_data)
    db.add(db_enrollment)
    db.commit()
    db.refresh(db_enrollment)
    return db_enrollment

@app.get("/users/{user_id}/enrollments", response_model=List[schemas.Enrollment])
def get_user_enrollments(user_id: str, db: Session = Depends(get_db)):
    return db.query(models.Enrollment).filter(models.Enrollment.user_id == user_id).all()

@app.get("/users/{user_id}/courses/{course_id}/enrollment", response_model=Optional[schemas.Enrollment])
def get_specific_enrollment(user_id: str, course_id: str, db: Session = Depends(get_db)):
    return db.query(models.Enrollment).filter(
        models.Enrollment.user_id == user_id,
        models.Enrollment.course_id == course_id
    ).first()

@app.patch("/enrollments/{enrollment_id}/progress")
def update_progress(enrollment_id: str, progress: float, db: Session = Depends(get_db)):
    enrollment = db.query(models.Enrollment).filter(models.Enrollment.id == enrollment_id).first()
    if not enrollment:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    
    enrollment.progress = progress
    db.commit()
    return {"message": "Progress updated", "progress": progress}

# --- Instructor Endpoints ---

@app.get("/instructor/{instructor_id}", response_model=List[schemas.Course])
def get_instructor_courses(instructor_id: str, db: Session = Depends(get_db)):
    return db.query(models.Course).filter(models.Course.instructor_id == instructor_id).all()

# --- Module & Lesson Management ---

@app.post("/{course_id}/modules", response_model=schemas.Module)
def create_module(course_id: str, module: schemas.ModuleCreate, db: Session = Depends(get_db)):
    mod_data = module.model_dump()
    if not mod_data.get("id"):
        mod_data["id"] = str(uuid.uuid4())
    db_module = models.Module(**mod_data, course_id=course_id)
    db.add(db_module)
    db.commit()
    db.refresh(db_module)
    return db_module

@app.post("/modules/{module_id}/lessons", response_model=schemas.Lesson)
def create_lesson(module_id: str, lesson: schemas.LessonCreate, db: Session = Depends(get_db)):
    lesson_data = lesson.model_dump()
    if not lesson_data.get("id"):
        lesson_data["id"] = str(uuid.uuid4())
    db_lesson = models.Lesson(**lesson_data, module_id=module_id)
    db.add(db_lesson)
    db.commit()
    db.refresh(db_lesson)
    return db_lesson

@app.get("/lessons/{lesson_id}", response_model=schemas.Lesson)
def read_lesson(lesson_id: str, db: Session = Depends(get_db)):
    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson

@app.patch("/lessons/{lesson_id}", response_model=schemas.Lesson)
def update_lesson(lesson_id: str, lesson: schemas.LessonUpdate, db: Session = Depends(get_db)):
    db_lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if not db_lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    
    update_data = lesson.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_lesson, key, value)
    
    db.commit()
    db.refresh(db_lesson)
    return db_lesson

# --- Seeding Helpers (Internal) ---

@app.post("/api/internal/seed")
def seed_data(db: Session = Depends(get_db)):
    # Simple seed for testing
    course_id = "1"
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        new_course = models.Course(
            id=course_id,
            title="Introduction to React",
            description="Master the basics of React and the ecosystem.",
            instructor_id="instructor-1",
            price=0.0,
            is_published=True
        )
        db.add(new_course)
        
        # Add a module
        mod_id = str(uuid.uuid4())
        module = models.Module(id=mod_id, course_id=course_id, title="Basics", order=1)
        db.add(module)
        
        # Add a lesson
        lesson = models.Lesson(
            id=str(uuid.uuid4()),
            module_id=mod_id,
            title="Setup",
            content="## Setup\nLearn how to setup your React environment.",
            order=1
        )
        db.add(lesson)
        db.commit()
        return {"message": "Database seeded"}
    return {"message": "Database already has data"}
