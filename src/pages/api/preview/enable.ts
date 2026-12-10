import type { APIRoute } from "astro";
import {
  PREVIEW_COOKIE_NAME,
  getPreviewSecret,
  getSanityReadToken,
  isConstantTimeMatch,
  createPreviewCookieValue,
} from "../../../lib/sanity/preview";

export const prerender = false;

export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const secret = getPreviewSecret();
  const readToken = getSanityReadToken();

  if (!secret || !readToken) {
    return new Response(
      "Draft preview is not configured on this server (missing SANITY_PREVIEW_SECRET or SANITY_API_READ_TOKEN).",
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const providedSecret = url.searchParams.get("secret") || "";
  if (!isConstantTimeMatch(providedSecret, secret)) {
    return new Response("Unauthorized preview token.", {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const rawRedirect = url.searchParams.get("redirect") || "/";
  // Prevent open redirects: only allow relative internal paths starting with single /
  const safeRedirect =
    rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/";

  cookies.set(PREVIEW_COOKIE_NAME, createPreviewCookieValue(secret), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: url.protocol === "https:",
    maxAge: 60 * 60 * 2, // 2 hours
  });

  return redirect(safeRedirect, 307);
};
