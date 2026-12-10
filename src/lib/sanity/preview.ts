import crypto from "node:crypto";
import { createClient } from "@sanity/client";
import type { AstroGlobal } from "astro";

export const PREVIEW_COOKIE_NAME = "__sanity_preview";

function getEnv(name: string): string {
  return (
    (import.meta.env?.[name] as string | undefined) ||
    (typeof process !== "undefined" ? process.env?.[name] : undefined) ||
    ""
  ).trim();
}

export function getPreviewSecret(): string {
  return getEnv("SANITY_PREVIEW_SECRET");
}

export function getSanityReadToken(): string {
  return getEnv("SANITY_API_READ_TOKEN");
}

function signToken(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function createPreviewCookieValue(secret: string): string {
  const sig = signToken("sanity-draft-preview-v1", secret);
  return `1.${sig}`;
}

export function verifyPreviewCookieValue(cookieVal: string | undefined, secret: string): boolean {
  if (!cookieVal || !secret) return false;
  const expected = createPreviewCookieValue(secret);
  const a = Buffer.from(cookieVal, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isConstantTimeMatch(input: string, secret: string): boolean {
  if (!input || !secret) return false;
  const a = Buffer.from(input, "utf8");
  const b = Buffer.from(secret, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isPreviewActive(Astro: Pick<AstroGlobal, "cookies">): boolean {
  const secret = getPreviewSecret();
  const readToken = getSanityReadToken();
  if (!secret || !readToken) return false;
  const cookieVal = Astro.cookies.get(PREVIEW_COOKIE_NAME)?.value;
  return verifyPreviewCookieValue(cookieVal, secret);
}

export function getPreviewSanityClient() {
  const token = getSanityReadToken();
  if (!token) return null;
  return createClient({
    projectId: "fqd3bez7",
    dataset: "production",
    apiVersion: "2024-01-01",
    useCdn: false,
    perspective: "previewDrafts",
    token,
  });
}

export function applyPreviewResponseHeaders(Astro: Pick<AstroGlobal, "response">) {
  Astro.response.headers.set("Cache-Control", "private, no-store, max-age=0, must-revalidate");
  Astro.response.headers.set("CDN-Cache-Control", "no-store");
  Astro.response.headers.set("Netlify-CDN-Cache-Control", "no-store");
  Astro.response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
}

/**
 * Fetches either draft+published (when authorized preview cookie is active)
 * or strictly published documents (default public path).
 */
export async function fetchWithPreviewFallback<T>(
  Astro: Pick<AstroGlobal, "cookies" | "response">,
  publishedQuery: string,
  draftQuery: string,
  params: Record<string, any>,
  publicFetcher: () => Promise<T | null>
): Promise<{ data: T | null; isPreview: boolean }> {
  if (isPreviewActive(Astro)) {
    const previewClient = getPreviewSanityClient();
    if (previewClient) {
      applyPreviewResponseHeaders(Astro);
      try {
        const draftData = await previewClient.fetch<T>(draftQuery, params);
        return { data: draftData ?? null, isPreview: true };
      } catch (err) {
        console.error("[Sanity Preview] Failed draft fetch:", err);
      }
    }
  }
  const pubData = await publicFetcher();
  return { data: pubData ?? null, isPreview: false };
}
