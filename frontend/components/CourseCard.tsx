'use client';

import { Star, Users, Clock, BookOpen, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import NextLink from "next/link";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    price: number | null;
    instructor_id?: string;
    instructor_name?: string;
    modules?: any[];
    enrollments?: any[];
    is_published?: boolean;
    progress?: number;
    category?: string;
    difficulty?: string;
    duration?: string;
  };
  showProgress?: boolean;
  onEnroll?: (id: string) => void;
}

export function CourseCard({ course, showProgress = false, onEnroll }: CourseCardProps) {
  const lessonCount = (course.modules || []).reduce((acc: number, mod: any) => acc + (mod.lessons || []).length, 0);
  const studentCount = (course.enrollments || []).length;

  return (
    <Card className="group flex flex-col h-full overflow-hidden border-border/50 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1.5 bg-card/60 backdrop-blur rounded-[2rem]">
        <div className="aspect-video bg-muted relative overflow-hidden shrink-0">
          <div className="absolute inset-0 gradient-primary opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
          <div className="absolute inset-0 flex items-center justify-center font-black text-primary/20 text-4xl tracking-tighter opacity-10 group-hover:scale-110 transition-transform duration-700">
             LEARNFLOW
          </div>
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-background/80 backdrop-blur-md text-foreground border-border/50 text-[10px] font-bold py-1">
              {course.category || "General"}
            </Badge>
            <Badge className={`border-0 text-[10px] font-bold py-1 ${course.price === 0 ? "bg-success/20 text-success" : "bg-primary/20 text-primary"}`}>
              {course.price === 0 ? "FREE" : `$${course.price}`}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6 flex flex-col flex-1 space-y-4">
          <div className="space-y-2 flex-1">
            <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
              {course.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {course.description}
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 border-y border-border/30 py-3">
             <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {studentCount} Learners</div>
             <div className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> {lessonCount} Lessons</div>
             <div className="flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-warning text-warning border-0" /> 5.0</div>
          </div>

          {showProgress && course.progress !== undefined && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-muted-foreground">Journey Progress</span>
                <span className="text-primary">{course.progress}%</span>
              </div>
              <Progress value={course.progress} className="h-2 rounded-full" />
            </div>
          )}

          <div className="pt-2 flex items-center justify-between gap-3">
            <NextLink href={`/courses/${course.id}`} className="flex-1">
                <Button variant="outline" className="w-full h-11 rounded-xl border-border/50 font-bold hover:bg-muted transition-all">
                   View Details
                </Button>
            </NextLink>
            {!showProgress && (
                <Button 
                    onClick={() => onEnroll?.(course.id)}
                    className="flex-1 h-11 rounded-xl gradient-primary text-primary-foreground border-0 font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.03] active:scale-95"
                >
                   Enroll Now
                   <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            )}
          </div>
        </CardContent>
    </Card>
  );
}
