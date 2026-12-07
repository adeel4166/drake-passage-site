import type { EnquiryInput } from "@/lib/enquiry";

export const ENQUIRY_URL = "/api/enquiry";

// Runs in the visitor's browser. The email itself is sent by src/app/api/enquiry/route.ts.
export async function sendEnquiry(v: EnquiryInput, botcheck = ""): Promise<{ ok: true } | { ok: false; reason: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);
  try {
    const res = await fetch(ENQUIRY_URL, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ ...v, botcheck }),
      signal: controller.signal,
    });
    // A blocked or failed request can come back as an HTML page, not JSON.
    const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
    return data.success ? { ok: true } : { ok: false, reason: data.message ?? `Server returned ${res.status}` };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") return { ok: false, reason: "Timeout" };
    return { ok: false, reason: err instanceof Error ? err.message : "Network error" };
  } finally {
    clearTimeout(timeout);
  }
}
