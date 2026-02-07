"use client";

import { Code2, GraduationCap, Palette, Briefcase, ExternalLink, Star } from "lucide-react";
import { CourseThumbnail } from "@/components/CourseThumbnail";
import type { Course } from "@/types/course";

interface CourseGridProps {
  courses: Course[];
  dir: "ltr" | "rtl";
  uiLang: string;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  tech: Code2,
  business: Briefcase,
  arts: Palette,
  "kankor prep": GraduationCap,
};

export function CourseGrid({ courses, dir, uiLang }: CourseGridProps) {
  const t = {
    en: { goTo: "Go to Course", free: "Free", paid: "Paid", noResults: "No courses found." },
    fa: { goTo: "رفتن به دوره", free: "رایگان", paid: "پولی", noResults: "دوره‌ای یافت نشد." },
    ps: { goTo: "کورس ته لاړ شئ", free: "وړیا", paid: "اخیستلی", noResults: "کورس ونه موندل شو." },
  }[uiLang === "fa" ? "fa" : uiLang === "ps" ? "ps" : "en"];

  if (!courses.length) {
    return (
      <div
        dir={dir}
        className="flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/80 py-16 text-center"
      >
        <p className="text-slate-600">{t.noResults}</p>
        <p className="text-sm text-slate-500">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div
      dir={dir}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
    >
      {courses.map((course, i) => {
        const Icon = CATEGORY_ICONS[course.category?.toLowerCase()] || Code2;
        return (
          <article
            key={course._id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl"
          >
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block overflow-hidden"
            >
              <CourseThumbnail course={course} className="transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute bottom-2 left-2 right-2 flex justify-between">
                <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  <Icon className="h-3.5 w-3.5" />
                  {course.category}
                </span>
              </div>
            </a>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900">
                {course.title}
              </h3>
              <p className="text-xs text-slate-500">{course.provider}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  {typeof course.rating === "number" && course.rating > 0 && (
                    <span className="flex items-center gap-1 text-sm font-medium text-amber-700">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {course.rating.toFixed(1)}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      course.isFree
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-violet-50 text-violet-700"
                    }`}
                  >
                    {course.isFree ? t.free : t.paid}
                  </span>
                </div>
                <a
                  href={course.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white no-underline transition hover:bg-slate-800"
                >
                  {t.goTo}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
