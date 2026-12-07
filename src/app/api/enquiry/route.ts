import { getCategories, getProductsByCategory } from "@/lib/catalog";
import { validateEnquiry } from "@/lib/enquiry";
import { deliverEnquiry } from "@/lib/mailer";

const MAX_BODY = 20_000;
const LIMIT = 5;
const WINDOW_MS = 10 * 60_000;

// Per server instance, so a brake on simple spam rather than a hard guarantee.
const hits = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

function sameSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  return URL.canParse(origin) && new URL(origin).host === host;
}

const fail = (status: number, message: string) => Response.json({ success: false, message }, { status });

export async function POST(request: Request) {
  if (!sameSite(request)) return fail(403, "Forbidden");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return fail(413, "Too large");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "Too large");
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fail(400, "Invalid request");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "Invalid request");
  }

  // Hidden field filled in: a bot. Answer as if it worked, send nothing.
  if (body.botcheck) return Response.json({ success: true });

  const catalog = getCategories().map((c) => ({ slug: c.slug, products: getProductsByCategory(c.slug).map((p) => p.slug) }));
  const result = validateEnquiry(body, catalog);
  if (!result.ok) return fail(400, "Invalid enquiry");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail(429, "Too many enquiries");

  try {
    await deliverEnquiry(result.value);
    return Response.json({ success: true });
  } catch (err) {
    console.error("enquiry email failed:", err instanceof Error ? err.message : err);
    return fail(502, "Email could not be sent");
  }
}
