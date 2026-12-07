// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const { sendMail, createTransport } = vi.hoisted(() => {
  const sendMail = vi.fn();
  return { sendMail, createTransport: vi.fn((options: object) => ({ sendMail, options })) };
});
vi.mock("nodemailer", () => ({ default: { createTransport } }));

import { POST } from "@/app/api/enquiry/route";

const value = {
  fullName: "Amina Khan", email: "amina@importco.ae", company: "ImportCo", phone: "",
  category: "rice", product: "irri-6", destination: "United Arab Emirates", quantity: "2 x 40ft containers",
  tradeTerm: "CIF", message: "Please quote IRRI-6, 25kg PP bags.", enquiryType: "quote",
};
let ip = 0;
const post = (body: unknown, headers: Record<string, string> = {}) => POST(new Request("http://site.test/api/enquiry", {
  method: "POST",
  headers: { origin: "http://site.test", host: "site.test", "x-forwarded-for": `10.0.0.${ip}`, ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
}));

describe("POST /api/enquiry", () => {
  beforeEach(() => {
    ip += 1;
    sendMail.mockReset().mockResolvedValue({});
    createTransport.mockClear();
    vi.stubEnv("SMTP_USER", "sales@example.com");
    vi.stubEnv("SMTP_PASS", "abcd efgh ijkl mnop");
    vi.stubEnv("ENQUIRY_TO", "");
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

  it("emails a valid enquiry to the mailbox with the buyer as reply-to", async () => {
    const res = await post(value);
    expect(res.status).toBe(200);
    expect(createTransport.mock.calls[0][0]).toMatchObject({ auth: { pass: "abcdefghijklmnop" }, secure: true });
    const mail = sendMail.mock.calls[0][0];
    expect(mail).toMatchObject({ to: "sales@example.com", replyTo: { address: "amina@importco.ae" }, subject: "Quote request: IRRI-6, United Arab Emirates" });
    expect(mail.text).toContain("Quantity: 2 x 40ft containers");
    expect(mail.text).not.toContain("Phone:");
    expect(mail.html).toContain("2 x 40ft containers");
  });

  it("sends nothing when the honeypot is filled, but looks successful", async () => {
    expect((await post({ ...value, botcheck: "x" })).status).toBe(200);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("rejects other sites, bad JSON, oversized bodies and invalid data", async () => {
    expect((await post(value, { origin: "http://evil.test" })).status).toBe(403);
    expect((await post("{")).status).toBe(400);
    expect((await post("x".repeat(20_001))).status).toBe(413);
    expect((await post({ ...value, email: "nope" })).status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("stops the sixth enquiry from one address", async () => {
    for (let i = 0; i < 5; i++) expect((await post(value)).status).toBe(200);
    expect((await post(value)).status).toBe(429);
    expect(sendMail).toHaveBeenCalledTimes(5);
  });

  it("reports failure without leaking details when the mailbox is not set up or refuses", async () => {
    sendMail.mockRejectedValue(new Error("535 bad credentials"));
    const refused = await post(value);
    expect(refused.status).toBe(502);
    expect(await refused.text()).not.toContain("535");
    vi.stubEnv("SMTP_PASS", "");
    expect((await post(value)).status).toBe(502);
  });
});
