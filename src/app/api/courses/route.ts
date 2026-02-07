import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Course from "@/models/Course";
import { fetchAllExternal } from "@/lib/courseFetchers";
import type { Course as CourseType } from "@/types/course";

function toApiCourse(c: Record<string, unknown> | CourseType): CourseType {
  const raw = c as Record<string, unknown>;
  return {
    _id: String(raw._id ?? raw.id ?? Math.random().toString(36).slice(2)),
    title: String(raw.title ?? ""),
    description: String(raw.description ?? ""),
    provider: String(raw.provider ?? "Unknown"),
    url: String(raw.url ?? ""),
    category: String(raw.category ?? "tech"),
    language: Array.isArray(raw.language) ? raw.language.map(String) : ["english"],
    isFree: Boolean(raw.isFree ?? true),
    thumbnailUrl: String(raw.thumbnailUrl ?? ""),
    rating: typeof raw.rating === "number" ? raw.rating : undefined,
  };
}

function applyFilters(courses: CourseType[], params: URLSearchParams): CourseType[] {
  let result = courses;
  const q = params.get("q") || "";
  const language = params.get("language");
  const price = params.get("price");
  const subject = params.get("subject");
  const provider = params.get("provider");

  if (q.trim()) {
    const ql = q.toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(ql) ||
        c.description.toLowerCase().includes(ql)
    );
  }
  if (language) {
    result = result.filter((c) =>
      c.language.some((l) => l.toLowerCase() === language.toLowerCase())
    );
  }
  if (price === "free") result = result.filter((c) => c.isFree);
  if (price === "paid") result = result.filter((c) => !c.isFree);
  if (subject) {
    result = result.filter(
      (c) => c.category.toLowerCase() === subject.toLowerCase()
    );
  }
  if (provider) {
    result = result.filter(
      (c) => c.provider.toLowerCase() === provider.toLowerCase()
    );
  }
  return result;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mongoCourses: CourseType[] = [];
  let externalCourses: CourseType[] = [];

  // 1. Try MongoDB
  try {
    await connectDB();
    const q = searchParams.get("q") || "";
    const language = searchParams.get("language");
    const price = searchParams.get("price");
    const subject = searchParams.get("subject");
    const provider = searchParams.get("provider");

    const filter: Record<string, unknown> = {};
    if (q.trim()) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }
    if (language) filter.language = { $in: [language] };
    if (price === "free") filter.isFree = true;
    else if (price === "paid") filter.isFree = false;
    if (subject) filter.category = { $regex: new RegExp(`^${subject}$`, "i") };
    if (provider) filter.provider = { $regex: new RegExp(`^${provider}$`, "i") };

    const docs = await Course.find(filter).sort({ createdAt: -1 }).lean();
    mongoCourses.push(...docs.map((d) => toApiCourse(d as Record<string, unknown>)));
  } catch (err) {
    console.warn("MongoDB courses skipped:", (err as Error).message);
  }

  // 2. Fetch from external sources (Udemy RSS, RapidAPI)
  try {
    const raw = await fetchAllExternal({ q: searchParams.get("q") || undefined });
    externalCourses = raw.map((r) => ({
      ...r,
      source: undefined,
    })) as unknown as CourseType[];
  } catch (err) {
    console.warn("External courses skipped:", (err as Error).message);
  }

  // 3. Merge (MongoDB first, then external), dedupe by URL
  const seen = new Set<string>();
  const merged: CourseType[] = [];

  for (const c of [...mongoCourses, ...externalCourses]) {
    const key = c.url?.toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(toApiCourse(c));
  }

  // 4. Apply client-side filters (for external courses that weren't pre-filtered)
  const filtered = applyFilters(merged, searchParams);

  return NextResponse.json(filtered);
}
