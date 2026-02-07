"use client";

import { Menu, Search, Globe } from "lucide-react";
import { useState } from "react";

export type UILanguage = "en" | "fa" | "ps";

interface NavbarProps {
  dir: "ltr" | "rtl";
  uiLang: UILanguage;
  onLanguageChange: (lang: UILanguage) => void;
  onSearchFocus?: () => void;
}

const labels: Record<UILanguage, { title: string; search: string }> = {
  en: { title: "Rah-e-Danesh", search: "Search courses..." },
  fa: { title: "راه دانش", search: "جستجوی دوره‌ها..." },
  ps: { title: "د لارې پوهه", search: "کورسونه لټوئ..." },
};

export function Navbar({
  dir,
  uiLang,
  onLanguageChange,
  onSearchFocus,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const t = labels[uiLang];

  return (
    <nav
      dir={dir}
      className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="/"
          className="flex items-center gap-3 text-lg font-bold text-slate-900 no-underline transition hover:text-slate-700"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">
            {t.title.charAt(0)}
          </span>
          <span className="tracking-tight">{t.title}</span>
        </a>

        <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onSearchFocus}
            className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 text-sm text-slate-600 outline-none transition hover:border-slate-300 hover:bg-slate-50 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 max-sm:max-w-[180px] sm:max-w-xs"
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">{t.search}</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              aria-label="Change language"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{uiLang.toUpperCase()}</span>
            </button>

            {langMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setLangMenuOpen(false)}
                  aria-hidden
                />
                <ul
                  role="menu"
                  className="absolute top-full mt-2 min-w-[120px] list-none rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg rtl:right-0 rtl:left-auto ltr:right-0 ltr:left-auto z-20"
                >
                  {(["en", "fa", "ps"] as const).map((lang) => (
                    <li key={lang} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          onLanguageChange(lang);
                          setLangMenuOpen(false);
                        }}
                        className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-slate-50 rtl:text-right ltr:text-left ${
                          uiLang === lang ? "font-semibold text-teal-600" : "text-slate-700"
                        }`}
                      >
                        {lang === "en" ? "English" : lang === "fa" ? "دری" : "پښتو"}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 sm:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 px-4 py-3 sm:hidden">
          <button
            type="button"
            onClick={onSearchFocus}
            className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
          >
            <Search className="h-4 w-4" />
            {t.search}
          </button>
        </div>
      )}
    </nav>
  );
}
