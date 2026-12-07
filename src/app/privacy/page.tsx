import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "What Drake Passage collects when you send an enquiry, how we use it, who handles it, and how to ask us to correct or delete it.",
  path: "/privacy",
});

const SECTIONS: { title: string; points: string[] }[] = [
  {
    title: "What we collect",
    points: [
      "When you send the enquiry form: your name, email, the product, destination and quantity you need, your message, and your company and phone number if you give them.",
      "When you contact us by email, phone or WhatsApp: your contact details and what you send us.",
      "When you order: the details needed for the invoice, shipping and export documents.",
      "When you visit the website: anonymous visit statistics, such as the page viewed, the country, the type of device and the website you came from. This is measured by Vercel Web Analytics without cookies.",
    ],
  },
  {
    title: "How we use it",
    points: [
      "To answer your enquiry, prepare quotes, send samples and carry out your order.",
      "To keep the business and tax records the law requires.",
      "We do not sell your details or pass them to others for their marketing.",
    ],
  },
  {
    title: "Who else handles it",
    points: [
      "The enquiry form is sent by our website straight to our email inbox. Our email is provided by Google, and WhatsApp messages are handled by WhatsApp under its own privacy policy.",
      "Our website hosting provider may keep technical logs, such as IP addresses, to run and protect the site. The enquiry form also uses your IP address for a short time to limit spam.",
      "The map on our contact page comes from Google Maps. When it loads, Google receives your IP address and may set its own cookies.",
      "For samples and orders, we share what is needed with couriers, shipping lines, banks, inspection companies and government offices.",
      "These services may handle your details in other countries.",
    ],
  },
  {
    title: "Cookies",
    points: ["This website does not use advertising or analytics cookies. The Google map on the contact page may set cookies from Google."],
  },
  {
    title: "How long we keep it",
    points: ["We keep enquiries for as long as needed to deal with them and any follow-up, and order records for as long as the law requires."],
  },
  {
    title: "Your choices",
    points: ["You can ask us what details we hold about you, or ask us to correct or delete them. We will do so unless the law requires us to keep a record."],
  },
];

export default function PrivacyPage() {
  return (
    <Container className="py-16">
      <h1>Privacy policy</h1>
      <p className="mt-4 text-muted text-[1.2rem]">How {company.legalName} handles the details you send us.</p>
      <p className="mt-2 text-muted">Last updated: 7 December 2026</p>
      <div className="mt-10 max-w-3xl">
        {SECTIONS.map((s) => (
          <section key={s.title} className="border-t border-line py-8">
            <h2 className="text-[1.5rem]">{s.title}</h2>
            <ul className="m-0 mt-4 list-disc space-y-2 pl-5">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
        <section className="border-t border-line py-8">
          <h2 className="text-[1.5rem]">Contact</h2>
          <p className="mt-4">Email <a href={`mailto:${company.email}`} className="break-all">{company.email}</a> or write to {company.legalName}, {company.address}.</p>
        </section>
      </div>
    </Container>
  );
}
