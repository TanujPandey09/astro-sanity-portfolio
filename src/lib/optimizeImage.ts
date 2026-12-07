export function optimizeSanityImage(url?: string, width = 1200, quality = 85): string {
  if (!url) return "";
  if (!url.includes("cdn.sanity.io")) return url;
  // Cap quality to 90 so Sanity serves crisp AVIF/WebP via auto=format instead of uncompressed JPEGs/PNGs
  const validQuality =
    typeof quality === "number" && quality >= 1 && quality <= 100
      ? Math.min(quality, 90)
      : 85;
  const baseUrl = url.split("?")[0];
  return `${baseUrl}?auto=format&fit=max&w=${width}&q=${validQuality}`;
}

export function buildSanitySrcSet(
  url?: string,
  widths: number[] = [480, 768, 1200],
  quality = 85
): string {
  if (!url || !url.includes("cdn.sanity.io")) return "";
  return widths
    .map((w) => `${optimizeSanityImage(url, w, quality)} ${w}w`)
    .join(", ");
}

export function optimizePortraitImage(
  url?: string,
  preset: "home" | "about" = "home",
  hotspot?: { x?: number; y?: number } | null
): string {
  const defaultMountainUrl =
    "https://cdn.sanity.io/images/fqd3bez7/production/adbbc35d9515fd0de64f9ceebd01bdff0965fe38-3024x4032.webp";
  const target = url || defaultMountainUrl;

  if (!target.includes("cdn.sanity.io")) return target;

  // Fallback crop when the default archive mountain asset is rendered
  if (target.includes("adbbc35d9515fd0de64f9ceebd01bdff0965fe38")) {
    return `${target.split("?")[0]}?rect=720,180,1800,2250&w=660&h=825&auto=format&q=85`;
  }

  const width = preset === "about" ? 800 : 660;
  const height = preset === "about" ? 1000 : 825;
  const fpX = typeof hotspot?.x === "number" ? hotspot.x.toFixed(2) : "0.50";
  const fpY = typeof hotspot?.y === "number" ? hotspot.y.toFixed(2) : "0.28";
  const baseUrl = target.split("?")[0];
  return `${baseUrl}?auto=format&fit=crop&crop=focalpoint&fp-x=${fpX}&fp-y=${fpY}&w=${width}&h=${height}&q=85`;
}
