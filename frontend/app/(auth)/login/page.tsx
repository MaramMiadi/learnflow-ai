'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Bot, Sparkles, Star, ArrowRight, Loader2, Mail, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useAuthStore } from '@/lib/store/authStore';
import api from '@/lib/api';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const response = await api.post('/users/login', data);
      const { user, token } = response.data;
      
      setAuth(user, token);
      document.cookie = `auth-token=${token}; path=/; max-age=${7 * 24 * 60 * 60}`;
      
      toast.success('Welcome back, ' + user.name);
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background overflow-hidden relative">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full -z-10" />

      {/* Left: Illustration & Marketing (Premium Glass Side) */}
      <div className="hidden lg:flex lg:w-1/2 relative p-12 flex-col justify-between overflow-hidden bg-primary/5 border-r border-border/50">
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 mb-16 group">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
              <Bot className="h-6 w-6" />
            </div>
            <span className="text-xl font-black tracking-tight">LearnFlow AI</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8 max-w-lg"
          >
            <Badge className="bg-primary/10 text-primary border-primary/20 h-7 uppercase font-black tracking-widest text-[10px] px-3">
              <Sparkles className="h-3 w-3 mr-1" /> Premium Experience
            </Badge>
            <h1 className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight text-balance">
              Unlock Your Potential with <span className="text-gradient">AI Guidance</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join thousands of students mastering complex skills with our intelligent tutoring system.
            </p>

            <div className="flex flex-col gap-4 pt-4">
                 <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/60 shadow-sm max-w-md translate-x-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-sm font-bold">Secure Access</p>
                        <p className="text-xs text-muted-foreground font-medium">Enterprise-grade security and encryption.</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/60 shadow-sm max-w-md">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                        <Star className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-sm font-bold">Personalized Learning</p>
                        <p className="text-xs text-muted-foreground font-medium">Content adapted to your pace and style.</p>
                    </div>
                 </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 flex gap-12 pt-12">
          <div className="space-y-1">
            <p className="text-3xl font-black tracking-tighter">100k+</p>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/80">Active Learners</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-black tracking-tighter">500+</p>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/80">Smart Courses</p>
          </div>
          <div className="space-y-1">
            <div className="flex gap-0.5 mb-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-3 w-3 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/80">4.8 Global Rating</p>
          </div>
        </div>

        {/* Improved Illustration Container */}
        <div className="absolute top-1/2 right-[-10%] -translate-y-[40%] w-[80%] h-auto opacity-90 pointer-events-none select-none z-0">
          <Image
            src="/images/auth-illustration.png"
            alt="AI LearningIllustration"
            width={700}
            height={700}
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>

        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[130px] -translate-y-1/2 translate-x-1/2" />
      </div>

      {/* Right: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-full max-w-[420px] space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-black tracking-tight">Welcome Back</h2>
            <p className="text-muted-foreground font-medium">Continue your learning adventure</p>
          </div>

          <Card className="border-border/50 shadow-2xl rounded-[2.5rem] bg-card/50 backdrop-blur-xl overflow-hidden">
            <CardContent className="p-8 md:p-10 space-y-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      {...register('email')}
                      className={`h-12 pl-11 rounded-xl bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all font-medium ${errors.email ? 'border-destructive/50 ring-destructive/10' : ''}`}
                    />
                  </div>
                  {errors.email && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-xs font-bold text-destructive pl-1 uppercase tracking-tighter">
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between ml-1">
                    <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Password</Label>
                    <Link href="/forgot-password" title="Coming soon" className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">
                      Forgot?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      {...register('password')}
                      className={`h-12 pl-11 rounded-xl bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all font-medium ${errors.password ? 'border-destructive/50 ring-destructive/10' : ''}`}
                    />
                  </div>
                  {errors.password && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-xs font-bold text-destructive pl-1 uppercase tracking-tighter">
                      {errors.password.message}
                    </motion.p>
                  )}
                </div>

                <div className="flex items-center space-x-2 py-1 ml-1">
                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 rounded-md border-border/50 text-primary focus:ring-primary/20 cursor-pointer"
                  />
                  <Label htmlFor="remember" className="text-xs font-bold text-muted-foreground cursor-pointer select-none uppercase tracking-widest">
                    Keep me signed in
                  </Label>
                </div>

                <Button type="submit" className="w-full gradient-primary text-primary-foreground h-13 rounded-2xl text-base font-black shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-[0.98] border-0" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      Sign In to Account
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border/50" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest">
                    <span className="bg-card px-4 text-muted-foreground/60">Or Secure Login with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-12 rounded-xl border-border/50 font-bold hover:bg-muted/50 transition-all">
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </Button>
                  <Button variant="outline" className="h-12 rounded-xl border-border/50 font-bold hover:bg-muted/50 transition-all">
                    <svg className="mr-2 h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    GitHub
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm font-bold text-muted-foreground uppercase tracking-widest">
            New here?{' '}
            <Link href="/register" className="text-primary hover:text-primary/80 transition-colors underline decoration-2 underline-offset-4 decoration-primary/20">
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
