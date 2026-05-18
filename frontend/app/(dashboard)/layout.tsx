'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Bot, LayoutDashboard, BookOpen, GraduationCap, 
  MessageSquare, Settings, LogOut, Menu, X,
  ChevronLeft, Sparkles, User, Brain, Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/lib/store/authStore';

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/my-courses', icon: GraduationCap },
  { label: 'Explore', href: '/courses', icon: BookOpen },
  { label: 'AI Tutor', href: '/dashboard/ai-tutor', icon: Bot },
  { label: 'Feedback', href: '/dashboard/feedback', icon: MessageSquare },
];

const instructorNav = [
    { label: 'Instructor Hub', href: '/instructor', icon: AppWindow },
    { label: 'My Courses', href: '/instructor/courses', icon: BookOpen },
];

import { AppWindow } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const isInstructor = user?.role === 'instructor' || pathname.startsWith('/instructor');
  const activeNav = isInstructor ? instructorNav : navItems;

  const handleLogout = () => {
    logout();
    router.push('/');
    router.refresh();
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-border/50 bg-card/30 flex flex-col relative z-20"
          >
            <div className="p-6">
              <Link href="/" className="flex items-center gap-2 mb-8 group">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                  <Bot className="h-6 w-6" />
                </div>
                <span className="text-xl font-black tracking-tight">LearnFlow AI</span>
              </Link>

              <nav className="space-y-1">
                {activeNav.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href}>
                      <span className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all group ${
                        isActive 
                        ? 'gradient-primary text-primary-foreground shadow-md shadow-primary/10 scale-[1.02]' 
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}>
                        <item.icon className="h-5 w-5" />
                        {item.label}
                        {isActive && <motion.div layoutId="nav-active" className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-glow" />}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="mt-auto p-6 space-y-4">
                <div className="p-4 bg-primary/5 rounded-[1.5rem] border border-primary/20 relative overflow-hidden group">
                    <div className="relative z-10 space-y-2">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-3 w-3 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Pro Status</span>
                        </div>
                        <p className="text-xs font-bold leading-tight">AI Memory is fully optimized.</p>
                        <Progress value={85} className="h-1 mt-2" />
                    </div>
                </div>
            
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-2xl border border-border/50">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">{user?.name[0] || 'J'}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold truncate">{user?.name || 'John Doe'}</p>
                  <p className="text-[10px] text-muted-foreground truncate uppercase font-black tracking-tighter">{user?.role || 'Student'}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={handleLogout} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      {!isSidebarOpen && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="fixed top-4 left-4 z-50 rounded-xl bg-card border border-border shadow-sm"
            onClick={() => setIsSidebarOpen(true)}
          >
              <Menu className="h-5 w-5" />
          </Button>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-20 border-b border-border/50 bg-background/50 backdrop-blur-sm flex items-center justify-between px-8 z-10">
            <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground font-medium">Dashboard</span>
                <span className="text-muted-foreground/30">/</span>
                <span className="text-sm font-bold capitalize">{pathname.split('/').pop()?.replace('-', ' ')}</span>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="relative group">
                    <Bell className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary border-2 border-background" />
                </Button>
                <div className="w-px h-6 bg-border/50 mx-2" />
                <Button className="h-10 px-5 rounded-xl bg-muted hover:bg-muted/80 text-foreground border-border/50 font-bold border gap-2">
                    <Brain className="h-4 w-4 text-primary" />
                    Focus Mode
                </Button>
            </div>
        </header>

        <section className="flex-1 overflow-y-auto pt-8 px-8 custom-scrollbar">
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </section>

        {/* Global Floating AI Action */}
        <div className="fixed bottom-8 right-8 z-40 lg:hidden">
            <Button className="h-14 w-14 rounded-3xl gradient-primary text-primary-foreground shadow-2xl border-0">
                <Bot className="h-8 w-8" />
            </Button>
        </div>
      </main>
    </div>
  );
}
