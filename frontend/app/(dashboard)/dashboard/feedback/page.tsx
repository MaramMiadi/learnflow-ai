'use client';

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Star, CheckCircle2, Brain, FileText, Bell, Sparkles, Send, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [difficulty, setDifficulty] = useState([3]);

  const handleSubmit = () => {
    if (rating === 0) {
        toast.error("Please provide a star rating before submitting.");
        return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    const steps = [
      { icon: <CheckCircle2 className="h-5 w-5" />, label: "Feedback received", done: true },
      { icon: <Brain className="h-5 w-5" />, label: "AI sentiment analysis", done: true },
      { icon: <FileText className="h-5 w-5" />, label: "Report saved to analytics", done: true },
      { icon: <Bell className="h-5 w-5" />, label: "Instructor notified", done: false },
    ];

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto py-12 space-y-8"
      >
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <div className="h-20 w-20 rounded-[2rem] bg-success/10 flex items-center justify-center mx-auto relative z-10 border border-success/20">
                <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
            <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-primary animate-pulse" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">Success!</h1>
          <p className="text-muted-foreground text-lg">Your feedback is being processed by our AI to help improve your future lessons.</p>
        </div>
        
        <Card className="border-border/50 shadow-elevated bg-card/60 backdrop-blur rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-10">
            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 transition-all ${step.done ? "bg-success/10 text-success shadow-sm" : "bg-muted text-muted-foreground opacity-50"}`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                      <span className={`text-base font-bold ${step.done ? "text-foreground" : "text-muted-foreground italic"}`}>{step.label}</span>
                  </div>
                  {step.done ? <CheckCircle2 className="h-4 w-4 text-success" /> : <div className="h-2 w-2 rounded-full bg-muted animate-ping" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Button variant="outline" onClick={() => setSubmitted(false)} className="w-full h-12 rounded-xl text-sm font-bold opacity-70 hover:opacity-100">Submit Another Review</Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 lg:pt-10">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-black tracking-tight">Course Feedback</h1>
        <p className="text-muted-foreground text-lg">Share your thoughts on <span className="text-primary font-bold">Advanced Next.js Architecture</span></p>
      </div>

      <Card className="border-border/50 shadow-elevated bg-card/60 backdrop-blur rounded-[2.5rem]">
        <CardContent className="p-10 space-y-8">
          {/* Star Rating */}
          <div className="space-y-4 text-center">
            <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground block">Overall Experience</Label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  onMouseEnter={() => setHoverRating(i)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(i)}
                  className="transition-transform active:scale-90 hover:scale-110"
                >
                  <Star className={`h-12 w-12 transition-all duration-300 ${(hoverRating || rating) >= i ? "fill-warning text-warning drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]" : "text-border"}`} />
                </button>
              ))}
            </div>
            <p className="text-sm font-bold text-warning h-4">
                {hoverRating === 5 || (hoverRating === 0 && rating === 5) ? "Exceptional!" : ""}
                {hoverRating === 4 || (hoverRating === 0 && rating === 4) ? "Great choice!" : ""}
                {hoverRating === 3 || (hoverRating === 0 && rating === 3) ? "Solid experience." : ""}
            </p>
          </div>

          {/* Text Feedback */}
          <div className="space-y-3">
            <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Your detailed thoughts</Label>
            <Textarea placeholder="What was your favorite part? Any improvements?" className="min-h-32 bg-background border-border/50 rounded-2xl p-4 text-base focus:ring-2 focus:ring-primary/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
            {/* Difficulty */}
            <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Course Difficulty</Label>
                <div className="flex justify-between text-[10px] font-black uppercase text-muted-foreground px-1 tracking-widest">
                    <span>Too Easy</span>
                    <span>Hard</span>
                </div>
                <Slider value={difficulty} onValueChange={setDifficulty} min={1} max={5} step={1} className="py-2" />
                <div className="text-center">
                    <Badge variant="secondary" className="px-3 py-1 rounded-full text-[10px] font-bold">LVL {difficulty[0]}</Badge>
                </div>
            </div>

            {/* Recommend */}
            <div className="flex items-center justify-between p-6 bg-muted/30 rounded-3xl border border-border/50">
                <div className="space-y-1">
                    <Label className="text-sm font-bold">Recommend?</Label>
                    <p className="text-[10px] text-muted-foreground">Would you suggest this to others?</p>
                </div>
                <Switch />
            </div>
          </div>

          <Button 
            className="w-full h-14 gradient-primary text-primary-foreground border-0 text-lg font-black shadow-lg shadow-primary/20 rounded-2xl transition-all active:scale-95 group" 
            onClick={handleSubmit}
          >
            Submit Professional Feedback
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
      <p className="text-center text-xs text-muted-foreground opacity-50 px-12 italic">Your feedback is anonymized before being sent to the AI sentiment analysis engine to protect your privacy.</p>
    </div>
  );
}
