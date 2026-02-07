/**
 * Generate thumbnail URL - use real image or fallback to picsum.photos (reliable)
 */
export function getCourseThumbnail(
  thumbnailUrl: string | undefined,
  category: string,
  id: string
): string {
  if (thumbnailUrl?.trim()?.startsWith("http")) return thumbnailUrl;
  const seed = (id || category || "course").replace(/[^a-z0-9]/gi, "").slice(0, 12) || "edu";
  return `https://picsum.photos/seed/${seed}/400/225`;
}
