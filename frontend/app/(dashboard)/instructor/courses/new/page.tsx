'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Bot, ChevronLeft, Sparkles, Wand2, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuthStore } from "@/lib/store/authStore";
import { toast } from "sonner";

export default function NewCoursePage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuthStore();
  const router = useRouter();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !user) return;

    setIsSubmitting(true);
    try {
        const res = await fetch('/api/courses/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title,
                description,
                instructor_id: user.id,
                price: 0 // Default for now
            })
        });

        if (res.ok) {
            const data = await res.json();
            toast.success("Course shell created! Let's build the curriculum.");
            router.push(`/instructor/courses/${data.id}/edit`);
        } else {
            throw new Error("Failed to create course");
        }
    } catch (err) {
        toast.error("Something went wrong. Please try again.");
        console.error(err);
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <Link href="/instructor/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
        <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to courses
      </Link>

      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight">Create New Course</h1>
        <p className="text-muted-foreground">Define the foundation of your upcoming learning experience.</p>
      </div>

      <Card className="border-border/50 shadow-elevated bg-card/60 backdrop-blur rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-10 space-y-8">
            <form onSubmit={handleCreate} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-bold ml-1">Course Title</Label>
                    <Input 
                        id="title"
                        placeholder="e.g. Mastering Next.js Advanced Patterns" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="h-14 px-6 rounded-2xl bg-background border-border/50 text-lg font-medium focus:ring-4 focus:ring-primary/10 transition-all"
                        required
                    />
                    <p className="text-[10px] text-muted-foreground ml-1">Try to keep it catchy and informative.</p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-bold ml-1">Brief Description</Label>
                    <Textarea 
                        id="description"
                        placeholder="What will students achieve by the end of this journey?" 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="min-h-[160px] px-6 py-4 rounded-2xl bg-background border-border/50 text-base leading-relaxed focus:ring-4 focus:ring-primary/10 transition-all"
                        required
                    />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <Button 
                        type="submit" 
                        disabled={isSubmitting || !title || !description}
                        className="h-14 flex-1 rounded-2xl gradient-primary text-primary-foreground border-0 font-bold text-lg shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                        ) : (
                            <>
                                Initialize Course
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </>
                        )}
                    </Button>
                    <Button 
                        type="button"
                        variant="outline"
                        className="h-14 px-8 rounded-2xl border-border/50 font-bold gap-2 text-muted-foreground hover:text-primary transition-all active:scale-95"
                    >
                        <Wand2 className="h-5 w-5" />
                        AI Assistance
                    </Button>
                </div>
            </form>

            <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-md">
                    <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-bold text-primary flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" />
                        Note from your AI Assistant
                    </p>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                        "Your title and description will be used to generate modules and lessons later. Precision here helps me build a better curriculum for you!"
                    </p>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
