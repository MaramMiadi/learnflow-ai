import { useParams, Link } from "react-router-dom";
import { courses } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, Clock, BookOpen, Users, Award, Heart, Play, CheckCircle2, ArrowLeft } from "lucide-react";

const syllabus = [
  { module: "Getting Started", lessons: ["Introduction", "Setting up your environment", "Course overview"] },
  { module: "Core Concepts", lessons: ["Fundamentals", "Key principles", "Hands-on exercise", "Quiz"] },
  { module: "Advanced Topics", lessons: ["Deep dive", "Best practices", "Real-world project", "Assessment"] },
  { module: "Final Project", lessons: ["Project brief", "Implementation", "Review & certification"] },
];

export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id) || courses[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/courses" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Banner */}
          <div className="aspect-video rounded-xl bg-muted overflow-hidden relative">
            <div className="absolute inset-0 gradient-primary opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button size="lg" className="rounded-full h-16 w-16 gradient-primary text-primary-foreground border-0">
                <Play className="h-6 w-6 ml-1" />
              </Button>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary/10 text-primary">{course.category}</Badge>
              <Badge variant="outline">{course.difficulty}</Badge>
              {course.isPremium && <Badge className="bg-premium/10 text-premium">Premium</Badge>}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="font-medium">{course.instructor}</span>
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                {course.rating} ({course.reviewCount.toLocaleString()} reviews)
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                {course.enrollmentCount.toLocaleString()} enrolled
              </span>
            </div>
          </div>

          {/* What You'll Learn */}
          <Card className="border-border/50 shadow-card">
            <CardContent className="p-6">
              <h2 className="font-bold text-lg mb-4">What You'll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {["Build production-ready applications", "Master core concepts and best practices", "Work with real-world projects", "Earn a verified certificate", "Access AI-powered tutoring", "Join a community of learners"].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Syllabus */}
          <div>
            <h2 className="font-bold text-lg mb-4">Course Syllabus</h2>
            <Accordion type="single" collapsible className="space-y-2">
              {syllabus.map((mod, i) => (
                <AccordionItem key={i} value={`mod-${i}`} className="border border-border/50 rounded-lg px-4">
                  <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    {mod.module}
                    <span className="text-xs text-muted-foreground ml-auto mr-2">{mod.lessons.length} lessons</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2">
                      {mod.lessons.map((lesson) => (
                        <li key={lesson} className="flex items-center gap-2 text-sm text-muted-foreground py-1">
                          <Play className="h-3 w-3" />
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Sticky Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20 border-border/50 shadow-elevated">
            <CardContent className="p-6 space-y-4">
              {course.isFree ? (
                <div className="text-3xl font-bold text-success">Free</div>
              ) : (
                <div className="text-3xl font-bold">${course.price}</div>
              )}
              <Button className="w-full gradient-primary text-primary-foreground border-0 h-12 font-semibold">
                Enroll Now
              </Button>
              <Button variant="outline" className="w-full">
                <Heart className="h-4 w-4 mr-2" /> Add to Wishlist
              </Button>
              <div className="space-y-3 pt-4 border-t border-border/50 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" /> Duration</span>
                  <span className="font-medium">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground flex items-center gap-2"><BookOpen className="h-4 w-4" /> Lessons</span>
                  <span className="font-medium">{course.lessonsCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground flex items-center gap-2"><Award className="h-4 w-4" /> Certificate</span>
                  <span className="font-medium text-success">Included</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
