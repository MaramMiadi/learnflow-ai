'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/CourseCard";
import { courses, categories, testimonials, pricingPlans } from "@/data/mockData";
import Link from "next/link";
import {
  ArrowRight, Star, Bot, Brain, Zap, Target, CheckCircle2, BookOpen,
  Server, Cloud, Code, BarChart3, Palette, Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const categoryIcons: Record<string, React.ReactNode> = {
  server: <Server className="h-6 w-6" />,
  cloud: <Cloud className="h-6 w-6" />,
  brain: <Brain className="h-6 w-6" />,
  code: <Code className="h-6 w-6" />,
  "bar-chart": <BarChart3 className="h-6 w-6" />,
  palette: <Palette className="h-6 w-6" />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
        <section className="relative gradient-hero py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20 font-medium">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered Learning Platform
              </Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Learn New Skills with{" "}
                <span className="text-gradient">AI-Powered Courses</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Master DevOps, Cloud, AI, and modern development with personalized AI tutoring,
                interactive lessons, and verified certificates.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/courses">
                  <Button size="lg" className="gradient-primary text-primary-foreground border-0 px-8 h-12 text-base font-semibold shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all">
                    Browse Courses
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="h-12 border-border/50 font-semibold px-8 hover:bg-muted/50 transition-all">
                  Try AI Tutor
                </Button>
              </div>
              <div className="flex items-center justify-center gap-8 pt-8 opacity-60">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium">Lifetime Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium">AI Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full translate-x-1/4 -translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full -translate-x-1/4 translate-y-1/4" />
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-4">
                <h2 className="text-3xl font-black tracking-tight">Popular Courses</h2>
                <p className="text-muted-foreground">Chosen by thousands of learners daily.</p>
              </div>
              <Link href="/courses">
                <Button variant="ghost" className="font-bold gap-2 group">
                  View all courses
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.slice(0, 3).map((course, i) => (
                <motion.div
                  key={course.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Browse Categories */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl font-black tracking-tight">Browse Categories</h2>
              <p className="text-muted-foreground">Find the right learning path for your career</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((cat, i) => (
                <motion.div key={cat.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Card className="text-center p-6 border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer group rounded-3xl">
                    <div className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-muted/50 text-primary group-hover:scale-110 transition-transform group-hover:bg-primary/10">
                      {categoryIcons[cat.icon]}
                    </div>
                    <h3 className="font-bold text-sm tracking-tight">{cat.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1 uppercase font-black tracking-tighter opacity-60">{cat.courseCount} courses</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Features */}
        <section id="features" className="py-24 relative overflow-hidden bg-muted/30">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl font-black tracking-tight">The Future of Education</h2>
              <p className="text-muted-foreground">Every course on LearnFlow AI comes with our bespoke AI Learning Engine.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-border/50 bg-card/50 backdrop-blur shadow-sm hover:shadow-md transition-shadow rounded-3xl overflow-hidden group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Bot className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Personalized AI Tutor</h3>
                  <p className="text-muted-foreground leading-relaxed">Our AI understands your weak points and adapts lesson delivery to your unique learning style.</p>
                </CardContent>
              </Card>
              <Card className="border-border/50 bg-card/50 backdrop-blur shadow-sm hover:shadow-md transition-shadow rounded-3xl overflow-hidden group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                    <Brain className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Intelligent Syllabus</h3>
                  <p className="text-muted-foreground leading-relaxed">Curriculum that evolves. We combine multiple source nodes to provide the most updated content available.</p>
                </CardContent>
              </Card>
              <Card className="border-border/50 bg-card/50 backdrop-blur shadow-sm hover:shadow-md transition-shadow rounded-3xl overflow-hidden group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Mastery Assessment</h3>
                  <p className="text-muted-foreground leading-relaxed">Dynamic quizzes that go deeper when they detect you're guessing, ensuring true mastery.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="gradient-primary rounded-[3rem] p-12 md:p-24 text-center text-primary-foreground shadow-2xl relative overflow-hidden">
               {/* Decorative */}
               <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
               <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
               
               <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">Ready to transform your career?</h2>
                <p className="text-lg opacity-90 leading-relaxed">Join 10,000+ learners who are already using LearnFlow AI to master their craft and get hired.</p>
                <Link href="/register">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 border-0 px-8 h-12 text-base font-semibold shadow-xl transition-all">
                    Get Started for Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
