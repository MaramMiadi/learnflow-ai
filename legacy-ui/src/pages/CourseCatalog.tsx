import { useState } from "react";
import { CourseCard } from "@/components/CourseCard";
import { courses, categories } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function CourseCatalog() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "all" || c.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Course Catalog</h1>
        <p className="text-muted-foreground">Discover courses to advance your career</p>
      </div>

      {/* Search & Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            className="pl-9 bg-card border-border/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-44 bg-card">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="rating">Best Rated</SelectItem>
            <SelectItem value="trending">Trending</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="sm:hidden">
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Badge
          className={`cursor-pointer transition-colors ${selectedCategory === "all" ? "gradient-primary text-primary-foreground border-0" : "bg-card text-muted-foreground hover:text-foreground"}`}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </Badge>
        {categories.map((cat) => (
          <Badge
            key={cat.id}
            className={`cursor-pointer transition-colors ${selectedCategory === cat.name ? "gradient-primary text-primary-foreground border-0" : "bg-card text-muted-foreground hover:text-foreground"}`}
            onClick={() => setSelectedCategory(cat.name)}
          >
            {cat.name}
          </Badge>
        ))}
      </div>

      {/* Results */}
      <div className="mb-4 text-sm text-muted-foreground">
        {filtered.length} course{filtered.length !== 1 ? "s" : ""} found
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No courses found. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
