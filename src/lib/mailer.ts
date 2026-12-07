import nodemailer from "nodemailer";
import { getCategory, getProduct } from "@/lib/catalog";
import type { EnquiryInput } from "@/lib/enquiry";
import { buildEnquiryEmail } from "@/lib/enquiryEmail";

// Server only: reads the mailbox password. Import it from route handlers, never from a component.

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
    ...buildEnquiryEmail(v, {
      category: getCategory(v.category)?.name ?? v.category,
      product: v.product ? (getProduct(v.category, v.product)?.name ?? v.product) : "",
    }),
  });
}
