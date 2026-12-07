import { describe, it, expect } from "vitest";
import { buildEnquiryEmail } from "@/lib/enquiryEmail";
import type { EnquiryInput } from "@/lib/enquiry";

const value: EnquiryInput = {
  fullName: "Amina Khan", email: "amina@importco.ae", company: "", phone: "+971 50 000 0000",
  category: "spices", product: "turmeric-powder", destination: "Dubai", quantity: "5 tonnes",
  tradeTerm: "CIF", message: "Line one\nLine two", enquiryType: "sample",
};
const names = { category: "Spices", product: "Turmeric powder" };

describe("buildEnquiryEmail", () => {
  it("shows product names, keeps line breaks and links to the buyer", () => {
    const mail = buildEnquiryEmail(value, names);
    expect(mail.subject).toBe("Sample request: Turmeric powder, Dubai");
    expect(mail.html).toContain("Line one<br>Line two");
    expect(mail.html).toContain("https://wa.me/971500000000?");
    expect(mail.html).not.toContain(">Company<");
  });

  it("escapes HTML typed into the form", () => {
    const { html } = buildEnquiryEmail({ ...value, fullName: "<img src=x>", email: "\"><script>@x.co", message: "<a href='http://evil.test'>pay here</a>" }, names);
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<a href='http://evil.test'");
  });

  it("leaves out the WhatsApp button when the phone is not an international number", () => {
    expect(buildEnquiryEmail({ ...value, phone: "as" }, names).html).not.toContain("wa.me");
    expect(buildEnquiryEmail({ ...value, phone: "0300 1234567" }, names).html).not.toContain("wa.me");
  });
});
