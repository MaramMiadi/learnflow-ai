'use client';

import { use, useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, Clock, BookOpen, Users, Award, Heart, Play, CheckCircle2, ArrowLeft, Sparkles, Share2, Bot, Loader2 } from "lucide-react";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from "@/lib/store/authStore";
import { toast } from "sonner";

export default function CourseDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuthStore();
  
  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourseDetails();
  }, [id, user]);

  const fetchCourseDetails = async () => {
    try {
        const res = await fetch(`/api/courses/${id}`);
        if (res.ok) {
            const data = await res.json();
            setCourse(data);
            
            // If logged in, check if already enrolled
            if (user) {
                const enrollRes = await fetch(`/api/courses/users/${user.id}/courses/${id}/enrollment`);
                if (enrollRes.ok) {
                    const enrollData = await enrollRes.json();
                    setEnrollment(enrollData);
                }
            }
        } else {
            toast.error("Course not found");
            router.push('/courses');
        }
    } catch (err) {
        console.error("Failed to load course", err);
        toast.error("Failed to load course details");
    } finally {
        setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
        toast.error("Please login to enroll in this course.");
        router.push('/login');
        return;
    }

    if (enrollment) {
        // Redirect to first lesson
        const firstLessonId = course.modules?.[0]?.lessons?.[0]?.id;
        if (firstLessonId) {
            router.push(`/dashboard/courses/${course.id}/lessons/${firstLessonId}`);
        }
        return;
    }

    setEnrolling(true);
    try {
        const res = await fetch('/api/courses/enrollments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: user.id,
                course_id: course.id
            })
        });

        if (res.ok) {
            toast.success("Enrolled successfully! Happy learning.");
            const firstLessonId = course.modules?.[0]?.lessons?.[0]?.id;
            if (firstLessonId) {
                router.push(`/dashboard/courses/${course.id}/lessons/${firstLessonId}`);
            } else {
                router.push('/dashboard/my-courses');
            }
        } else {
            throw new Error("Enrollment failed");
        }
    } catch (err) {
        toast.error("Could not complete enrollment. Please try again.");
    } finally {
        setEnrolling(false);
    }
  };

  if (loading) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground font-black uppercase tracking-[0.2em] animate-pulse">Synchronizing Curriculum...</p>
        </div>
    );
  }

  if (!course) return null;

  const totalLessons = (course.modules || []).reduce((acc: number, m: any) => acc + (m.lessons?.length || 0), 0);

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <Link href="/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group">
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Course Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          {/* Hero Section */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20">Learning</Badge>
              <Badge variant="outline" className="border-border/50">Intermediate</Badge>
              {course.price > 0 && (
                <Badge className="bg-premium/10 text-premium border-premium/20">
                    <Sparkles className="h-3 w-3 mr-1" /> Premium
                </Badge>
              )}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">{course.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs text-primary">
                        {course.instructor_id.substring(0,2).toUpperCase()}
                    </div>
                    <span className="font-semibold text-muted-foreground">Expert Instructor</span>
                </div>
                <div className="flex items-center gap-1.5 bg-warning/10 text-warning px-2.5 py-1 rounded-full">
                    <Star className="h-4 w-4 fill-warning" />
                    <span className="font-bold">4.9</span>
                    <span className="text-xs opacity-80">(2.4k reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span className="font-medium">1.5k learners</span>
                </div>
            </div>
          </div>

          {/* Preview Video Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-video rounded-3xl bg-muted overflow-hidden relative border border-border/50 shadow-card group cursor-pointer"
          >
            <div className="absolute inset-0 gradient-primary opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary blur-2xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse" />
                <Button size="lg" className="rounded-full h-20 w-20 gradient-primary text-primary-foreground border-0 shadow-elevated relative z-10 group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 ml-1.5" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* What You'll Learn */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">What you'll master</h2>
            <Card className="border-border/50 shadow-card bg-card/50 backdrop-blur">
                <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        "Build production-grade applications with modern tools",
                        "Master complex architecture and best practices", 
                        "Collaborate on real-world projects and case studies", 
                        "Earn an industry-recognized certificate of completion", 
                        "24/7 personalized AI-powered tutoring support", 
                        "Interactive community and instructor feedback"
                    ].map((item) => (
                    <div key={item} className="flex items-start gap-3 group">
                        <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-success group-hover:text-white transition-colors">
                            <CheckCircle2 className="h-3.5 w-3.5 text-success group-hover:text-white" />
                        </div>
                        <span className="text-sm md:text-base text-muted-foreground group-hover:text-foreground transition-colors">{item}</span>
                    </div>
                    ))}
                </div>
                </CardContent>
            </Card>
          </section>

          {/* Syllabus */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Curriculum</h2>
                <span className="text-sm text-muted-foreground">{(course.modules || []).length} modules • {totalLessons} lessons</span>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {(course.modules || []).map((mod: any, i: number) => (
                <AccordionItem key={mod.id} value={mod.id} className="border border-border/50 rounded-2xl px-6 bg-card shadow-sm hover:shadow-md transition-all">
                  <AccordionTrigger className="text-lg font-bold hover:no-underline py-5 group">
                    <span className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground bg-muted w-6 h-6 rounded-full flex items-center justify-center font-mono">{i + 1}</span>
                        {mod.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <ul className="space-y-3 ml-10 border-l-2 border-muted pl-6">
                      {(mod.lessons || []).map((lesson: any, j: number) => (
                        <li key={lesson.id} className="flex items-center justify-between text-base group cursor-default">
                          <span className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                            <div className="w-2 h-2 rounded-full bg-muted group-hover:bg-primary transition-colors" />
                            {lesson.title}
                          </span>
                          <Clock className="h-4 w-4 text-muted-foreground/30" />
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sticky top-28"
          >
            <Card className="border-border/50 shadow-elevated overflow-hidden bg-background/80 backdrop-blur border-t-4 border-t-primary">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-baseline justify-between">
                  {course.price === 0 ? (
                    <div className="text-4xl font-black text-success">Free</div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black">${course.price}</span>
                        <span className="text-sm text-muted-foreground line-through opacity-50 ml-2">${(course.price * 1.5).toFixed(0)}</span>
                    </div>
                  )}
                  <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-tighter decoration-0">Enrollable</Badge>
                </div>

                <div className="space-y-3">
                    <Button 
                        onClick={handleEnroll}
                        disabled={enrolling}
                        className="w-full h-14 text-lg font-bold gradient-primary text-primary-foreground border-0 shadow-lg hover:shadow-primary/25 transition-all"
                    >
                        {enrolling ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : enrollment ? (
                            "Continue Learning"
                        ) : (
                            "Enroll Now"
                        )}
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 h-12">
                            <Heart className="h-4 w-4 mr-2" /> Wishlist
                        </Button>
                        <Button variant="outline" className="w-12 h-12 p-0">
                            <Share2 className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="space-y-4 pt-6 mt-6 border-t border-border/50 text-sm">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground">What's included</h4>
                  <div className="space-y-3 font-medium">
                    <div className="flex justify-between items-center group">
                      <span className="text-muted-foreground flex items-center gap-3"><Clock className="h-4 w-4 text-primary" /> Lifetime Access</span>
                      <span className="group-hover:text-primary transition-colors">Digital Edition</span>
                    </div>
                    <div className="flex justify-between items-center group">
                      <span className="text-muted-foreground flex items-center gap-3"><BookOpen className="h-4 w-4 text-primary" /> Resources</span>
                      <span className="group-hover:text-primary transition-colors">{totalLessons} lessons</span>
                    </div>
                    <div className="flex justify-between items-center group">
                      <span className="text-muted-foreground flex items-center gap-3"><Award className="h-4 w-4 text-primary" /> Certification</span>
                      <span className="text-success font-bold">Verified</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-muted/30 rounded-2xl">
                    <p className="text-[10px] text-center text-muted-foreground uppercase font-bold tracking-widest">30-Day Money Back Guarantee</p>
                </div>
              </CardContent>
            </Card>

            {/* AI Callout */}
            <div className="mt-6 p-6 rounded-3xl gradient-primary text-primary-foreground shadow-lg relative overflow-hidden group">
                <div className="relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
                        <Bot className="h-7 w-7" />
                    </div>
                    <div>
                        <p className="font-bold text-sm">Try our AI Tutor</p>
                        <p className="text-xs opacity-80">Ask questions about this course 24/7</p>
                    </div>
                </div>
                <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:scale-150 transition-transform">
                    <Sparkles className="h-20 w-20" />
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
