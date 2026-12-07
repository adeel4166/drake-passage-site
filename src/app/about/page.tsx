import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OriginFigure } from "@/components/ui/OriginFigure";
import { company } from "@/data/company";
import { ORIGIN_PHOTOS } from "@/data/origin";
import { getCategories, getProductsByCategory } from "@/lib/catalog";
import { joinOr } from "@/lib/seo";
import { whatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "About us: export company in Lahore",
  description: "Drake Passage (Private) Limited is an export company in Lahore, Pakistan. Our office address, where each product comes from, and how to check us before you pay.",
  path: "/about",
});

const CHECKS: { title: string; detail: string }[] = [
  { title: "Meet us on a video call", detail: "Ask for a video call before you order. Speak to us directly and ask about the product, packing and shipment." },
  { title: "Visit our office", detail: `You or your agent in Pakistan can meet us at our Lahore office. Contact us first to fix a time, ${company.hours}.` },
  { title: "Test a sample", detail: `We send samples by ${joinOr(company.sampleCouriers)}. Check the grade yourself, or have it tested by a laboratory you choose.` },
  { title: "Send an inspector", detail: "SGS pre-shipment inspection can be arranged on request, so an independent company checks the goods before they leave Pakistan." },
];

// What a buyer should have written into the specification, by category slug.
const SPEC_POINTS: Record<string, string> = {
  salt: "Colour, grain size, sodium chloride (NaCl) and moisture. For lamps, tiles and cookware: size, weight and finish.",
  rice: "Grain length, moisture, broken grains, damaged grains and purity.",
  potato: "Size grade, weight per tuber, skin and flesh colour.",
  onion: "Type, size grade and quality.",
  spices: "Colour, moisture and ash. Curcumin for turmeric; pungency and aflatoxin for chilli.",
  fruits: "Variety, size, count per carton and colour.",
};

const PROTECTIONS: { title: string; detail: string }[] = [
  { title: "Everything in writing", detail: "The proforma invoice states the specification, packing, price, trade term and payment method before you pay." },
  { title: "Letter of credit accepted", detail: "If you prefer not to pay in advance, ask for an LC or other terms agreed between us." },
  { title: "A clear claims process", detail: "Our terms set out how to make a claim, the time limits, and what happens when a claim is accepted." },
  { title: "Safe bank details", detail: `Pay only to the account on our proforma invoice. If a message says our bank details have changed, call ${company.phoneDisplay} before you pay.` },
];

