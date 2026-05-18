import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, X, GraduationCap } from "lucide-react";

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">LearnAI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Courses</Link>
          <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          <Link to="/instructors" className="text-muted-foreground hover:text-foreground transition-colors">Instructors</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search courses..." className="pl-9 w-64 h-9 bg-muted/50 border-border/50" />
          </div>
          <Link to="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link to="/dashboard">
            <Button size="sm" className="gradient-primary text-primary-foreground border-0">
              Start Learning
            </Button>
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-card p-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search courses..." className="pl-9 bg-muted/50" />
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            <Link to="/courses" className="py-2 px-3 rounded-md hover:bg-muted">Courses</Link>
            <Link to="/pricing" className="py-2 px-3 rounded-md hover:bg-muted">Pricing</Link>
            <Link to="/instructors" className="py-2 px-3 rounded-md hover:bg-muted">Instructors</Link>
          </nav>
          <div className="flex gap-2 pt-2">
            <Link to="/login" className="flex-1">
              <Button variant="outline" className="w-full" size="sm">Log in</Button>
            </Link>
            <Link to="/dashboard" className="flex-1">
              <Button className="w-full gradient-primary text-primary-foreground border-0" size="sm">Start Learning</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
