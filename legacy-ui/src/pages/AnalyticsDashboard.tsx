import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { TrendingUp, Users, BookOpen, Star, Bot, ThumbsUp } from "lucide-react";

const enrollmentData = [
  { month: "Jan", enrollments: 1200 },
  { month: "Feb", enrollments: 1800 },
  { month: "Mar", enrollments: 2400 },
  { month: "Apr", enrollments: 2100 },
  { month: "May", enrollments: 3200 },
  { month: "Jun", enrollments: 2800 },
];

const completionFunnel = [
  { stage: "Enrolled", value: 100 },
  { stage: "Started", value: 85 },
  { stage: "50% Done", value: 62 },
  { stage: "Completed", value: 45 },
  { stage: "Certified", value: 38 },
];

const pieData = [
  { name: "DevOps", value: 30, color: "hsl(234, 89%, 60%)" },
  { name: "Cloud", value: 25, color: "hsl(271, 81%, 56%)" },
  { name: "AI/ML", value: 20, color: "hsl(160, 84%, 39%)" },
  { name: "Web Dev", value: 15, color: "hsl(38, 92%, 50%)" },
  { name: "Other", value: 10, color: "hsl(220, 9%, 46%)" },
];

const stats = [
  { label: "Total Students", value: "12,340", icon: Users, change: "+12%" },
  { label: "Active Courses", value: "156", icon: BookOpen, change: "+8%" },
  { label: "Avg Rating", value: "4.7", icon: Star, change: "+0.2" },
  { label: "AI Queries/day", value: "8,920", icon: Bot, change: "+34%" },
  { label: "Completion Rate", value: "67%", icon: TrendingUp, change: "+5%" },
  { label: "Satisfaction", value: "94%", icon: ThumbsUp, change: "+3%" },
];

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground text-sm">Platform performance overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="border-border/50 shadow-card">
            <CardContent className="p-4">
              <s.icon className="h-4 w-4 text-muted-foreground mb-2" />
              <div className="text-xl font-bold">{s.value}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] text-muted-foreground">{s.label}</span>
                <Badge className="bg-success/10 text-success text-[10px] h-5">{s.change}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrollments */}
        <Card className="border-border/50 shadow-card">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Enrollments Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={enrollmentData}>
                  <defs>
                    <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(234, 89%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(234, 89%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="enrollments" stroke="hsl(234, 89%, 60%)" fill="url(#colorEnroll)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Completion Funnel */}
        <Card className="border-border/50 shadow-card">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Completion Funnel</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={completionFunnel} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="stage" type="category" tick={{ fontSize: 11 }} width={80} />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(234, 89%, 60%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="border-border/50 shadow-card">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Course Categories</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
