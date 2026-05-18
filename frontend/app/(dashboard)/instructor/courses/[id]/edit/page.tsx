'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Plus, ChevronLeft, Save, Loader2, GripVertical, 
  Trash2, Edit3, BookOpen, Layers, PlayCircle, 
  CheckCircle2, Rocket, Settings, Globe, X,
  Video, FileText, DollarSign, Layout
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function CourseEditorPage() {
  const params = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Editing state
  const [editingLesson, setEditingLesson] = useState<any>(null);
  const [editingMetadata, setEditingMetadata] = useState(false);

  // Metadata Form
  const [metaForm, setMetaForm] = useState({ title: '', description: '', price: 0 });
  // Lesson Form
  const [lessonForm, setLessonForm] = useState({ title: '', content: '', video_url: '' });

  useEffect(() => {
    fetchCourse();
  }, [params.id]);

  useEffect(() => {
    if (course) {
        setMetaForm({ 
            title: course.title, 
            description: course.description, 
            price: course.price 
        });
    }
  }, [course]);

  const fetchCourse = async () => {
    try {
        const res = await fetch(`/api/courses/${params.id}`);
        if (res.ok) {
            const data = await res.json();
            setCourse(data);
        }
    } catch (err) {
        console.error("Failed to fetch course", err);
        toast.error("Could not load course details.");
    } finally {
        setIsLoading(false);
    }
  };

  const updateCourseMetadata = async () => {
    setIsSaving(true);
    try {
        const res = await fetch(`/api/courses/${params.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(metaForm)
        });
        if (res.ok) {
            toast.success("Metadata updated!");
            setEditingMetadata(false);
            fetchCourse();
        }
    } catch (err) {
        toast.error("Failed to update metadata.");
    } finally {
        setIsSaving(false);
    }
  };

  const publishCourse = async () => {
    try {
        const res = await fetch(`/api/courses/${params.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_published: !course.is_published })
        });
        if (res.ok) {
            toast.success(course.is_published ? "Course unpublished" : "Course published!");
            fetchCourse();
        }
    } catch (err) {
        toast.error("Failed to update status.");
    }
  };

  const saveLesson = async () => {
    if (!editingLesson) return;
    setIsSaving(true);
    try {
        const res = await fetch(`/api/courses/lessons/${editingLesson.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lessonForm)
        });
        if (res.ok) {
            toast.success("Lesson saved!");
            setEditingLesson(null);
            fetchCourse();
        }
    } catch (err) {
        toast.error("Failed to save lesson.");
    } finally {
        setIsSaving(false);
    }
  };

  const startEditingLesson = (lesson: any) => {
    setEditingLesson(lesson);
    setLessonForm({
        title: lesson.title,
        content: lesson.content,
        video_url: lesson.video_url || ''
    });
  };

  const addModule = async () => {
    const title = prompt("Enter Module Title:");
    if (!title) return;

    try {
        const res = await fetch(`/api/courses/${params.id}/modules`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                title, 
                order: (course.modules || []).length + 1 
            })
        });

        if (res.ok) {
            toast.success("Module added!");
            fetchCourse();
        }
    } catch (err) {
        toast.error("Failed to add module.");
    }
  };

  const addLesson = async (moduleId: string) => {
    const title = prompt("Enter Lesson Title:");
    if (!title) return;

    try {
        const res = await fetch(`/api/courses/modules/${moduleId}/lessons`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                title, 
                content: "Start writing your lesson content here...",
                order: 1 // Default
            })
        });

        if (res.ok) {
            toast.success("Lesson added!");
            fetchCourse();
        }
    } catch (err) {
        toast.error("Failed to add lesson.");
    }
  };

  if (isLoading) {
    return (
        <div className="h-[70vh] flex items-center justify-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="space-y-8 pb-32">
      <div className="flex items-center justify-between">
        <Link href="/instructor/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to dashboard
        </Link>
        <div className="flex gap-4">
             <Link href={`/dashboard/courses/${course.id}/lessons/${(course.modules?.[0]?.lessons?.[0]?.id || '')}`}>
                <Button variant="outline" className="rounded-xl font-bold border-border/50">
                    Preview Course
                </Button>
             </Link>
             <Button 
                onClick={publishCourse}
                className={`rounded-xl border-0 font-bold px-6 ${course.is_published ? "bg-muted text-muted-foreground" : "gradient-primary text-primary-foreground"}`}
             >
                <Rocket className="mr-2 h-4 w-4" />
                {course.is_published ? "Unpublish Course" : "Publish Course"}
             </Button>
        </div>
      </div>

      {/* Lesson Editor Dialog */}
      <Dialog open={!!editingLesson} onOpenChange={(open) => !open && setEditingLesson(null)}>
        <DialogContent className="max-w-4xl sm:rounded-[2rem] p-0 overflow-hidden border-border/50 bg-background/95 backdrop-blur-xl">
            <DialogHeader className="p-8 pb-0 flex flex-row items-center justify-between">
                <div>
                    <DialogTitle className="text-2xl font-black tracking-tight">Edit Lesson</DialogTitle>
                    <DialogDescription className="font-medium">Refine your educational content and materials.</DialogDescription>
                </div>
            </DialogHeader>
            <div className="p-8 pt-6 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Lesson Title</Label>
                        <Input 
                            value={lessonForm.title}
                            onChange={(e) => setLessonForm({...lessonForm, title: e.target.value})}
                            placeholder="e.g. Introduction to Hooks"
                            className="h-12 rounded-xl"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Video URL (YouTube/Vimeo)</Label>
                        <div className="relative">
                            <Video className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                value={lessonForm.video_url}
                                onChange={(e) => setLessonForm({...lessonForm, video_url: e.target.value})}
                                placeholder="https://..."
                                className="h-12 pl-10 rounded-xl"
                            />
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Lesson Content (Markdown support)</Label>
                    <Textarea 
                        value={lessonForm.content}
                        onChange={(e) => setLessonForm({...lessonForm, content: e.target.value})}
                        className="min-h-[300px] rounded-[1.5rem] bg-muted/30 border-border/50 focus:ring-4 focus:ring-primary/10 transition-all p-6 text-base leading-relaxed"
                        placeholder="Write your lesson content here..."
                    />
                </div>
            </div>
            <DialogFooter className="p-8 pt-0 flex gap-3">
                <Button variant="ghost" onClick={() => setEditingLesson(null)} className="rounded-xl font-bold h-12">Cancel</Button>
                <Button onClick={saveLesson} disabled={isSaving} className="rounded-xl h-12 px-8 gradient-primary border-0 text-primary-foreground font-bold grow sm:grow-0">
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Metadata Editor Dialog */}
      <Dialog open={editingMetadata} onOpenChange={setEditingMetadata}>
        <DialogContent className="sm:max-w-[500px] sm:rounded-[2rem] p-8 border-border/50 bg-background/95 backdrop-blur-xl">
            <DialogHeader className="mb-6">
                <DialogTitle className="text-2xl font-black tracking-tight">Course Settings</DialogTitle>
                <DialogDescription className="font-medium">Update how your course appears in the storefront.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course Title</Label>
                    <Input 
                        value={metaForm.title}
                        onChange={(e) => setMetaForm({...metaForm, title: e.target.value})}
                        className="h-12 rounded-xl"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Description</Label>
                    <Textarea 
                        value={metaForm.description}
                        onChange={(e) => setMetaForm({...metaForm, description: e.target.value})}
                        className="rounded-xl min-h-[120px]"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course Price ($)</Label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            type="number"
                            value={metaForm.price}
                            onChange={(e) => setMetaForm({...metaForm, price: parseFloat(e.target.value)})}
                            className="h-12 pl-10 rounded-xl"
                        />
                    </div>
                </div>
            </div>
            <DialogFooter className="mt-8 flex gap-3">
                <Button variant="ghost" onClick={() => setEditingMetadata(false)} className="rounded-xl font-bold h-12">Cancel</Button>
                <Button onClick={updateCourseMetadata} disabled={isSaving} className="rounded-xl h-12 px-8 gradient-primary border-0 text-primary-foreground font-bold grow sm:grow-0">
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Update Details"}
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Course Metadata */}
        <div className="lg:col-span-1 space-y-6">
            <Card className="border-border/50 shadow-sm rounded-[2rem] bg-card/60 backdrop-blur overflow-hidden">
                <div className="h-32 bg-muted relative">
                    <div className="absolute inset-0 gradient-primary opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center font-black text-primary/30 text-xl tracking-tighter">COVER IMAGE</div>
                </div>
                <CardContent className="p-6 space-y-4">
                    <div className="space-y-1">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Title</Label>
                        <h2 className="text-xl font-bold">{course?.title}</h2>
                    </div>
                    <div className="space-y-1">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Description</Label>
                        <p className="text-sm text-muted-foreground leading-relaxed">{course?.description}</p>
                    </div>
                    <Button onClick={() => setEditingMetadata(true)} variant="secondary" size="sm" className="w-full font-bold">
                        <Edit3 className="mr-2 h-4 w-4" /> Edit Details
                    </Button>
                </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm rounded-[2rem] p-6 space-y-4 bg-primary/5 border-primary/10">
                <h4 className="font-bold flex items-center gap-2">
                    <Settings className="h-4 w-4 text-primary" />
                    Course Configuration
                </h4>
                <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Price</span>
                        <span className="font-bold">${course?.price}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Status</span>
                        <Badge className={course?.is_published ? "gradient-primary" : "bg-muted text-muted-foreground text-[10px]"}>
                            {course?.is_published ? "Published" : "Draft"}
                        </Badge>
                    </div>
                </div>
            </Card>
        </div>

        {/* Right Column: Curriculum Builder */}
        <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black tracking-tight">Curriculum</h2>
                <Button onClick={addModule} className="h-10 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 border-0 font-bold px-4">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Module
                </Button>
            </div>

            <div className="space-y-4">
                <AnimatePresence>
                    {(course?.modules || []).sort((a:any, b:any) => a.order - b.order).map((module: any, idx: number) => (
                        <motion.div
                            key={module.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                        >
                             <Card className="border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card/60 backdrop-blur">
                                <div className="p-5 bg-muted/20 border-b border-border/50 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                            {idx + 1}
                                        </div>
                                        <h3 className="font-bold text-lg">{module.title}</h3>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button onClick={() => addLesson(module.id)} variant="ghost" size="sm" className="font-bold text-xs text-primary hover:bg-primary/5">
                                            <Plus className="mr-1 h-3.5 w-3.5" /> Add Lesson
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <CardContent className="p-4 space-y-2">
                                     {(module.lessons || []).sort((a:any, b:any) => a.order - b.order).map((lesson: any, lIdx: number) => (
                                         <div key={lesson.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border/30 group hover:border-primary/30 transition-all">
                                             <div className="flex items-center gap-4">
                                                 <PlayCircle className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                                 <span className="font-medium group-hover:text-primary transition-colors">{lesson.title}</span>
                                             </div>
                                             <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                 <Button onClick={() => startEditingLesson(lesson)} variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-muted">
                                                     <Edit3 className="h-4 w-4" />
                                                 </Button>
                                                 <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive/50 hover:text-destructive">
                                                     <Trash2 className="h-4 w-4" />
                                                 </Button>
                                             </div>
                                         </div>
                                     ))}
                                     {(module.lessons || []).length === 0 && (
                                         <div className="text-center py-6 text-sm text-muted-foreground italic">
                                             Empty module. Add your first lesson!
                                         </div>
                                     )}
                                </CardContent>
                             </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {(course?.modules || []).length === 0 && (
                    <div className="text-center py-24 bg-muted/20 rounded-[2.5rem] border border-dashed border-border/50">
                        <Layers className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <h3 className="text-lg font-bold">Your curriculum is a blank canvas</h3>
                        <p className="text-muted-foreground text-sm max-w-xs mx-auto mt-1">Start by adding your first module, then populate it with amazing lessons.</p>
                        <Button onClick={addModule} className="mt-6 font-bold rounded-xl h-12 px-6">Create Initial Module</Button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
