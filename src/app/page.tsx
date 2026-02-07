"use client";

import { useQuery } from "@tanstack/react-query";
import { Filter, Search, X, Code2, Briefcase, Palette, GraduationCap } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CourseGrid } from "@/components/CourseGrid";
import { CourseGridSkeleton } from "@/components/CourseCardSkeleton";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar, UILanguage } from "@/components/Navbar";
import { SAMPLE_COURSES } from "@/data/sampleCourses";
import type { Course, CourseFilters } from "@/types/course";

const DEFAULT_FILTERS: CourseFilters = {
  q: "",
  language: "",
  price: "",
  subject: "",
  provider: "",
};

const QUICK_FILTERS = [
  { key: "subject" as const, value: "tech", label: "Tech", icon: Code2 },
  { key: "subject" as const, value: "business", label: "Business", icon: Briefcase },
  { key: "subject" as const, value: "arts", label: "Arts", icon: Palette },
  { key: "subject" as const, value: "kankor prep", label: "Kankor", icon: GraduationCap },
];

function buildSearchParams(f: CourseFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.language) p.set("language", f.language);
  if (f.price) p.set("price", f.price);
  if (f.subject) p.set("subject", f.subject);
  if (f.provider) p.set("provider", f.provider);
  return p;
}

function filterCourses(courses: Course[], f: CourseFilters): Course[] {
  let result = courses;
  if (f.q.trim()) {
    const q = f.q.toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }
  if (f.language) {
    result = result.filter((c) =>
      c.language.some((l) => l.toLowerCase() === f.language.toLowerCase())
    );
  }
  if (f.price === "free") result = result.filter((c) => c.isFree);
  if (f.price === "paid") result = result.filter((c) => !c.isFree);
  if (f.subject) {
    result = result.filter(
      (c) => c.category.toLowerCase() === f.subject.toLowerCase()
    );
  }
  if (f.provider) {
    result = result.filter(
      (c) => c.provider.toLowerCase() === f.provider.toLowerCase()
    );
  }
  return result;
}

const FETCH_TIMEOUT_MS = 15000;
const SEARCH_DEBOUNCE_MS = 300;

