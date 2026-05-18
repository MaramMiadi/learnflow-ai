export enum UserRole {
  STUDENT = 'student',
  INSTRUCTOR = 'instructor',
  ADMIN = 'admin'
}

export interface AuthPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface CourseDTO {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  price: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LessonDTO {
  id: string;
  courseId: string;
  moduleId: string;
  title: string;
  content: string;
  videoUrl?: string;
  order: number;
}

export interface EnrollmentDTO {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  enrolledAt: string;
}

export interface FeedbackDTO {
  id: string;
  userId: string;
  courseId: string;
  content: string;
  rating: number;
  sentiment?: string;
}

export interface AnalyticsEventDTO {
  id: string;
  userId: string;
  eventType: 'view' | 'enrollment' | 'completion' | 'ai_query';
  data: Record<string, any>;
  timestamp: string;
}

export interface AIQuestionRequest {
  lessonId: string;
  userId: string;
  question: string;
  context: string;
}

export interface AIQuizResponse {
  questions: Array<{
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  }>;
}
