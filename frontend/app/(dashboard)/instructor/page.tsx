'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { 
  TrendingUp, Users, BookOpen, Star, Bot, ThumbsUp, 
  Plus, ArrowUpRight, DollarSign, Calendar, MessageSquare,
  Sparkles, Zap, LayoutDashboard
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const enrollmentData = [
  { month: "Jan", enrollments: 1200 },
  { month: "Feb", enrollments: 1800 },
  { month: "Mar", enrollments: 2400 },
  { month: "Apr", enrollments: 2100 },
  { month: "May", enrollments: 3200 },
  { month: "Jun", enrollments: 2800 },
];

const pieData = [
  { name: "DevOps", value: 30, color: "var(--primary)" },
  { name: "Cloud", value: 25, color: "var(--premium)" },
  { name: "AI/ML", value: 20, color: "#10b981" },
  { name: "Web Dev", value: 15, color: "#f59e0b" },
];

const stats = [
  { label: "Total Revenue", value: "$45,280", icon: DollarSign, change: "+12.5%", color: "text-success", bg: "bg-success/10" },
  { label: "Active Students", value: "8,420", icon: Users, change: "+8.2%", color: "text-primary", bg: "bg-primary/10" },
  { label: "Course Rating", value: "4.8", icon: Star, change: "+0.1", color: "text-warning", bg: "bg-warning/10" },
  { label: "Completion Rate", value: "72%", icon: TrendingUp, change: "+4.1%", color: "text-premium", bg: "bg-premium/10" },
];

export default function InstructorDashboard() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <LayoutDashboard className="h-5 w-5 text-primary" />
            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Instructor Hub</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Performance Overview</h1>
          <p className="text-muted-foreground mt-1">Manage your courses and track student success.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="h-12 rounded-xl border-dashed">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Live
            </Button>
            <Link href="/instructor/courses/new">
                <Button className="h-12 rounded-xl gradient-primary text-primary-foreground border-0 px-6 font-bold shadow-lg shadow-primary/20">
                    <Plus className="mr-2 h-4 w-4" />
                    Create New Course
                </Button>
            </Link>
        </div>
      </div>

      {/* Hero Analytics Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-4 gap-6"
      >
        {stats.map((s, i) => (
          <Card key={s.label} className="border-border/50 shadow-card hover:shadow-card-hover transition-all bg-card/60 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-xl ${s.bg} ${s.color}`}>
                   <s.icon className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-success bg-success/10 px-2 py-0.5 rounded-full">
                    <ArrowUpRight className="h-3 w-3" />
                    {s.change}
                </div>
              </div>
              <div className="text-3xl font-black mb-1">{s.value}</div>
              <p className="text-xs uppercase font-bold tracking-widest text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <Card className="lg:col-span-2 border-border/50 shadow-card bg-card/60 backdrop-blur rounded-[2rem]">
            <CardContent className="p-8">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold">Enrollment Revenue</h3>
                    <SelectDateRange />
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={enrollmentData}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                            <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)' }} />
                            <Area type="monotone" dataKey="enrollments" stroke="var(--primary)" fill="url(#colorRevenue)" strokeWidth={4} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>

        {/* Right Sidebar Widgets */}
        <div className="space-y-6">
            <Card className="border-border/50 shadow-card bg-card/60 backdrop-blur rounded-[2rem]">
                <CardContent className="p-8">
                    <h3 className="font-bold mb-6">Course Categories</h3>
                    <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                    {pieData.map((entry, i) => (
                                        <Cell key={`cell-${i}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                        {pieData.map(d => (
                            <div key={d.name} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                                <span className="text-xs font-medium text-muted-foreground">{d.name}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className="gradient-primary text-primary-foreground border-0 rounded-[2.5rem] p-8 relative overflow-hidden group">
                <div className="relative z-10 flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                        <MessageSquare className="h-6 w-6" />
                    </div>
                    <div>
                        <h4 className="font-bold">Student Inquiries</h4>
                        <p className="text-xs opacity-80">You have 12 unanswered questions from the AI Tutor feedback loop.</p>
                    </div>
                    <Button variant="secondary" className="w-full font-bold h-10 rounded-xl">Reply Now</Button>
                </div>
                <Sparkles className="absolute top-0 right-0 h-32 w-32 opacity-10 -translate-y-8 translate-x-8 group-hover:scale-110 transition-transform" />
            </Card>
        </div>
      </div>
    </div>
  );
}

function SelectDateRange() {
    return (
        <div className="flex bg-muted p-1 rounded-xl">
            {['1W', '1M', '3M', '1Y'].map(r => (
                <button key={r} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${r === '1M' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
                    {r}
                </button>
            ))}
        </div>
    )
}
