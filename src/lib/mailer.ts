import nodemailer from "nodemailer";
import type { EnquiryInput } from "@/lib/enquiry";

// Server only: reads the mailbox password. Import it from route handlers, never from a component.

const SUBJECTS: Record<string, string> = { quote: "Quote request", sample: "Sample request", certificate: "Documents request" };

export function buildEnquiryEmail(v: EnquiryInput): { subject: string; text: string } {
  const rows: [string, string][] = [
    ["Name", v.fullName], ["Email", v.email], ["Company", v.company], ["Phone", v.phone],
    ["Category", v.category], ["Product", v.product], ["Destination", v.destination],
    ["Quantity", v.quantity], ["Trade term", v.tradeTerm],
  ];
  return {
    subject: `${SUBJECTS[v.enquiryType] ?? "Enquiry"}: ${v.category}${v.product ? ` / ${v.product}` : ""}`,
    text: `${rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nMessage:\n${v.message}\n\nSent from the Drake Passage website. Press Reply to answer the buyer.`,
  };
}

export async function deliverEnquiry(v: EnquiryInput): Promise<void> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s/g, ""); // Google shows App Passwords with spaces
  if (!user || !pass) throw new Error("SMTP_USER or SMTP_PASS is not set");

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 10_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  await transport.sendMail({
    from: { name: "Drake Passage website", address: user },
    to: process.env.ENQUIRY_TO?.trim() || user,
    replyTo: { name: v.fullName, address: v.email },
    ...buildEnquiryEmail(v),
  });
}
