import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/CourseCard";
import { courses, categories, testimonials, pricingPlans } from "@/data/mockData";
import { Link } from "react-router-dom";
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
    <div className="overflow-hidden">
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
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Link to="/courses">
                <Button size="lg" className="gradient-primary text-primary-foreground border-0 px-8 h-12 text-base font-semibold">
                  Explore Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="px-8 h-12 text-base font-semibold">
                  Start Free
                </Button>
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 pt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> 500+ Courses</span>
              <span className="flex items-center gap-1"><Star className="h-4 w-4 text-warning" /> 4.8 Rating</span>
              <span className="flex items-center gap-1"><Target className="h-4 w-4" /> 100k+ Students</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Featured Courses</h2>
              <p className="text-muted-foreground mt-1">Hand-picked courses to get you started</p>
            </div>
            <Link to="/courses">
              <Button variant="ghost" className="text-primary">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course, i) => (
              <motion.div key={course.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Browse Categories</h2>
            <p className="text-muted-foreground mt-2">Find the right learning path for your career</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div key={cat.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="text-center p-6 border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-${cat.color}/10 text-${cat.color} group-hover:scale-110 transition-transform`}>
                    {categoryIcons[cat.icon]}
                  </div>
                  <h3 className="font-semibold text-sm">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.courseCount} courses</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How AI Tutor Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-premium/10 text-premium border-premium/20 mb-4">
              <Bot className="h-3 w-3 mr-1" />
              AI Tutor
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold">Your Personal AI Learning Assistant</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
              Get instant answers, personalized quizzes, and smart recommendations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Bot className="h-6 w-6" />, title: "Ask Questions", desc: "Get instant answers about any topic in your course" },
              { icon: <Zap className="h-6 w-6" />, title: "Instant Answers", desc: "AI analyzes course content to give accurate responses" },
              { icon: <Brain className="h-6 w-6" />, title: "Auto Quizzes", desc: "AI generates practice quizzes based on your progress" },
              { icon: <Target className="h-6 w-6" />, title: "Recommendations", desc: "Personalized course suggestions based on your goals" },
            ].map((item, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="p-6 border-border/50 shadow-card h-full">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">What Our Students Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="p-6 border-border/50 shadow-card h-full">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">"{t.content}"</p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground mt-2">Start free, upgrade when you're ready</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div key={plan.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className={`p-6 border-border/50 shadow-card relative h-full flex flex-col ${plan.popular ? "ring-2 ring-primary shadow-elevated" : ""}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground border-0">
                      Most Popular
                    </Badge>
                  )}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                    <div className="mt-4">
                      {plan.price === null ? (
                        <span className="text-3xl font-bold">Custom</span>
                      ) : plan.price === 0 ? (
                        <span className="text-3xl font-bold">Free</span>
                      ) : (
                        <>
                          <span className="text-3xl font-bold">${plan.price}</span>
                          <span className="text-muted-foreground text-sm">/month</span>
                        </>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className={plan.popular ? "gradient-primary text-primary-foreground border-0 w-full" : "w-full"} variant={plan.popular ? "default" : "outline"}>
                    {plan.cta}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join 100,000+ students already learning with AI-powered courses.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="gradient-primary text-primary-foreground border-0 px-8 h-12 text-base font-semibold">
              Get Started for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
