'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bot, Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative inline-block"
        >
          <div className="absolute inset-0 gradient-primary blur-3xl opacity-20 animate-pulse" />
          <div className="w-32 h-32 rounded-[2.5rem] bg-card border border-border/50 flex items-center justify-center mx-auto relative z-10 shadow-elevated">
            <Bot className="h-16 w-16 text-primary" />
          </div>
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-4 -right-4 bg-premium text-white px-3 py-1 rounded-full text-xs font-black shadow-lg"
          >
            404
          </motion.div>
        </motion.div>

        <div className="space-y-3">
          <h1 className="text-4xl font-black tracking-tight">Lost in the Flow?</h1>
          <p className="text-lg text-muted-foreground">The page you're looking for has drifted into another stream.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/">
            <Button className="w-full h-12 rounded-xl gradient-primary text-primary-foreground border-0 font-bold shadow-lg shadow-primary/20">
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" className="w-full h-12 rounded-xl font-bold">
              <Search className="mr-2 h-4 w-4" />
              Explore Courses
            </Button>
          </Link>
        </div>

        <div className="pt-8">
           <button onClick={() => window.history.back()} className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2 mx-auto transition-colors">
               <ArrowLeft className="h-4 w-4" />
               Go back to previous page
           </button>
        </div>
      </div>
    </div>
  );
}
