from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class LessonBase(BaseModel):
    title: str
    content: str
    video_url: Optional[str] = None
    order: int

class LessonCreate(LessonBase):
    pass

class LessonUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    video_url: Optional[str] = None
    order: Optional[int] = None

class Lesson(LessonBase):
    id: str
    module_id: str

    class Config:
        from_attributes = True

class ModuleBase(BaseModel):
    title: str
    order: int

class ModuleCreate(ModuleBase):
    pass

class Module(ModuleBase):
    id: str
    course_id: str
    lessons: List[Lesson] = []

    class Config:
        from_attributes = True

class CourseBase(BaseModel):
    title: str
    description: str
    price: float = 0.0

class CourseCreate(CourseBase):
    instructor_id: str
    id: Optional[str] = None

class CourseUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    is_published: Optional[bool] = None

class Course(CourseBase):
    id: str
    instructor_id: str
    is_published: bool
    created_at: datetime
    updated_at: datetime
    modules: List[Module] = []

    class Config:
        from_attributes = True

class EnrollmentBase(BaseModel):
    user_id: str
    course_id: str

class EnrollmentCreate(EnrollmentBase):
    id: Optional[str] = None

class Enrollment(EnrollmentBase):
    id: str
    progress: float
    enrolled_at: datetime
    course: Optional[Course] = None

    class Config:
        from_attributes = True
