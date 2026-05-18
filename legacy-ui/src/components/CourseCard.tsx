import { Star, Users, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import type { Course } from "@/data/mockData";

interface CourseCardProps {
  course: Course;
  showProgress?: boolean;
}

const categoryColors: Record<string, string> = {
  DevOps: "bg-primary/10 text-primary",
  Cloud: "bg-primary/10 text-primary",
  "AI & ML": "bg-premium/10 text-premium",
  "Web Development": "bg-success/10 text-success",
  "Data Science": "bg-warning/10 text-foreground",
  "UI/UX Design": "bg-premium/10 text-premium",
};

export function CourseCard({ course, showProgress = false }: CourseCardProps) {
  return (
    <Link to={`/courses/${course.id}`}>
      <Card className="group overflow-hidden border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer">
        <div className="aspect-video bg-muted relative overflow-hidden">
          <div className="absolute inset-0 gradient-primary opacity-20 group-hover:opacity-30 transition-opacity" />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={categoryColors[course.category] || "bg-muted text-muted-foreground"}>
              {course.category}
            </Badge>
            {course.isFree && (
              <Badge className="bg-success/10 text-success">Free</Badge>
            )}
            {course.isPremium && (
              <Badge className="bg-premium/10 text-premium">Premium</Badge>
            )}
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-card/90 backdrop-blur-sm rounded-md px-2 py-1 text-xs font-medium">
            <Clock className="h-3 w-3" />
            {course.duration}
          </div>
        </div>
        <CardContent className="p-4 space-y-3">
          <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {course.description}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{course.instructor}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="text-sm font-semibold">{course.rating}</span>
              <span className="text-xs text-muted-foreground">({course.reviewCount.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {course.enrollmentCount.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                {course.lessonsCount}
              </span>
            </div>
          </div>
          {showProgress && course.progress !== undefined && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-success">{course.progress}%</span>
              </div>
              <Progress value={course.progress} className="h-1.5" />
            </div>
          )}
          <div className="flex items-center justify-between pt-1 border-t border-border/50">
            {course.isFree ? (
              <span className="text-sm font-bold text-success">Free</span>
            ) : (
              <span className="text-sm font-bold">${course.price}</span>
            )}
            <Badge variant="outline" className="text-[10px]">{course.difficulty}</Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
