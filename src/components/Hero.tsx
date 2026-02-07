"use client";

import { BookOpen, GraduationCap, Globe } from "lucide-react";

interface HeroProps {
  dir: "ltr" | "rtl";
  uiLang: string;
}

const content = {
  en: {
    title: "Your Path to Knowledge",
    subtitle: "راه دانش",
    tagline: "Discover courses for Afghan students — Tech, Business, Arts, and Kankor Prep. Learn in Dari, Pashto, or English.",
    stats: { courses: "500+", providers: "20+", students: "10K+" },
  },
  fa: {
    title: "راه دانش به سوی آینده",
    subtitle: "Rah-e-Danesh",
    tagline: "دوره‌های آموزشی برای دانشجویان افغانستان — تکنالوژی، تجارت، هنر و کنکور. به دری، پښتو یا انگلیسی.",
    stats: { courses: "بیش از ۵۰۰", providers: "۲۰+", students: "۱۰ هزار+" },
  },
  ps: {
    title: "ستاسو لاره پوهې ته",
    subtitle: "راه دانش",
    tagline: "د افغانستان محصلینو لپاره کورسونه — ټکنالوژي، تجارت، هنر او کانکور. په دری، پښتو یا انګلیسي.",
    stats: { courses: "۵۰۰+", providers: "۲۰+", students: "۱۰K+" },
  },
};

export function Hero({ dir, uiLang }: HeroProps) {
  const t = content[uiLang === "fa" ? "fa" : uiLang === "ps" ? "ps" : "en"];

  return (
    <section
      dir={dir}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-14 text-white shadow-2xl sm:px-12 sm:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(15,118,110,0.3),transparent)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-80" />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
          {t.subtitle}
        </p>
        <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {t.title}
        </h1>
        <p className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {t.tagline}
        </p>
        <div className="flex flex-wrap justify-center gap-10 sm:gap-14">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
              <BookOpen className="h-7 w-7 text-teal-400" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-2xl font-bold tracking-tight sm:text-3xl">{t.stats.courses}</p>
              <p className="text-sm text-slate-400">Courses</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
              <GraduationCap className="h-7 w-7 text-teal-400" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-2xl font-bold tracking-tight sm:text-3xl">{t.stats.providers}</p>
              <p className="text-sm text-slate-400">Providers</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
              <Globe className="h-7 w-7 text-teal-400" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-2xl font-bold tracking-tight sm:text-3xl">{t.stats.students}</p>
              <p className="text-sm text-slate-400">Students</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
