'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseCard } from "@/components/CourseCard";
import { courses, dashboardStats } from "@/data/mockData";
import { BookOpen, Clock, Award, Bot, Flame, ArrowRight, TrendingUp, Sparkles, Brain, Zap, Target } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const progressData = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 1.8 },
  { day: "Wed", hours: 3.2 },
  { day: "Thu", hours: 2.0 },
  { day: "Fri", hours: 4.1 },
  { day: "Sat", hours: 1.5 },
  { day: "Sun", hours: 2.8 },
];

const statCards = [
  { label: "Courses Enrolled", value: dashboardStats.coursesEnrolled, icon: BookOpen, color: "text-primary", bg: "bg-primary/10" },
  { label: "Avg. Completion", value: `${dashboardStats.completionPercentage}%`, icon: TrendingUp, color: "text-success", bg: "bg-success/10" },
  { label: "Hours Studied", value: dashboardStats.hoursStudied, icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  { label: "AI Tutor Usage", value: dashboardStats.aiQuestionsAsked, icon: Bot, color: "text-premium", bg: "bg-premium/10" },
];

export default function DashboardHome() {
  const inProgress = courses.filter((c) => c.progress !== undefined && c.progress < 100);

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2.5rem] p-8 md:p-12 lg:p-16 border border-border/50 shadow-elevated bg-card"
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
                <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 transition-colors">
                    <Sparkles className="h-3 w-3 mr-1" /> Personalized Dashboard
                </Badge>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                    Welcome back, <span className="text-gradient">John!</span> 👋
                </h1>
                <p className="text-lg text-muted-foreground">
                    You've made great progress this week. You're just <span className="text-foreground font-bold">2 lessons away</span> from completing your current module!
                </p>
                <div className="flex flex-wrap gap-3 pt-4">
                    <Button className="h-12 px-6 gradient-primary text-primary-foreground border-0 shadow-lg shadow-primary/20 font-bold">
                        Continue Learning
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-3 bg-warning/10 px-5 rounded-2xl border border-warning/10 border-0 h-12">
                        <Flame className="h-5 w-5 text-warning fill-warning" />
                        <span className="font-bold text-warning">{dashboardStats.learningStreak} day streak!</span>
                    </div>
                </div>
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-4">
                {[
                    { icon: <Brain className="h-5 w-5" />, label: "Weak Topics", val: "Async/Await" },
                    { icon: <Zap className="h-5 w-5" />, label: "Next Lesson", val: "Next.js CSR" },
                    { icon: <Target className="h-5 w-5" />, label: "Daily Goal", val: "85%" },
                    { icon: <Award className="h-5 w-5" />, label: "Certificates", val: "2" },
                ].map((item, i) => (
                    <Card key={i} className="bg-background/50 backdrop-blur border-border/40 w-40">
                        <CardContent className="p-4 space-y-2">
                             <div className="text-primary">{item.icon}</div>
                             <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">{item.label}</p>
                             <p className="font-bold text-sm truncate">{item.val}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-premium/5 blur-[100px] translate-y-1/2 -translate-x-1/2" />
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-border/50 shadow-card hover:shadow-card-hover transition-all group hover:-translate-y-1 bg-card/60 backdrop-blur">
                <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                        <stat.icon className="h-6 w-6" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
                <div className="text-3xl font-black mb-1">{stat.value}</div>
                <div className="text-xs uppercase font-bold tracking-widest text-muted-foreground">{stat.label}</div>
                </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart */}
        <Card className="lg:col-span-2 border-border/50 shadow-card bg-card/60 backdrop-blur rounded-[2rem]">
            <CardContent className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-xl font-bold">Learning Activity</h2>
                    <p className="text-sm text-muted-foreground italic">You studied 15% more than last week!</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-xs font-medium">Study Hours</span>
                    </div>
                </div>
            </div>
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={progressData}>
                        <defs>
                        <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                        </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                        <XAxis 
                            dataKey="day" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fontWeight: 500 }} 
                            dy={10}
                        />
                        <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fontWeight: 500 }}
                        />
                        <Tooltip 
                            contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="hours" 
                            stroke="var(--primary)" 
                            fill="url(#colorHours)" 
                            strokeWidth={4}
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            </CardContent>
        </Card>

        {/* Certificates & Streak */}
        <div className="space-y-6">
            <Card className="border-border/50 shadow-card bg-card/60 backdrop-blur rounded-[2.5rem]">
                <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-warning/20 flex items-center justify-center text-warning">
                        <Award className="h-7 w-7" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg">Certificates</h2>
                        <p className="text-xs text-muted-foreground">Recognition of your hard work</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="flex items-end justify-between">
                        <span className="text-5xl font-black">{dashboardStats.certificatesEarned}</span>
                        <span className="text-sm text-muted-foreground mb-2">of {dashboardStats.coursesEnrolled} active courses</span>
                    </div>
                    <Progress value={(dashboardStats.certificatesEarned / dashboardStats.coursesEnrolled) * 100} className="h-3 rounded-full bg-muted/50" />
                </div>
                <Button variant="outline" className="w-full mt-6 h-12 rounded-2xl border-dashed hover:border-solid transition-colors">
                    Claim your certificates
                </Button>
                </CardContent>
            </Card>

            <Card className="border-border/50 shadow-card bg-premium/10 border-premium/20 rounded-[2.5rem] relative overflow-hidden group">
                <CardContent className="p-8 relative z-10 flex items-center gap-6">
                    <div className="w-14 h-14 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center text-premium border border-white/30 animate-pulse">
                        <Bot className="h-8 w-8" />
                    </div>
                    <div>
                        <h3 className="font-bold">Ask AI Tutor</h3>
                        <p className="text-xs text-muted-foreground">Ready to help you with the next lesson.</p>
                        <Button variant="link" className="p-0 h-auto text-premium font-bold text-xs mt-1">Get Help Now →</Button>
                    </div>
                </CardContent>
                <Sparkles className="absolute top-0 right-0 h-24 w-24 text-premium opacity-5 -translate-y-4 translate-x-4 group-hover:scale-125 transition-transform" />
            </Card>
        </div>
      </div>

      {/* Continue Learning */}
      <section className="pt-4">
        <div className="flex items-center justify-between mb-8 px-2">
            <div>
                <h2 className="text-2xl font-bold">In-Progress Courses</h2>
                <p className="text-sm text-muted-foreground mt-1">Keep it up, you're almost there!</p>
            </div>
            <Button variant="ghost" className="text-primary hover:bg-primary/10 font-bold">
                See all enrollments <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {inProgress.slice(0, 3).map((course, i) => (
            <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
            >
                <CourseCard course={course} showProgress />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
