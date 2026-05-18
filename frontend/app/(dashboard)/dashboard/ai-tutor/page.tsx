'use client';

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Sparkles, BookOpen, Brain, HelpCircle, Lightbulb, Loader2, Zap, RotateCcw } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/lib/store/authStore";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "ai" | "assistant";
  content: string;
}

const suggestions = [
  { icon: <HelpCircle className="h-4 w-4" />, label: "Explain Next.js Middleware" },
  { icon: <Brain className="h-4 w-4" />, label: "Test my knowledge" },
  { icon: <Zap className="h-4 w-4" />, label: "Optimize this code" },
  { icon: <BookOpen className="h-4 w-4" />, label: "Career roadmap" },
];

export default function GlobalAITutor() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);
  const { user } = useAuthStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Constants for global tutor context
  const DEFAULT_COURSE_ID = "general";
  const DEFAULT_LESSON_ID = "global_tutor";

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isAiThinking]);

  const loadHistory = async () => {
    try {
      const res = await fetch(`/api/ai-tutor/history/${user?.id}/${DEFAULT_LESSON_ID}`);
      if (res.ok) {
        const data = await res.json();
        
        const history = data.history.map((h: any, i: number) => ({
            id: `hist-${i}`,
            role: h.role,
            content: h.content
        }));
        if (history.length > 0) {
            setMessages(history);
        } else {
            setMessages([
                {
                  id: "welcome",
                  role: "ai",
                  content: `Greetings, ${user?.name || 'Explorer'}! I am your LearnFlow AI Tutor. 🤖 I can help you debug code, explain complex architectures, or even generate a personalized study plan. What's on your mind?`,
                },
            ]);
        }
      }
    } catch (err) {
      console.error("Failed to load AI history", err);
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isAiThinking || !user) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsAiThinking(true);

    try {
        const response = await fetch('/api/ai-tutor/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: user.id,
                courseId: DEFAULT_COURSE_ID,
                lessonId: DEFAULT_LESSON_ID,
                question: text
            })
        });

        if (!response.ok) throw new Error('AI Service unavailable');

        const reader = response.body?.getReader();
        if (!reader) throw new Error('Failed to read response');

        const aiMsgId = (Date.now() + 1).toString();
        setMessages((prev) => [...prev, { id: aiMsgId, role: "ai", content: "" }]);

        let fullContent = "";
        const decoder = new TextDecoder();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            fullContent += chunk;

            // Update the last message with the cumulative content
            setMessages((prev) => {
                const updated = [...prev];
                const last = updated[updated.length - 1];
                if (last && last.id === aiMsgId) {
                    last.content = fullContent;
                }
                return updated;
            });
        }
    } catch (error) {
        console.error('AI Error:', error);
        toast.error('The AI Tutor is currently taking a break. Please try again in a moment.');
        setMessages((prev) => prev.slice(0, -1)); // Remove the empty AI message if failed
    } finally {
        setIsAiThinking(false);
    }
  };

  const handleClearChat = async () => {
    if (!user) return;
    setMessages([]);
    try {
        await fetch(`/api/ai-tutor/history/${user.id}/${DEFAULT_LESSON_ID}`, { method: 'DELETE' });
        setMessages([{
            id: "welcome",
            role: "ai",
            content: `History cleared! Greetings, ${user.name || 'Explorer'}! I am your LearnFlow AI Tutor. 🤖 What's on your mind?`,
        }]);
    } catch (e) {
        console.error("Failed to clear history", e);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <Bot className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
                <h1 className="text-3xl font-black tracking-tight">AI Master Tutor</h1>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium mt-1">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    Context-Aware & Personalized
                </div>
            </div>
        </div>
        <div className="flex gap-4">
             <Button 
                variant="outline" 
                size="sm" 
                onClick={handleClearChat}
                className="rounded-xl border-border/50 hover:bg-muted font-bold text-xs gap-2"
             >
                <RotateCcw className="h-3 w-3" /> Clear Chat
             </Button>
             <div className="hidden lg:flex gap-4">
                <Card className="bg-primary/5 border-primary/10 rounded-2xl p-3 flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="text-xs font-bold text-primary italic">Live inference Active</span>
                </Card>
             </div>
        </div>
      </div>

      <Card className="flex-1 flex flex-col border-border/50 shadow-elevated overflow-hidden bg-card/60 backdrop-blur rounded-[2.5rem]">
        <ScrollArea className="flex-1 p-8">
          <div className="max-w-4xl mx-auto space-y-6 pb-4">
            <AnimatePresence>
                {messages.map((msg) => (
                <motion.div 
                    key={msg.id} 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                    <div className={`max-w-[85%] rounded-[1.8rem] px-6 py-4 text-base leading-relaxed shadow-sm whitespace-pre-wrap ${
                    msg.role === "user"
                        ? "gradient-primary text-primary-foreground rounded-tr-none"
                        : "bg-background border border-border/50 rounded-tl-none font-medium"
                    }`}>
                    {msg.content}
                    </div>
                </motion.div>
                ))}
            </AnimatePresence>
            {isAiThinking && messages[messages.length-1]?.role === 'user' && (
                <div className="flex justify-start">
                    <div className="bg-background border border-border/50 px-6 py-4 rounded-[1.5rem] rounded-tl-none flex items-center gap-3">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-sm font-bold text-muted-foreground animate-pulse leading-none pt-0.5">Consulting the knowledge base...</span>
                    </div>
                </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Suggestions & Input Container */}
        <div className="p-8 border-t border-border/50 bg-card/50">
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex flex-wrap gap-2 mb-2">
                {suggestions.map((s) => (
                <Button
                    key={s.label}
                    variant="outline"
                    className="h-10 rounded-xl bg-background hover:bg-muted text-xs font-bold transition-all border-border/50 hover:border-primary/50"
                    onClick={() => sendMessage(s.label)}
                >
                    {s.icon}
                    <span className="ml-2">{s.label}</span>
                </Button>
                ))}
            </div>
            
            <div className="relative group">
                <Input
                    placeholder="Describe what you're stuck on or ask for a study plan..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                    className="h-16 px-6 bg-background border-border shadow-sm rounded-2xl text-base pr-16 focus:ring-4 focus:ring-primary/10 transition-all group-hover:border-primary/30"
                />
                <Button 
                    onClick={() => sendMessage(input)} 
                    disabled={!input.trim() || isAiThinking}
                    className="absolute right-2 top-2 h-12 w-12 gradient-primary text-primary-foreground border-0 rounded-xl shrink-0 shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-50"
                >
                    <Send className="h-5 w-5" />
                </Button>
            </div>
            <div className="flex items-center justify-center gap-8 pt-4 grayscale opacity-30 select-none">
                <div className="flex items-center gap-1.5"><Brain className="h-3 w-3" /><span className="text-[10px] font-extrabold uppercase tracking-tighter">Groq Backend</span></div>
                <div className="flex items-center gap-1.5"><Zap className="h-3 w-3" /><span className="text-[10px] font-extrabold uppercase tracking-tighter">Streaming Active</span></div>
                <div className="flex items-center gap-1.5"><Sparkles className="h-3 w-3" /><span className="text-[10px] font-extrabold uppercase tracking-tighter">Llama-3 8B Enabled</span></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
