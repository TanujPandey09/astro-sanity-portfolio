import { defineMiddleware } from "astro:middleware";

/**
 * Explicitly allowlisted public HTML route prefixes eligible for conservative Netlify Edge caching.
 * Excludes /api/*, /contact (query-contextual inquiry destination), /404, redirects (3xx),
 * errors (4xx/5xx), and non-HTML responses.
 */
const CACHEABLE_EXACT_ROUTES = new Set([
  "/",
  "/agency",
  "/about",
  "/projects",
  "/templates",
  "/blogs",
  "/services",
  "/industries",
]);

const CACHEABLE_PREFIXES = [
  "/projects/",
  "/templates/",
  "/blogs/",
  "/services/",
  "/industries/",
];

const isPublicCacheablePath = (pathname: string): boolean => {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (normalized.startsWith("/api/") || normalized === "/404" || normalized === "/contact") {
    return false;
  }
  if (CACHEABLE_EXACT_ROUTES.has(normalized)) return true;
  return CACHEABLE_PREFIXES.some((prefix) => normalized.startsWith(prefix));
};

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();

  // Only cache GET 200 OK public HTML responses on explicitly allowlisted routes
  if (context.request.method !== "GET") return response;
  if (response.status !== 200) return response;

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return response;

  const { pathname, searchParams } = context.url;
  if (!isPublicCacheablePath(pathname)) return response;

  // Never cache authenticated, personalized, or cookie-setting responses
  if (
    context.request.headers.get("authorization") ||
    response.headers.get("set-cookie")
  ) {
    return response;
  }

  // Never cache preview/draft query requests
  if (searchParams.has("preview") || searchParams.has("draft")) {
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  // Conservative Netlify Edge & Durable cache policy:
  // Browser revalidates (max-age=0); Netlify CDN serves fresh for 5m + SWR 5m.
  // Vary only on preview|draft query params so tracking params (utm_*) share the warm public cache
  // while preview/draft requests are isolated and never served from or pollute the public cache.
  response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  response.headers.set(
    "Netlify-CDN-Cache-Control",
    "public, durable, s-maxage=300, stale-while-revalidate=300"
  );
  response.headers.set("Netlify-Vary", "query=preview|draft");

  return response;
});
