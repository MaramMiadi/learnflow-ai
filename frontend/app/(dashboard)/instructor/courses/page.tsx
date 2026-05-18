'use client';

import { useAuthStore } from "@/lib/store/authStore";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Plus, Search, MoreVertical, Edit2, Eye, 
  Trash2, Users, Star, BookOpen, Clock, 
  ExternalLink, Sparkles, Filter, Loader2
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function InstructorCoursesPage() {
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
        fetchInstructorCourses();
    }
  }, [user]);

  const fetchInstructorCourses = async () => {
    try {
        const res = await fetch(`/api/courses/instructor/${user?.id}`);
        if (res.ok) {
            const data = await res.json();
            setCourses(data);
        }
    } catch (err) {
        console.error("Failed to fetch courses", err);
    } finally {
        setIsLoading(false);
    }
  };
  
  const instructorCourses = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
            <h1 className="text-3xl font-black tracking-tight">Your Courses</h1>
            <p className="text-muted-foreground mt-1">Manage and update your educational content.</p>
        </div>
        <Link href="/instructor/courses/new">
            <Button className="h-12 rounded-xl gradient-primary text-primary-foreground border-0 px-6 font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                <Plus className="mr-2 h-5 w-5" />
                Create New Course
            </Button>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search your courses..." 
                className="pl-10 h-12 bg-card border-border/50 rounded-xl"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
        <Button variant="outline" className="h-12 px-5">
            <Filter className="mr-2 h-4 w-4" />
            Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
            <div className="flex items-center justify-center py-32">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        ) : (
            <>
                {instructorCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="border-border/50 shadow-sm hover:shadow-card transition-all group overflow-hidden bg-card/60 backdrop-blur">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row md:items-center">
                    {/* Thumbnail */}
                    <div className="h-40 md:h-32 md:w-56 bg-muted relative overflow-hidden group-hover:scale-105 transition-transform">
                        <div className="absolute inset-0 gradient-primary opacity-20" />
                        <div className="absolute inset-0 flex items-center justify-center font-black text-primary/30 text-xl tracking-tighter uppercase whitespace-nowrap px-4 text-center">{course.title.substring(0, 15)}...</div>
                        <Badge className={`absolute top-2 left-2 border-0 text-[10px] scale-90 origin-top-left ${course.is_published ? "gradient-primary" : "bg-muted text-muted-foreground"}`}>
                            {course.is_published ? "Live" : "Draft"}
                        </Badge>
                    </div>

                    {/* Basic Info */}
                    <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-1">
                            <h3 className="font-bold text-lg group-hover:underline cursor-pointer transition-all decoration-primary underline-offset-4 decoration-2">{course.title}</h3>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {(course.enrollments || []).length} learners</span>
                                <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {(course.modules || []).flatMap((m:any) => m.lessons).length} lessons</span>
                                <span className="flex items-center gap-1 font-bold text-warning"><Star className="h-3 w-3 fill-warning" /> 5.0</span>
                            </div>
                        </div>

                        {/* Revenue/Stats Shortcut */}
                        <div className="flex items-center gap-8 text-sm">
                             <div className="space-y-0.5">
                                 <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Revenue</p>
                                 <p className="font-black text-success">${((course.price ?? 0) * (course.enrollments || []).length * 0.7).toFixed(0)}</p>
                             </div>
                             <div className="space-y-0.5">
                                 <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Price</p>
                                 <p className="font-bold">${course.price}</p>
                             </div>
                             
                             <div className="flex items-center gap-2 ml-4">
                                <Link href={`/instructor/courses/${course.id}/edit`}>
                                    <Button variant="secondary" size="sm" className="h-9 font-bold px-4">
                                        <Edit2 className="mr-2 h-3.5 w-3.5" />
                                        Edit
                                    </Button>
                                </Link>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-9 w-9">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-56 rounded-xl border-border/50">
                                        <DropdownMenuLabel>Course Actions</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem className="py-2.5">
                                            <Eye className="mr-2 h-4 w-4" /> View as Student
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="py-2.5">
                                            <Sparkles className="mr-2 h-4 w-4" /> AI Performance Report
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="py-2.5">
                                            <ExternalLink className="mr-2 h-4 w-4" /> Public URL
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem className="py-2.5 text-destructive focus:text-destructive">
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete Course
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                             </div>
                        </div>
                    </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
                ))}

                {instructorCourses.length === 0 && (
                    <div className="text-center py-32 bg-muted/20 rounded-[2.5rem] border border-dashed border-border/50">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                            <BookOpen className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold">No courses found</h3>
                        <p className="text-muted-foreground max-w-sm mx-auto">You haven't created any courses yet. Start your journey as an instructor today.</p>
                        <Link href="/instructor/courses/new">
                            <Button className="mt-6 gradient-primary text-primary-foreground border-0">Create your first course</Button>
                        </Link>
                    </div>
                )}
            </>
        )}
      </div>
    </div>
  );
}
