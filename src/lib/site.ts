export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");

// Date of the last real content change. Google reads it from the sitemap, so change it only when content changes.
export const CONTENT_UPDATED = "2026-12-07";
