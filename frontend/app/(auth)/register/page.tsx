'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Bot, Sparkles, User, GraduationCap, ArrowRight, Loader2, Check, Mail, Lock, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { UserRole } from '@learnflow/types';
import api from '@/lib/api';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.nativeEnum(UserRole),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.STUDENT);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: UserRole.STUDENT,
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      await api.post('/users/register', data);
      toast.success('Account created successfully! Welcome to LearnFlow.');
      router.push('/login');
    } catch (error: any) {
      console.error('Registration error:', error);
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setValue('role', role);
  };

  return (
    <div className="flex min-h-screen bg-background overflow-hidden relative">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full -z-10" />

      {/* Right: Register Form (Order 1 on Mobile, Order 1 on Desktop for symmetry) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-full max-w-[440px] space-y-8"
        >
          <div className="text-center space-y-2">
             <h2 className="text-4xl font-black tracking-tight">Create Account</h2>
             <p className="text-muted-foreground font-medium">Join the future of personalized learning</p>
          </div>

          <Card className="border-border/50 shadow-2xl rounded-[2.5rem] bg-card/50 backdrop-blur-xl overflow-hidden">
            <CardContent className="p-8 md:p-10">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
                  <div className="relative">
                    <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      placeholder="John Doe"
                      {...register('name')}
                      className={`h-12 pl-11 rounded-xl bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all font-medium ${errors.name ? 'border-destructive/50 ring-destructive/10' : ''}`}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-[10px] font-black text-destructive uppercase tracking-widest ml-1">{errors.name.message}</p>
                  )}
                </div>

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
                    <p className="text-[10px] font-black text-destructive uppercase tracking-widest ml-1">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Password</Label>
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
                    <p className="text-[10px] font-black text-destructive uppercase tracking-widest ml-1">{errors.password.message}</p>
                  )}
                </div>

                <div className="space-y-3 pt-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Account Type</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleRoleSelect(UserRole.STUDENT)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2 relative group ${
                        selectedRole === UserRole.STUDENT
                          ? 'border-primary bg-primary/5 ring-4 ring-primary/10'
                          : 'border-border/50 hover:border-primary/30 bg-muted/30'
                      }`}
                    >
                      {selectedRole === UserRole.STUDENT && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                      <GraduationCap className={`h-6 w-6 transition-transform group-hover:scale-110 ${selectedRole === UserRole.STUDENT ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className={`text-xs font-black uppercase tracking-widest ${selectedRole === UserRole.STUDENT ? 'text-primary' : 'text-muted-foreground'}`}>Student</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleSelect(UserRole.INSTRUCTOR)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2 relative group ${
                        selectedRole === UserRole.INSTRUCTOR
                          ? 'border-primary bg-primary/5 ring-4 ring-primary/10'
                          : 'border-border/50 hover:border-primary/30 bg-muted/30'
                      }`}
                    >
                      {selectedRole === UserRole.INSTRUCTOR && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                      <User className={`h-6 w-6 transition-transform group-hover:scale-110 ${selectedRole === UserRole.INSTRUCTOR ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className={`text-xs font-black uppercase tracking-widest ${selectedRole === UserRole.INSTRUCTOR ? 'text-primary' : 'text-muted-foreground'}`}>Instructor</span>
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full gradient-primary text-primary-foreground h-13 rounded-2xl text-base font-black shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-[0.98] border-0 mt-4" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Join LearnFlow AI
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-sm font-bold text-muted-foreground uppercase tracking-widest">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:text-primary/80 transition-colors underline decoration-2 underline-offset-4 decoration-primary/20">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Left (Mirrored Illustration): Illustration & Marketing */}
      <div className="hidden lg:flex lg:w-1/2 relative p-12 flex-col justify-between overflow-hidden bg-secondary/5 border-l border-border/50">
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 mb-16 group">
             <div className="w-10 h-10 rounded-xl gradient-secondary flex items-center justify-center text-secondary-foreground group-hover:scale-110 transition-transform shadow-lg shadow-secondary/20">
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
            <Badge className="bg-secondary/10 text-secondary border-secondary/20 h-7 uppercase font-black tracking-widest text-[10px] px-3">
              <Sparkles className="h-3 w-3 mr-1" /> Intelligent Platform
            </Badge>
            <h1 className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight text-balance">
              Start Your <span className="text-gradient hover:gradient-secondary">AI-Enhanced</span> Journey
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
               Create an account to access personalized courses, track your progress, and get 24/7 AI tutor support.
            </p>

            <div className="p-6 bg-background/50 backdrop-blur-md border border-white/60 shadow-xl rounded-[2rem] max-w-md relative">
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full gradient-secondary flex items-center justify-center text-white shadow-lg shadow-secondary/20 rotate-12">
                     <Bot className="h-5 w-5" />
                </div>
                <p className="text-sm font-bold italic leading-relaxed">"The AI tutor helped me understand complex Kubernetes concepts in minutes. Truly revolutionary!"</p>
                <div className="flex items-center gap-2 mt-4">
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center overflow-hidden">
                         <User className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-widest">Alex Chen</p>
                        <p className="text-[10px] text-muted-foreground font-bold">DevOps Engineer</p>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 flex gap-4 pt-12 items-center">
             <div className="h-2 w-16 rounded-full gradient-secondary" />
             <div className="h-2 w-2 rounded-full bg-secondary/20" />
             <div className="h-2 w-2 rounded-full bg-secondary/20" />
             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-4 opacity-60">Success is personalized</p>
        </div>

        {/* Improved Illustration Container (Mirrored) */}
        <div className="absolute top-1/2 left-[-10%] -translate-y-[40%] w-[80%] h-auto opacity-90 pointer-events-none select-none z-0 -scale-x-100">
          <Image
            src="/images/auth-illustration.png"
            alt="AI Learning Illustration"
            width={700}
            height={700}
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>

        {/* Decorative Gradients */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[130px] translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
}
