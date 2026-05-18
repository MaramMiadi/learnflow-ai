'use client';

import { useAuthStore } from "@/lib/store/authStore";
import { useEffect, useState } from "react";
import { CourseCard } from "@/components/CourseCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Clock, Award, Heart, Search, BookOpen, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function MyCourses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();
  
  useEffect(() => {
    if (user) {
        fetchEnrollments();
    }
  }, [user]);

  const fetchEnrollments = async () => {
    try {
        const res = await fetch(`/api/courses/users/${user?.id}/enrollments`);
        if (res.ok) {
            const data = await res.json();
            setEnrollments(data);
        }
    } catch (err) {
        console.error("Failed to fetch enrollments", err);
    } finally {
        setIsLoading(false);
    }
  };

  const inProgress = enrollments.filter((e) => e.progress < 100).map(e => ({ ...e.course, progress: e.progress }));
  const completed = enrollments.filter((e) => e.progress === 100).map(e => ({ ...e.course, progress: e.progress }));
  const wishlist: any[] = []; // Currently no wishlist backend table

  const filterBySearch = (list: any[]) => 
    list.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card p-8 rounded-[2rem] border border-border/50 shadow-sm relative overflow-hidden">
        <div className="relative z-10">
            <h1 className="text-3xl font-black tracking-tight">My Courses</h1>
            <p className="text-muted-foreground mt-1">Track your progress and achievements</p>
        </div>
        <div className="relative z-10 flex gap-4">
            <div className="p-3 bg-primary/10 rounded-2xl flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-primary" />
                <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Certified</p>
                    <p className="font-bold text-sm">{completed.length} Courses</p>
                </div>
            </div>
            <div className="p-3 bg-premium/10 rounded-2xl flex items-center gap-3">
                <Clock className="h-6 w-6 text-premium" />
                <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Active</p>
                    <p className="font-bold text-sm">{inProgress.length} Courses</p>
                </div>
            </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search your library..." 
                className="pl-10 h-12 bg-card border-border/50 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </div>

      <Tabs defaultValue="progress" className="w-full">
        <TabsList className="bg-card w-full justify-start h-auto p-1 rounded-2xl border border-border/50 shadow-sm gap-2">
          <TabsTrigger value="progress" className="rounded-xl px-6 py-3 data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground font-bold transition-all">
            In Progress <Badge variant="secondary" className="ml-2 bg-white/20 text-inherit border-0">{inProgress.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="rounded-xl px-6 py-3 data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground font-bold transition-all">
            Completed <Badge variant="secondary" className="ml-2 bg-white/20 text-inherit border-0">{completed.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="rounded-xl px-6 py-3 data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground font-bold transition-all">
            Wishlist <Badge variant="secondary" className="ml-2 bg-white/20 text-inherit border-0">{wishlist.length}</Badge>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="progress" className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filterBySearch(inProgress).map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <CourseCard course={c} showProgress />
              </motion.div>
            ))}
          </div>
          {inProgress.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-[2rem] border border-dashed">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">No courses in progress. Explore the catalog to start learning!</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filterBySearch(completed).map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <CourseCard course={c} showProgress />
              </motion.div>
            ))}
          </div>
          {completed.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-[2rem] border border-dashed">
              <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">You haven't completed any courses yet. Finish your current lessons to earn certificates!</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="wishlist" className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filterBySearch(wishlist).map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <CourseCard course={c} />
              </motion.div>
            ))}
          </div>
          {wishlist.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-[2rem] border border-dashed">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">Your wishlist is empty. Save courses you're interested in for later!</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
