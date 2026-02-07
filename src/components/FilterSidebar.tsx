"use client";

import { Filter, X } from "lucide-react";
import type { CourseFilters } from "@/types/course";

interface FilterSidebarProps {
  filters: CourseFilters;
  onFiltersChange: (f: CourseFilters) => void;
  open: boolean;
  onClose: () => void;
  dir: "ltr" | "rtl";
  uiLang: string;
}

const LANGUAGES = [
  { value: "", label: { en: "All", fa: "همه", ps: "ټول" } },
  { value: "dari", label: { en: "Dari", fa: "دری", ps: "دری" } },
  { value: "pashto", label: { en: "Pashto", fa: "پښتو", ps: "پښتو" } },
  { value: "english", label: { en: "English", fa: "انگلیسی", ps: "انګلیسي" } },
];

const PRICES = [
  { value: "", label: { en: "All", fa: "همه", ps: "ټول" } },
  { value: "free", label: { en: "Free", fa: "رایگان", ps: "وړیا" } },
  { value: "paid", label: { en: "Paid", fa: "پولی", ps: "اخیستلی" } },
];

const SUBJECTS = [
  { value: "", label: { en: "All", fa: "همه", ps: "ټول" } },
  { value: "tech", label: { en: "Tech", fa: "تکنالوژی", ps: "ټکنالوژي" } },
  { value: "business", label: { en: "Business", fa: "تجارت", ps: "تجارت" } },
  { value: "arts", label: { en: "Arts", fa: "هنر", ps: "هنر" } },
  { value: "kankor prep", label: { en: "Kankor Prep", fa: "کنکور", ps: "کانکور" } },
];

const PROVIDERS = [
  { value: "", label: { en: "All", fa: "همه", ps: "ټول" } },
  { value: "Coursera", label: { en: "Coursera", fa: "کورسرا", ps: "کورسرا" } },
  { value: "Udemy", label: { en: "Udemy", fa: "یودمی", ps: "یودمی" } },
  { value: "Kabul University", label: { en: "Kabul University", fa: "پوهنتون کابل", ps: "د کابل پوهنتون" } },
  { value: "Balkh University", label: { en: "Balkh University", fa: "پوهنتون بلخ", ps: "د بلخ پوهنتون" } },
];

export function FilterSidebar({
  filters,
  onFiltersChange,
  open,
  onClose,
  dir,
  uiLang,
}: FilterSidebarProps) {
  const lang = (["en", "fa", "ps"].includes(uiLang) ? uiLang : "en") as "en" | "fa" | "ps";

  const update = (key: keyof CourseFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearAll = () => {
    onFiltersChange({
      q: filters.q,
      language: "",
      price: "",
      subject: "",
      provider: "",
    });
  };

  const hasActiveFilters =
    filters.language || filters.price || filters.subject || filters.provider;

  const content = (
    <div
      dir={dir}
      className="flex flex-col gap-5 bg-white p-5 sm:border-r sm:border-slate-200/80 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Filter className="h-4 w-4" />
          {lang === "en" ? "Filters" : lang === "fa" ? "فیلترها" : "فیلټرونه"}
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-medium text-teal-600 hover:text-teal-700 hover:underline"
          >
            {lang === "en" ? "Clear all" : lang === "fa" ? "پاک کردن" : "پاک کړئ"}
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            {lang === "en" ? "Language" : lang === "fa" ? "زبان" : "ژبه"}
          </label>
          <select
            value={filters.language}
            onChange={(e) => update("language", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          >
            {LANGUAGES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            {lang === "en" ? "Price" : lang === "fa" ? "قیمت" : "قیمت"}
          </label>
          <select
            value={filters.price}
            onChange={(e) => update("price", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          >
            {PRICES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            {lang === "en" ? "Subject" : lang === "fa" ? "موضوع" : "موضوع"}
          </label>
          <select
            value={filters.subject}
            onChange={(e) => update("subject", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          >
            {SUBJECTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            {lang === "en" ? "Provider" : lang === "fa" ? "ارائه‌دهنده" : "څوک چې وړاندې کوي"}
          </label>
          <select
            value={filters.provider}
            onChange={(e) => update("provider", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          >
            {PROVIDERS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label[lang]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 sm:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
            aria-hidden
          />
          <aside
            className={`absolute top-0 h-full w-72 max-w-[85vw] bg-white shadow-2xl ${
              dir === "rtl" ? "right-0" : "left-0"
            }`}
          >
            <div className="flex h-14 items-center justify-between border-b border-neutral-200 px-4">
              <span className="text-sm font-medium">
                {lang === "en" ? "Filters" : lang === "fa" ? "فیلترها" : "فیلټرونه"}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {content}
          </aside>
        </div>
      )}
      <aside className="hidden w-56 shrink-0 sm:block sm:w-64 border-r border-slate-200/80">
        {content}
      </aside>
    </>
  );
}
