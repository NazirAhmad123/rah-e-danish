"use client";

export function CourseCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
      <div className="aspect-video w-full bg-neutral-200" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="h-4 w-4/5 rounded bg-neutral-200" />
        <div className="h-3 w-1/2 rounded bg-neutral-100" />
        <div className="mt-auto flex justify-between gap-2">
          <div className="h-6 w-16 rounded-full bg-neutral-100" />
          <div className="h-8 w-24 rounded-lg bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

export function CourseGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  );
}
