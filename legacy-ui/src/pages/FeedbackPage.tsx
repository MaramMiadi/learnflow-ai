import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Star, CheckCircle2, Brain, FileText, Bell } from "lucide-react";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [difficulty, setDifficulty] = useState([3]);

  if (submitted) {
    const steps = [
      { icon: <CheckCircle2 className="h-5 w-5" />, label: "Feedback received", done: true },
      { icon: <Brain className="h-5 w-5" />, label: "AI analysis running", done: true },
      { icon: <FileText className="h-5 w-5" />, label: "Summary saved", done: true },
      { icon: <Bell className="h-5 w-5" />, label: "Instructor notified", done: false },
    ];

    return (
      <div className="max-w-lg mx-auto py-12 space-y-6">
        <div className="text-center">
          <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-8 w-8 text-success" />
          </div>
          <h1 className="text-2xl font-bold">Thank You!</h1>
          <p className="text-muted-foreground mt-2">Your feedback helps us improve</p>
        </div>
        <Card className="border-border/50 shadow-card">
          <CardContent className="p-6">
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${step.done ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                    {step.icon}
                  </div>
                  <span className={`text-sm font-medium ${step.done ? "" : "text-muted-foreground"}`}>{step.label}</span>
                  {i < steps.length - 1 && <div className="flex-1 border-b border-dashed border-border/50" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Button variant="outline" onClick={() => setSubmitted(false)} className="w-full">Submit Another</Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Course Feedback</h1>
        <p className="text-muted-foreground text-sm">Help us improve your learning experience</p>
      </div>

      <Card className="border-border/50 shadow-card">
        <CardContent className="p-6 space-y-6">
          {/* Star Rating */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Overall Rating</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  onMouseEnter={() => setHoverRating(i)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(i)}
                >
                  <Star className={`h-8 w-8 transition-colors ${(hoverRating || rating) >= i ? "fill-warning text-warning" : "text-border"}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Text Feedback */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Your Feedback</Label>
            <Textarea placeholder="Tell us what you think..." className="min-h-24 bg-muted/50" />
          </div>

          {/* Difficulty */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Difficulty Level</Label>
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>Too Easy</span>
              <span>Just Right</span>
              <span>Too Hard</span>
            </div>
            <Slider value={difficulty} onValueChange={setDifficulty} min={1} max={5} step={1} />
          </div>

          {/* Recommend */}
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Would you recommend this course?</Label>
            <Switch />
          </div>

          <Button className="w-full gradient-primary text-primary-foreground border-0 h-11 font-semibold" onClick={() => setSubmitted(true)}>
            Submit Feedback
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
