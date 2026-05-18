'use client';

import { useAuthStore } from "@/lib/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CourseCard } from "@/components/CourseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, Sparkles, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function CourseCatalog() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
        const res = await fetch('/api/courses/');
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

  const handleEnroll = async (courseId: string) => {
    if (!user) {
        toast.info("Please log in to enroll in this course.");
        router.push('/login');
        return;
    }

    try {
        const res = await fetch('/api/courses/enrollments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: user.id,
                course_id: courseId
            })
        });

        if (res.ok) {
            toast.success("Enrolled successfully! Redirecting to your dashboard...");
            router.push('/dashboard/my-courses');
        } else {
            toast.error("Failed to enroll. Please try again.");
        }
    } catch (err) {
        console.error("Enrollment error", err);
    }
  };

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "all" || c.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const categories = Array.from(new Set(courses.map(c => c.category).filter(Boolean)));

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="mb-12 text-center sm:text-left">
        <Badge className="bg-primary/10 text-primary border-primary/20 mb-3">
          <Sparkles className="h-3 w-3 mr-1" />
          Unlimited Potential
        </Badge>
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">Course Catalog</h1>
        <p className="text-lg text-muted-foreground">Discover high-quality, AI-powered courses specifically designed for your career.</p>
      </div>

      {/* Search & Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for skills, topics, or courses..."
            className="pl-10 h-12 bg-card border-border/50 shadow-sm focus:ring-2 focus:ring-primary/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48 h-12 bg-card shadow-sm">
                <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="rating">Best Rated</SelectItem>
                <SelectItem value="trending">Trending</SelectItem>
            </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="h-12 px-5">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Filters</span>
            </Button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
        <Badge
          className={`cursor-pointer px-4 py-2 text-sm transition-all duration-300 h-9 flex items-center ${selectedCategory === "all" ? "gradient-primary text-primary-foreground border-0 shadow-md" : "bg-card text-muted-foreground border-border/50 hover:border-primary/50 hover:bg-muted font-medium"}`}
          onClick={() => setSelectedCategory("all")}
        >
          All Courses
        </Badge>
        {categories.map((cat:any) => (
          <Badge
            key={cat}
            className={`cursor-pointer px-4 py-2 text-sm transition-all duration-300 h-9 flex items-center ${selectedCategory === cat ? "gradient-primary text-primary-foreground border-0 shadow-md" : "bg-card text-muted-foreground border-border/50 hover:border-primary/50 hover:bg-muted font-medium"}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      {/* Results */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm font-medium text-muted-foreground">
          Showing <span className="text-foreground">{filtered.length}</span> course{filtered.length !== 1 ? "s" : ""}
        </div>
        {selectedCategory !== "all" && (
            <button onClick={() => setSelectedCategory("all")} className="text-sm text-primary hover:underline">Clear all filters</button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
            <div className="col-span-full flex items-center justify-center py-32">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
        ) : (
            <>
                {filtered.map((course, i) => (
                <motion.div 
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                    <CourseCard course={course} onEnroll={handleEnroll} />
                </motion.div>
                ))}
            </>
        )}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-32 bg-muted/20 rounded-3xl border border-dashed border-border/50">
          <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
            <Search className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">No courses found</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">We couldn't find any courses matching "{search}". Try searching for something else or clearing your filters.</p>
          <Button variant="link" onClick={() => {setSearch(""); setSelectedCategory("all")}} className="mt-4">
            Clear all search and filters
          </Button>
        </div>
      )}
    </div>
  );
}