async function fetchCourses(filters: CourseFilters): Promise<Course[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    const params = buildSearchParams(filters);
    const url = `/api/courses${params.toString() ? `?${params}` : ""}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error("Failed to fetch courses");
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Invalid response");
    return data as Course[];
  } catch {
    return filterCourses(SAMPLE_COURSES, filters);
  }
}

export default function HomePage() {
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [uiLang, setUiLang] = useState<UILanguage>("en");
  const [filters, setFilters] = useState<CourseFilters>(DEFAULT_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(filters.q), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [filters.q]);

  const effectiveFilters = useMemo(
    () => ({ ...filters, q: debouncedSearch }),
    [filters, debouncedSearch]
  );

  const handleLanguageChange = useCallback((lang: UILanguage) => {
    setUiLang(lang);
    setDir(lang === "en" ? "ltr" : "rtl");
  }, []);

  const handleSearchFocus = useCallback(() => {
    searchInputRef.current?.focus();
  }, []);

  const removeFilter = useCallback(
    (key: keyof CourseFilters) => {
      setFilters((f) => ({ ...f, [key]: key === "q" ? "" : "" }));
    },
    []
  );

  const quickFilter = useCallback((key: keyof CourseFilters, value: string) => {
    setFilters((f) => ({
      ...f,
      [key]: f[key] === value ? "" : value,
    }));
  }, []);

  const searchQuery = useMemo(
    () => ({
      queryKey: ["courses", effectiveFilters],
      queryFn: () => fetchCourses(effectiveFilters),
      retry: 1,
    }),
    [effectiveFilters]
  );

  const { data: courses = [], isLoading, error, refetch, isError } = useQuery(searchQuery);

  const t = {
    en: {
      search: "Search courses...",
      filters: "Filters",
      loading: "Loading courses...",
      error: "Failed to load courses.",
      results: (n: number) => `${n} course${n !== 1 ? "s" : ""} found`,
      activeFilters: "Active filters:",
    },
    fa: {
      search: "جستجوی دوره‌ها...",
      filters: "فیلترها",
      loading: "در حال بارگذاری دوره‌ها...",
      error: "بارگذاری دوره‌ها ناموفق بود.",
      results: (n: number) => `${n} دوره یافت شد`,
      activeFilters: "فیلترهای فعال:",
    },
    ps: {
      search: "کورسونه لټوئ...",
      filters: "فیلټرونه",
      loading: "کورسونه بار کولیږي...",
      error: "کورسونه بار نشول.",
      results: (n: number) => `${n} کورس وموندل شو`,
      activeFilters: "فعال فیلټرونه:",
    },
  }[uiLang];

  const activeFilterLabels = useMemo(() => {
    const labels: { key: keyof CourseFilters; label: string }[] = [];
    if (effectiveFilters.language)
      labels.push({ key: "language", label: effectiveFilters.language });
    if (effectiveFilters.price)
      labels.push({ key: "price", label: effectiveFilters.price });
    if (effectiveFilters.subject)
      labels.push({ key: "subject", label: effectiveFilters.subject });
    if (effectiveFilters.provider)
      labels.push({ key: "provider", label: effectiveFilters.provider });
    return labels;
  }, [effectiveFilters]);

  return (
    <div dir={dir} className="min-h-screen bg-slate-50">
      <Navbar
        dir={dir}
        uiLang={uiLang}
        onLanguageChange={handleLanguageChange}
        onSearchFocus={handleSearchFocus}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <Hero dir={dir} uiLang={uiLang} />

        {/* Trust banner */}
        <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-3.5 text-center text-sm text-slate-700 shadow-soft">
          <span className="font-medium">
            Trusted by 10,000+ Afghan students. Free & paid courses from top providers.
          </span>
        </div>

        {/* Search + Quick filters */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ltr:left-4 rtl:right-4 rtl:left-auto" />
            <input
              ref={searchInputRef}
              type="search"
              placeholder={t.search}
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rtl:pl-5 rtl:pr-12"
            />
          </div>
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 sm:hidden"
          >
            <Filter className="h-4 w-4" />
            {t.filters}
          </button>
        </div>

        {/* Quick filters */}
        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_FILTERS.map(({ key, value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => quickFilter(key, value)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                filters.subject === value
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-white text-slate-600 shadow-sm hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Active filter chips */}
        {activeFilterLabels.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              {t.activeFilters}
            </span>
            {activeFilterLabels.map(({ key, label }) => (
              <span
                key={key}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800"
              >
                {label}
                <button
                  type="button"
                  onClick={() => removeFilter(key)}
                  className="rounded p-0.5 hover:bg-slate-200"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 flex gap-6">
          <FilterSidebar
            filters={filters}
            onFiltersChange={setFilters}
            open={filterDrawerOpen}
            onClose={() => setFilterDrawerOpen(false)}
            dir={dir}
            uiLang={uiLang}
          />

          <div className="min-w-0 flex-1">
            {!isLoading && !error && (
              <p className="mb-4 text-sm font-medium text-slate-600">
                {t.results(courses.length)}
              </p>
            )}
            {isLoading && (
              <CourseGridSkeleton count={9} />
            )}
            {isError && (
              <div className="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-amber-800">{t.error}</p>
                  <p className="text-xs text-amber-700">Showing cached or sample courses. Try again to fetch latest.</p>
                </div>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Retry
                </button>
              </div>
            )}
            {!isLoading && courses.length > 0 && (
              <div className="animate-fade-in">
                <CourseGrid courses={courses} dir={dir} uiLang={uiLang} />
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer dir={dir} uiLang={uiLang} />
    </div>
  );
}
