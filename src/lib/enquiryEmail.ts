import type { EnquiryInput } from "@/lib/enquiry";

const TYPES: Record<string, string> = { quote: "Quote request", sample: "Sample request", certificate: "Documents request" };

// Everything below comes from a public form, so it must be escaped before it goes into HTML.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// WhatsApp needs an international number, so local numbers such as 0300... get no button.
function whatsAppNumber(phone: string): string | null {
  const trimmed = phone.trim();
  if (!/^(\+|00)/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "").replace(/^00/, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

const FONT = "font-family:Arial,Helvetica,sans-serif;";

const button = (href: string, label: string, background: string, color: string) =>
  `<td style="padding:0 10px 10px 0"><a href="${esc(href)}" style="${FONT}display:inline-block;padding:12px 22px;border-radius:4px;background:${background};color:${color};font-size:15px;font-weight:bold;text-decoration:none">${label}</a></td>`;

const section = (title: string, rows: [string, string][]) => `
<tr><td style="${FONT}padding:24px 32px 0">
<p style="margin:0 0 8px;font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#14653f">${title}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows.filter(([, v]) => v).map(([label, v]) => `
<tr><td width="130" valign="top" style="${FONT}padding:10px 12px 10px 0;border-top:1px solid #c9dccf;font-size:14px;color:#55625a">${label}</td>
<td valign="top" style="${FONT}padding:10px 0;border-top:1px solid #c9dccf;font-size:15px;font-weight:bold;color:#15201a;word-break:break-word">${esc(v)}</td></tr>`).join("")}
</table></td></tr>`;

/** The email the company receives. Built with tables and inline styles because mail apps ignore most CSS. */
export function buildEnquiryEmail(v: EnquiryInput, names: { category: string; product: string }, now = new Date()): { subject: string; text: string; html: string } {
  const type = TYPES[v.enquiryType] ?? "Enquiry";
  const item = names.product || names.category;
  const received = `${new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" }).format(now)} PKT`;
  const subject = `${type}: ${item}, ${v.destination}`;
  const order: [string, string][] = [["Category", names.category], ["Product", names.product], ["Quantity", v.quantity], ["Destination", v.destination], ["Trade term", v.tradeTerm]];
  const buyer: [string, string][] = [["Name", v.fullName], ["Company", v.company], ["Email", v.email], ["Phone", v.phone]];

  const wa = whatsAppNumber(v.phone);
  const mailto = `mailto:${encodeURIComponent(v.email)}?subject=${encodeURIComponent(`Re: ${type}: ${item}`)}`;
  const greeting = `Hello ${v.fullName}, thank you for your enquiry about ${item}. This is Drake Passage.`;

  const lines = (rows: [string, string][]) => rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
  const text = `${type}\nReceived: ${received}\n\nORDER\n${lines(order)}\n\nBUYER\n${lines(buyer)}\n\nMESSAGE\n${v.message}\n\nSent from the Drake Passage website. Press Reply to answer the buyer.`;

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#e4f1e8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#e4f1e8"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td bgcolor="#0e3b2c" style="background:#0e3b2c;padding:22px 32px;border-bottom:4px solid #d9a93d">
<p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:bold;color:#ffffff">Drake <span style="color:#d9a93d">Passage</span></p>
<p style="${FONT}margin:4px 0 0;font-size:13px;color:#d3e8da">New enquiry from your website</p>
</td></tr>
<tr><td style="${FONT}padding:28px 32px 0">
<p style="margin:0 0 12px"><span style="display:inline-block;padding:5px 12px;border-radius:4px;background:#f9eed0;font-size:13px;font-weight:bold;color:#15201a">${esc(type)}</span></p>
<h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;color:#15201a">${esc(item)}</h1>
<p style="margin:8px 0 0;font-size:14px;color:#55625a">Received ${esc(received)}</p>
</td></tr>
${section("Order details", order)}
${section("Buyer details", buyer)}
<tr><td style="${FONT}padding:24px 32px 0">
<p style="margin:0 0 8px;font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#14653f">Message</p>
<div style="padding:16px 18px;border-left:4px solid #17734a;background:#f2f8f4;font-size:15px;line-height:1.6;color:#15201a;word-break:break-word">${esc(v.message).replace(/\r\n|\r|\n/g, "<br>")}</div>
</td></tr>
<tr><td style="padding:26px 32px 14px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
${button(mailto, "Reply by email", "#17734a", "#ffffff")}${wa ? button(`https://wa.me/${wa}?text=${encodeURIComponent(greeting)}`, "WhatsApp the buyer", "#25d366", "#0e3b2c") : ""}
</tr></table></td></tr>
<tr><td bgcolor="#f2f8f4" style="${FONT}background:#f2f8f4;padding:16px 32px;font-size:13px;line-height:1.5;color:#55625a">You can also press Reply in your mail app. Your answer goes straight to the buyer.<br>Check the buyer before you share bank details or send samples.</td></tr>
</table></td></tr></table>
</body></html>`;
  return { subject, text, html };
}