export default function AboutPage() {
  const sources = getCategories().map((c) => ({
    slug: c.slug,
    name: c.name,
    places: [...new Set(getProductsByCategory(c.slug).flatMap((p) => (p.origin ?? "").replace(/, Pakistan$/, "").split(" and ")))].filter(Boolean).join(", "),
    points: SPEC_POINTS[c.slug],
  }));
  const photos = ORIGIN_PHOTOS.filter((p) => p.id === "khewra-interior" || p.id === "paddy-chunian");

  return (
    <>
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1>About Drake Passage</h1>
            <p className="mt-4 text-muted text-[1.2rem]">{company.legalName} is an export company based in Lahore and registered with the Securities and Exchange Commission of Pakistan (SECP). We supply Himalayan salt, rice, potatoes, onions, spices and fruit to wholesale buyers abroad.</p>
            <p className="mt-4 text-muted">We source from growers, mills and processors in Pakistan&apos;s producing regions, check grade and packing before dispatch, and prepare the export documents. You deal with us directly, from your first enquiry until the goods are shipped.</p>
            <p className="mt-4 text-muted">Buying from a supplier in another country takes trust. This page shows where to find us, where each product comes from, and how you can check us before you pay.</p>
          </div>
          <section aria-labelledby="company-details" className="self-start rounded-tile bg-navy p-8 text-salt lg:col-span-5">
            <h2 id="company-details" className="text-salt text-[1.6rem]">Company details</h2>
            <dl className="m-0 mt-5 space-y-4">
              <div><dt className="text-salt/70 text-[15px]">Company name</dt><dd className="m-0 font-semibold">{company.legalName}</dd></div>
              <div><dt className="text-salt/70 text-[15px]">SECP registration no. (CUIN)</dt><dd className="m-0 font-semibold">{company.cuin}</dd></div>
              <div><dt className="text-salt/70 text-[15px]">National tax number (NTN)</dt><dd className="m-0 font-semibold">{company.ntn}</dd></div>
              <div><dt className="text-salt/70 text-[15px]">Office</dt><dd className="m-0 font-semibold">{company.address}</dd></div>
              <div><dt className="text-salt/70 text-[15px]">Phone / WhatsApp</dt><dd className="m-0 font-semibold"><a href={`tel:+${company.phoneE164}`} className="text-salt no-underline">{company.phoneDisplay}</a></dd></div>
              <div><dt className="text-salt/70 text-[15px]">Email</dt><dd className="m-0 font-semibold break-all"><a href={`mailto:${company.email}`} className="text-salt no-underline">{company.email}</a></dd></div>
              <div><dt className="text-salt/70 text-[15px]">Hours</dt><dd className="m-0 font-semibold">{company.hours}</dd></div>
            </dl>
          </section>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <section className="rounded-tile border border-line bg-white p-8">
            <h2 className="text-[1.6rem]">Our aim</h2>
            <p className="mt-3 mb-0 text-muted">To be the supplier you come back to. We want to earn your second order by how we handle the first: goods that match the agreed specification, packing as you approved it, and an honest answer whenever you ask a question.</p>
          </section>
          <section className="rounded-tile border border-line bg-white p-8">
            <h2 className="text-[1.6rem]">Our mission</h2>
            <p className="mt-3 mb-0 text-muted">Pakistan produces salt, rice, spices and fruit that buyers want, but ordering from another country can feel uncertain. Our mission is to make it clear and simple: find the right source, offer a sample first, put every detail in writing, and keep you informed until your goods are shipped.</p>
          </section>
        </div>
      </Container>

      <section className="bg-gold-soft py-20">
        <Container>
          <h2>Check us before you pay</h2>
          <p className="mt-4 text-muted">You do not have to take our word for it. Use any of these before you confirm an order.</p>
          <ol className="m-0 mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {CHECKS.map((c, i) => (
              <li key={c.title} className="rounded-tile border border-line bg-white p-6">
                <span aria-hidden="true" className="font-display text-3xl leading-none text-teal">{i + 1}</span>
                <h3 className="mt-3 text-[1.25rem]">{c.title}</h3>
                <p className="mb-0 mt-2 text-muted text-[1rem]">{c.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={whatsAppUrl("Video call request")} external variant="whatsapp">Ask for a video call</Button>
            <Button href="/contact?inquiry=sample" variant="secondary">Request a sample</Button>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2>Where each product comes from</h2>
          <p className="mt-4 text-muted">Each product is sourced from an area of Pakistan known for it. Beside it is what to agree in the written specification, so the goods can be checked against it.</p>
          <dl className="m-0 mt-8 divide-y divide-line overflow-hidden rounded-tile border border-line bg-white">
            {sources.map((s) => (
              <div key={s.slug} className="grid gap-1 p-5 md:grid-cols-12 md:gap-6">
                <dt className="font-semibold md:col-span-2"><Link href={`/products/${s.slug}`}>{s.name}</Link></dt>
                <dd className="m-0 md:col-span-4">{s.places}</dd>
                <dd className="m-0 text-muted md:col-span-6">{s.points}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {photos.map((p) => <OriginFigure key={p.id} photo={p} />)}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-20 text-salt">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-salt">How your order is protected</h2>
            <p className="mt-4"><Link href="/terms" className="text-teal-bright">Read the full terms</Link></p>
          </div>
          <dl className="m-0 grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {PROTECTIONS.map((p) => (
              <div key={p.title}><dt className="font-semibold">{p.title}</dt><dd className="m-0 mt-1 text-salt/85">{p.detail}</dd></div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-leaf py-20">
        <Container className="text-center">
          <h2>Tell us what you need</h2>
          <p className="mt-4 text-muted mx-auto">Send the product, quantity and destination and we will come back with a quote.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact">Get a quote</Button>
            <Button href={whatsAppUrl()} external variant="whatsapp">Chat on WhatsApp</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
