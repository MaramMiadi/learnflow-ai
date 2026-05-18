import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Sparkles, BookOpen, Brain, HelpCircle, Lightbulb } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
}

const suggestions = [
  { icon: <HelpCircle className="h-4 w-4" />, label: "Explain this topic" },
  { icon: <Brain className="h-4 w-4" />, label: "Generate quiz" },
  { icon: <Lightbulb className="h-4 w-4" />, label: "Give real-world example" },
  { icon: <BookOpen className="h-4 w-4" />, label: "Recommend next course" },
];

const initialMessages: Message[] = [
  {
    id: "1",
    role: "ai",
    content: "Hi! I'm your AI tutor. 👋 I can help you understand course material, generate quizzes, explain concepts, and recommend what to learn next. What would you like to know?",
  },
];

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "ai",
      content: `Great question about "${text}"! Here's a concise explanation:\n\nThis is a demo response. In production, this would connect to an AI backend that has context about your enrolled courses and learning progress to provide personalized answers.`,
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
          <Bot className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold">AI Tutor</h1>
          <p className="text-xs text-muted-foreground">Your personal learning assistant</p>
        </div>
        <Badge className="bg-success/10 text-success ml-auto">Online</Badge>
      </div>

      <Card className="flex-1 flex flex-col border-border/50 shadow-card overflow-hidden">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === "user"
                    ? "gradient-primary text-primary-foreground"
                    : "bg-muted"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Suggestions */}
        <div className="px-4 py-3 border-t border-border/50">
          <div className="flex flex-wrap gap-2 mb-3">
            {suggestions.map((s) => (
              <Button
                key={s.label}
                variant="outline"
                size="sm"
                className="text-xs h-8"
                onClick={() => sendMessage(s.label)}
              >
                {s.icon}
                <span className="ml-1">{s.label}</span>
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Ask anything about your courses..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              className="bg-muted/50 border-border/50"
            />
            <Button onClick={() => sendMessage(input)} className="gradient-primary text-primary-foreground border-0 shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
