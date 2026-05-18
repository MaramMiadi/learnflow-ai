import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseCard } from "@/components/CourseCard";
import { courses, dashboardStats } from "@/data/mockData";
import { BookOpen, Clock, Award, Bot, Flame, ArrowRight, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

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
  { label: "Courses Enrolled", value: dashboardStats.coursesEnrolled, icon: BookOpen, color: "text-primary" },
  { label: "Completion", value: `${dashboardStats.completionPercentage}%`, icon: TrendingUp, color: "text-success" },
  { label: "Hours Studied", value: dashboardStats.hoursStudied, icon: Clock, color: "text-warning" },
  { label: "AI Questions", value: dashboardStats.aiQuestionsAsked, icon: Bot, color: "text-premium" },
];

export default function DashboardHome() {
  const inProgress = courses.filter((c) => c.progress !== undefined && c.progress < 100);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, John! 👋</h1>
          <p className="text-muted-foreground text-sm">Continue your learning journey</p>
        </div>
        <div className="flex items-center gap-2 bg-warning/10 px-4 py-2 rounded-lg">
          <Flame className="h-5 w-5 text-warning" />
          <span className="font-semibold text-sm">{dashboardStats.learningStreak} day streak!</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="border-border/50 shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Progress Chart */}
      <Card className="border-border/50 shadow-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Study Hours This Week</h2>
            <span className="text-sm text-muted-foreground">17.9 hours total</span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(234, 89%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(234, 89%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Area type="monotone" dataKey="hours" stroke="hsl(234, 89%, 60%)" fill="url(#colorHours)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Continue Learning */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Continue Learning</h2>
          <Button variant="ghost" size="sm" className="text-primary">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {inProgress.map((course) => (
            <CourseCard key={course.id} course={course} showProgress />
          ))}
        </div>
      </div>

      {/* Certificates */}
      <Card className="border-border/50 shadow-card">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Award className="h-5 w-5 text-warning" />
            <h2 className="font-semibold">Certificates Earned</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold">{dashboardStats.certificatesEarned}</span>
            <span className="text-sm text-muted-foreground">of {dashboardStats.coursesEnrolled} courses</span>
          </div>
          <Progress value={(dashboardStats.certificatesEarned / dashboardStats.coursesEnrolled) * 100} className="mt-3 h-2" />
        </CardContent>
      </Card>
    </div>
  );
}
