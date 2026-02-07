"use client";

import { BookOpen, Mail } from "lucide-react";

interface FooterProps {
  dir: "ltr" | "rtl";
  uiLang: string;
}

const content = {
  en: {
    tagline: "Your Path to Knowledge — Empowering Afghan students with quality education.",
    links: { home: "Home", courses: "Courses", about: "About", contact: "Contact" },
    rights: "© Rah-e-Danesh. All rights reserved.",
  },
  fa: {
    tagline: "راه دانش به سوی آینده — توانمندسازی دانشجویان افغانستان با آموزش با کیفیت.",
    links: { home: "خانه", courses: "دوره‌ها", about: "درباره", contact: "تماس" },
    rights: "© راه دانش. تمامی حقوق محفوظ است.",
  },
  ps: {
    tagline: "ستاسو لاره پوهې ته — د افغانستان محصلینو د کیفیت تعلیم سره بریالیتوب.",
    links: { home: "کور", courses: "کورسونه", about: "په اړه", contact: "اړیکه" },
    rights: "© راه دانش. ټولې حقونه خوندي دي.",
  },
};

export function Footer({ dir, uiLang }: FooterProps) {
  const t = content[uiLang === "fa" ? "fa" : uiLang === "ps" ? "ps" : "en"];

  return (
    <footer
      dir={dir}
      className="mt-24 border-t border-slate-200/80 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Rah-e-Danesh</p>
              <p className="text-sm text-slate-500">راه دانش</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">{t.tagline}</p>
        </div>
        <div className="mt-12 flex flex-col gap-6 border-t border-slate-200/80 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-6">
            <a href="/" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
              {t.links.home}
            </a>
            <a href="/" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
              {t.links.courses}
            </a>
            <a href="/" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
              {t.links.about}
            </a>
            <a href="/" className="flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900">
              <Mail className="h-4 w-4" />
              {t.links.contact}
            </a>
          </div>
          <p className="text-xs text-slate-500">{t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
