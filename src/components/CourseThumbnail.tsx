"use client";

import { useState } from "react";
import { Code2, Briefcase, Palette, GraduationCap } from "lucide-react";
import { getCourseThumbnail } from "@/lib/placeholders";
import type { Course } from "@/types/course";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  tech: Code2,
  business: Briefcase,
  arts: Palette,
  "kankor prep": GraduationCap,
};

const FALLBACK_GRADIENTS: Record<string, string> = {
  tech: "from-emerald-500 to-teal-600",
  business: "from-violet-500 to-purple-600",
  arts: "from-amber-500 to-orange-600",
  "kankor prep": "from-sky-500 to-blue-600",
};

interface CourseThumbnailProps {
  course: Course;
  className?: string;
}

export function CourseThumbnail({ course, className = "" }: CourseThumbnailProps) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const thumb = getCourseThumbnail(course.thumbnailUrl, course.category, course._id);
  const Icon = CATEGORY_ICONS[course.category?.toLowerCase()] || Code2;
  const gradient = FALLBACK_GRADIENTS[course.category?.toLowerCase()] || "from-slate-500 to-slate-600";

  if (error) {
    return (
      <div
        className={`flex aspect-video w-full items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
      >
        <Icon className="h-12 w-12 text-white/90" />
      </div>
    );
  }

  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={thumb}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setError(true)}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
          <div className="h-8 w-8 animate-pulse rounded-full bg-slate-200" />
        </div>
      )}
    </div>
  );
}
