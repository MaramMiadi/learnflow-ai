'use client';

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, ChevronRight, BookOpen, Clock, 
  CheckCircle2, Bot, Sparkles, Layout, PlayCircle,
  Menu, X, Loader2, Send
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/lib/store/authStore";
import { toast } from "sonner";

export default function LessonViewerPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuthStore();
  
  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [currentLesson, setCurrentLesson] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);

  // AI mini-chat state
  const [aiInput, setAiInput] = useState("");

  useEffect(() => {
    if (params.id && user) {
        fetchCourseAndLesson();
    }
  }, [params.id, params.lessonId, user]);

  const fetchCourseAndLesson = async () => {
    try {
        const [courseRes, enrollRes] = await Promise.all([
            fetch(`/api/courses/${params.id}`),
            fetch(`/api/courses/users/${user?.id}/courses/${params.id}/enrollment`)
        ]);

        if (courseRes.ok) {
            const data = await courseRes.json();
            setCourse(data);
            
            // Find current lesson
            const allLessons = (data.modules || []).flatMap((m: any) => m.lessons);
            const lesson = allLessons.find((l: any) => l.id === params.lessonId) || allLessons[0];
            setCurrentLesson(lesson);
        }

        if (enrollRes.ok) {
            const enrollData = await enrollRes.json();
            setEnrollment(enrollData);
        }
    } catch (err) {
        console.error("Failed to load lesson", err);
        toast.error("Could not load lesson content.");
    } finally {
        setIsLoading(false);
    }
  };

  const handleCompleteLesson = async () => {
    if (!enrollment || !course || isCompleting) return;
    
    setIsCompleting(true);
    try {
        const allLessons = (course.modules || []).flatMap((m: any) => m.lessons);
        const currentIndex = allLessons.findIndex((l: any) => l.id === currentLesson?.id);
        
        // Calculate progress percentage
        const progress = Math.min(100, Math.round(((currentIndex + 1) / allLessons.length) * 100));
        
        const res = await fetch(`/api/courses/enrollments/${enrollment.id}/progress?progress=${progress}`, {
            method: 'PATCH'
        });

        if (res.ok) {
            toast.success(`Progress updated to ${progress}%`);
            const nextLesson = allLessons[currentIndex + 1];
            if (nextLesson) {
                router.push(`/dashboard/courses/${course.id}/lessons/${nextLesson.id}`);
            } else {
                toast.success("Course completed! Great job.");
                router.push('/dashboard/my-courses');
            }
        }
    } catch (err) {
        console.error("Failed to update progress", err);
        toast.error("Failed to mark lesson as complete.");
    } finally {
        setIsCompleting(false);
    }
  };

  const handleAskAi = () => {
    if (!aiInput.trim()) return;
    // Just a placeholder for now - redirect to full tutor
    toast.info("Opening AI Master Tutor for this lesson...");
    router.push('/dashboard/ai-tutor');
  };

  if (isLoading) {
    return (
        <div className="h-screen flex items-center justify-center bg-background">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
    );
  }

  const allLessons = (course?.modules || []).flatMap((m: any) => m.lessons);
  const currentIndex = allLessons.findIndex((l: any) => l.id === currentLesson?.id);
  const nextLesson = allLessons[currentIndex + 1];
  const prevLesson = allLessons[currentIndex - 1];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar: Curriculum Navigation */}
      <AnimatePresence>
        {showSidebar && (
          <motion.div 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="w-80 border-r border-border/50 bg-card/60 backdrop-blur shrink-0 hidden lg:flex flex-col"
          >
            <div className="p-6 border-b border-border/50">
                <Link href="/dashboard/my-courses" className="text-xs font-bold text-muted-foreground hover:text-primary flex items-center gap-1 mb-4 transition-colors">
                    <ChevronLeft className="h-3 w-3" /> Back to My Courses
                </Link>
                <h2 className="font-black text-xl tracking-tight line-clamp-2 leading-tight">{course?.title}</h2>
                <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${enrollment?.progress || 0}%` }}></div>
                </div>
                <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground mt-2">{Math.round(enrollment?.progress || 0)}% COMPLETED</p>
            </div>
            <ScrollArea className="flex-1">
                <div className="p-4 space-y-6">
                    {(course?.modules || []).map((module: any, mIdx: number) => (
                        <div key={module.id} className="space-y-3">
                            <h3 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 px-2">{module.title}</h3>
                            <div className="space-y-1">
                                {(module.lessons || []).map((lesson: any) => {
                                    const isActive = lesson.id === currentLesson?.id;
                                    return (
                                        <Link 
                                            key={lesson.id} 
                                            href={`/dashboard/courses/${course.id}/lessons/${lesson.id}`}
                                            className={`flex items-center gap-3 p-3 rounded-xl text-sm transition-all ${
                                                isActive 
                                                ? "bg-primary text-primary-foreground font-bold shadow-md shadow-primary/20" 
                                                : "hover:bg-muted text-muted-foreground hover:text-foreground"
                                            }`}
                                        >
                                            <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${isActive ? "bg-white/20" : "bg-muted"}`}>
                                                {isActive ? <PlayCircle className="h-3.5 w-3.5" /> : lesson.order}
                                            </div>
                                            <span className="line-clamp-1">{lesson.title}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
         {/* Top Header */}
         <header className="h-16 border-b border-border/50 bg-background/60 backdrop-blur px-6 flex items-center justify-between z-20">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setShowSidebar(!showSidebar)} className="hidden lg:flex">
                    <Menu className="h-5 w-5" />
                </Button>
                <div className="h-4 w-px bg-border/50 hidden lg:block" />
                <h2 className="font-bold text-sm truncate max-w-md">{currentLesson?.title}</h2>
            </div>
            <div className="flex items-center gap-4">
                <Badge variant="outline" className="hidden sm:flex gap-1.5 border-border/50 py-1.5 px-3 rounded-lg font-bold">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    Interactive Lab
                </Badge>
                <Button 
                    onClick={handleCompleteLesson}
                    disabled={isCompleting}
                    className="rounded-xl gradient-primary text-primary-foreground border-0 font-bold px-4 shadow-lg shadow-primary/20"
                >
                    {isCompleting ? <Loader2 className="h-4 w-4 animate-spin text-primary-foreground" /> : "Complete Lesson"}
                </Button>
            </div>
         </header>

         {/* Content Area */}
         <div className="flex-1 flex overflow-hidden">
            <ScrollArea className="flex-1 h-full">
                <main className="max-w-4xl mx-auto px-6 py-12 pb-32">
                    {/* Placeholder for Video or Image */}
                    {currentLesson?.video_url && (
                        <div className="aspect-video bg-muted rounded-[2rem] mb-12 relative overflow-hidden shadow-2xl shadow-primary/10">
                            <iframe 
                                src={currentLesson.video_url.replace("watch?v=", "embed/")} 
                                className="w-full h-full border-0"
                                allowFullScreen
                            />
                        </div>
                    )}

                    <article className="prose prose-slate prose-invert max-w-none">
                        <h1 className="text-4xl font-black mb-8 tracking-tight">{currentLesson?.title}</h1>
                        <div className="text-lg leading-relaxed text-muted-foreground whitespace-pre-wrap">
                            {currentLesson?.content}
                        </div>
                    </article>

                    {/* Navigation Buttons */}
                    <div className="mt-20 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-6">
                         {prevLesson ? (
                             <Link href={`/dashboard/courses/${course.id}/lessons/${prevLesson.id}`} className="w-full sm:w-auto">
                                <Button variant="ghost" className="h-16 px-8 rounded-2xl group border-border/30 hover:bg-muted w-full">
                                    <ChevronLeft className="mr-3 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Previous Lesson</p>
                                        <p className="font-bold">{prevLesson.title}</p>
                                    </div>
                                </Button>
                             </Link>
                         ) : <div></div>}

                         {nextLesson && (
                             <Link href={`/dashboard/courses/${course.id}/lessons/${nextLesson.id}`} className="w-full sm:w-auto">
                                <Button className="h-16 px-8 rounded-2xl group gradient-primary text-primary-foreground border-0 w-full shadow-lg shadow-primary/20">
                                    <div className="text-right">
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Next Lesson</p>
                                        <p className="font-bold">{nextLesson.title}</p>
                                    </div>
                                    <ChevronRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                             </Link>
                         )}
                    </div>
                </main>
            </ScrollArea>

            {/* AI Tutor Mini Panel (Floating/Fixed Overlay) */}
            <div className="w-[450px] border-l border-border/50 hidden 2xl:flex flex-col bg-card/30 backdrop-blur-xl shrink-0">
                <div className="p-6 border-b border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20">
                            <Bot className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm">Contextual Tutor</h3>
                            <p className="text-[10px] text-success font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                                Analyzing Lesson Content
                            </p>
                        </div>
                    </div>
                    <Link href="/dashboard/ai-tutor">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Layout className="h-4 w-4" /></Button>
                    </Link>
                </div>
                <div className="flex-1 p-6 flex flex-col justify-end">
                    <Card className="bg-background border-border/50 rounded-[1.5rem] p-6 shadow-sm mb-6">
                        <p className="text-sm font-medium leading-relaxed">
                            Need help with <span className="text-primary font-bold">"{currentLesson?.title}"</span>? I've analyzed the content above and I'm ready to explain any concepts or debug your setup!
                        </p>
                    </Card>
                    <div className="relative group">
                        <Input 
                            placeholder="Ask about this lesson..." 
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleAskAi()}
                            className="h-14 px-6 rounded-2xl bg-background border-border shadow-sm focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                        />
                        <Button 
                            onClick={handleAskAi}
                            className="absolute right-2 top-2 h-10 w-10 p-0 rounded-xl gradient-primary text-primary-foreground border-0"
                        >
                            <Sparkles className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="text-[10px] text-center text-muted-foreground mt-4 font-bold uppercase tracking-widest">Powered by Llama-3 AI Engine</p>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}
