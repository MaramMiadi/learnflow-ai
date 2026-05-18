import { useState } from "react";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function MyCourses() {
  const inProgress = courses.filter((c) => c.progress !== undefined && c.progress < 100);
  const completed = courses.filter((c) => c.progress === 100);
  const wishlist = courses.filter((c) => c.progress === undefined).slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Courses</h1>
        <p className="text-muted-foreground text-sm">Manage your enrolled courses</p>
      </div>

      <Tabs defaultValue="progress" className="w-full">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="progress">In Progress ({inProgress.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
          <TabsTrigger value="wishlist">Wishlist ({wishlist.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="progress" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgress.map((c) => <CourseCard key={c.id} course={c} showProgress />)}
          </div>
          {inProgress.length === 0 && <p className="text-center py-12 text-muted-foreground">No courses in progress</p>}
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {completed.map((c) => <CourseCard key={c.id} course={c} showProgress />)}
          </div>
          {completed.length === 0 && <p className="text-center py-12 text-muted-foreground">No completed courses yet</p>}
        </TabsContent>
        <TabsContent value="wishlist" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
