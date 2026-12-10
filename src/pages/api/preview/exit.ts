import type { APIRoute } from "astro";
import { PREVIEW_COOKIE_NAME } from "../../../lib/sanity/preview";

export const prerender = false;

const clearAndRedirect = (url: URL, cookies: any, redirect: any) => {
  cookies.delete(PREVIEW_COOKIE_NAME, { path: "/" });
  const rawRedirect = url.searchParams.get("redirect") || "/";
  const safeRedirect =
    rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/";
  return redirect(safeRedirect, 303);
};

export const POST: APIRoute = async ({ url, cookies, redirect }) =>
  clearAndRedirect(url, cookies, redirect);

export const GET: APIRoute = async ({ url, cookies, redirect }) =>
  clearAndRedirect(url, cookies, redirect);
