/**
 * External course fetchers - aggregate courses from sources across the web
 */

import { createHash } from "crypto";
import { XMLParser } from "fast-xml-parser";

function hashId(str: string): string {
  return createHash("md5").update(str).digest("hex").slice(0, 16);
}

export interface RawCourse {
  _id: string;
  title: string;
  description: string;
  provider: string;
  url: string;
  category: string;
  language: string[];
  isFree: boolean;
  thumbnailUrl: string;
  rating?: number;
  source: "udemy-rss" | "rapidapi" | "mongo";
}

const RSS_FEEDS = [
  { url: "https://udemy-downloader.com/rss/latest-posts", category: "tech" },
  { url: "https://udemy-downloader.com/rss/category/web-development", category: "tech" },
  { url: "https://udemy-downloader.com/rss/category/data-science", category: "tech" },
  { url: "https://udemy-downloader.com/rss/category/programming-languages", category: "tech" },
  { url: "https://udemy-downloader.com/rss/category/business", category: "business" },
  { url: "https://udemy-downloader.com/rss/category/entrepreneurship", category: "business" },
  { url: "https://udemy-downloader.com/rss/category/design", category: "arts" },
  { url: "https://udemy-downloader.com/rss/category/graphic-design", category: "arts" },
];

const FETCH_TIMEOUT = 8000;

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Rah-e-Danesh/1.0 (Course Aggregator)" },
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);
    return res;
  } catch {
    clearTimeout(timeout);
    throw new Error("Fetch timeout");
  }
}

function extractText(val: unknown): string {
  if (typeof val === "string") return val;
  if (val && typeof val === "object" && "#text" in val) return String((val as { "#text": unknown })["#text"] ?? "");
  if (Array.isArray(val) && val[0]) return extractText(val[0]);
  return "";
}

function parseRssItem(item: Record<string, unknown>, category: string): RawCourse | null {
  const title = extractText(item.title);
  const link = extractText(item.link);
  const description = extractText(item.description);

  if (!title || !link) return null;

  const plainDesc = description
    ?.replace(/<[^>]*>/g, "")
    .slice(0, 500) ?? "";

  const id = `rss-${hashId(link.trim())}`;

  return {
    _id: id,
    title: title.trim(),
    description: plainDesc.trim() || title,
    provider: "Udemy",
    url: link.trim(),
    category,
    language: ["english"],
    isFree: true,
    thumbnailUrl: "",
    source: "udemy-rss",
  };
}

export async function fetchFromUdemyRss(): Promise<RawCourse[]> {
  const parser = new XMLParser({ ignoreAttributes: false });
  const courses: RawCourse[] = [];
  const seenUrls = new Set<string>();

  for (const feed of RSS_FEEDS) {
    if (!feed.url.startsWith("http")) continue;
    try {
      const res = await fetchWithTimeout(feed.url);
      if (!res.ok) continue;
      const xml = await res.text();
      const parsed = parser.parse(xml);
      const channel = parsed?.rss?.channel;
      const items = channel?.item;
      const arr = Array.isArray(items) ? items : items ? [items] : [];

      for (const item of arr) {
        const course = parseRssItem(item as Record<string, unknown>, feed.category);
        if (course && !seenUrls.has(course.url)) {
          seenUrls.add(course.url);
          courses.push(course);
        }
        if (courses.length >= 100) break;
      }
      if (courses.length >= 100) break;
    } catch {
      continue;
    }
  }

  return courses;
}

export async function fetchFromRapidApi(query?: string): Promise<RawCourse[]> {
  const key = process.env.RAPIDAPI_KEY;
  const host = process.env.RAPIDAPI_UDEMY_HOST || "udemy-coupons-courses-instructors-data-api.p.rapidapi.com";
  if (!key) return [];

  try {
    const url = new URL(`https://${host}/courses`);
    if (query) url.searchParams.set("query", query);
    url.searchParams.set("page", "1");
    url.searchParams.set("per_page", "20");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
    const res = await fetch(url.toString(), {
      signal: controller.signal,
      headers: {
        "X-RapidAPI-Key": key,
        "X-RapidAPI-Host": host,
      },
    });
    clearTimeout(timeout);
    if (!res.ok) return [];

    const data = (await res.json()) as Record<string, unknown> | unknown[];
    const items = Array.isArray(data) ? data : (data && typeof data === "object" ? (data.courses ?? data.results ?? []) : []) as unknown[];
    const courses: RawCourse[] = [];

    for (let i = 0; i < items.length; i++) {
      const c = items[i];
      const title = c?.title ?? c?.name ?? "";
      const url = c?.url ?? c?.link ?? c?.headline ?? "";
      if (!title || !url) continue;

      courses.push({
        _id: `rapid-${c?.id ?? i}-${Date.now()}`,
        title: String(title),
        description: String(c?.description ?? c?.headline ?? title).slice(0, 500),
        provider: "Udemy",
        url: String(url).startsWith("http") ? url : `https://www.udemy.com${url.startsWith("/") ? "" : "/"}${url}`,
        category: mapCategory(c?.category ?? "tech"),
        language: ["english"],
        isFree: c?.price === 0 || c?.is_free === true || !!c?.coupon,
        thumbnailUrl: c?.image ?? c?.thumbnail ?? "",
        rating: typeof c?.rating === "number" ? c.rating : undefined,
        source: "rapidapi",
      });
    }
    return courses;
  } catch {
    return [];
  }
}

function mapCategory(cat: string): string {
  const c = (cat || "").toLowerCase();
  if (c.includes("business") || c.includes("entrepreneur")) return "business";
  if (c.includes("design") || c.includes("art")) return "arts";
  if (c.includes("tech") || c.includes("programming") || c.includes("web") || c.includes("data")) return "tech";
  return "tech";
}

export async function fetchAllExternal(filters?: { q?: string }): Promise<RawCourse[]> {
  const [rss, rapid] = await Promise.all([
    fetchFromUdemyRss(),
    fetchFromRapidApi(filters?.q),
  ]);

  const seen = new Set<string>();
  const merged: RawCourse[] = [];

  for (const c of [...rss, ...rapid]) {
    const key = c.url.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    if (filters?.q?.trim()) {
      const q = filters.q.toLowerCase();
      if (!c.title.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) continue;
    }
    merged.push(c);
  }

  return merged;
}
