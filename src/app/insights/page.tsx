import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GUIDES } from "@/data/guides";
import { whatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Guides for importers buying from Pakistan",
  description: "Practical guides for wholesale buyers: trade terms, rice types, Himalayan salt grain sizes, import documents and a season calendar for Pakistani produce.",
  path: "/insights",
});

const CARDS = [
  ...GUIDES.map((g) => ({ title: g.title, text: g.description, href: `/insights/${g.slug}` })),
  { title: "Season calendar", text: "Harvest and supply months for rice, potatoes, onions, spices, mangoes and Kinnow, on one page.", href: "/season-calendar" },
];

export default function InsightsPage() {
  return (
    <>
      <Container className="py-16">
        <h1>Insights</h1>
        <p className="mt-4 text-muted text-[1.2rem]">Short, practical guides to help you choose the right product, compare quotes and avoid problems at the port.</p>
        <ul className="m-0 mt-10 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <li key={c.href} className="rounded-tile border border-line bg-white p-6">
              <h2 className="text-[1.35rem]"><Link href={c.href}>{c.title}</Link></h2>
              <p className="mb-0 mt-3 text-muted text-[1rem]">{c.text}</p>
            </li>
          ))}
        </ul>
      </Container>
      <section className="bg-leaf py-20">
        <Container className="text-center">
          <h2>Have a question we have not covered?</h2>
          <p className="mx-auto mt-4 text-muted">Ask us about grades, packing, documents or shipping.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact">Get a quote</Button>
            <Button href={whatsAppUrl()} external variant="whatsapp">Chat on WhatsApp</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
