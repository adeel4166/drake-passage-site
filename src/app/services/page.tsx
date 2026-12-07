import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { LoadingIllustration } from "@/components/ui/LoadingIllustration";
import { CLAIM_STEPS, DOCUMENTS, DUTIES, LOADING_CHECKS, ORDER_STEPS, SERVICES } from "@/data/services";
import { whatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Export services and order process",
  description: "How we handle your order from Pakistan: sourcing, samples, packing, inspection, documents and shipping from Karachi, and who does what on each term.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Container className="py-16">
        <h1>Export services</h1>
        <p className="mt-4 text-muted text-[1.2rem]">We source the product, have it packed to your requirement, prepare the documents and ship from Karachi. You deal with one company from the first enquiry until your goods are shipped.</p>
        <h2 className="mt-14">What we do for you</h2>
        <ul className="m-0 mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.title} className="rounded-tile border border-line bg-white p-6">
              <h3 className="text-[1.25rem]">{s.title}</h3>
              <p className="mb-0 mt-2 text-muted text-[1rem]">{s.detail}</p>
              {s.link && <p className="mb-0 mt-3 text-[1rem]"><Link href={s.link.href}>{s.link.label}</Link></p>}
            </li>
          ))}
        </ul>
      </Container>

      <section className="bg-gold-soft py-20">
        <Container>
          <h2>How your order works</h2>
          <p className="mt-4 text-muted">Six steps, with what you do and what you receive at each one.</p>
          <ol className="m-0 mt-8 list-none divide-y divide-line overflow-hidden rounded-tile border border-line bg-white p-0">
            {ORDER_STEPS.map((s, i) => (
              <li key={s.title} className="grid gap-4 p-6 md:grid-cols-12 md:gap-6">
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-teal">{i + 1}</span>
                  <h3 className="text-[1.25rem]">{s.title}</h3>
                </div>
                <div className="md:col-span-4"><p className="m-0 font-semibold">You do</p><p className="m-0 text-muted text-[1rem]">{s.you}</p></div>
                <div className="md:col-span-4"><p className="m-0 font-semibold">You receive</p><p className="m-0 text-muted text-[1rem]">{s.receive}</p></div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2>What can be checked before shipment</h2>
          <p className="mt-4 text-muted">Ask for an SGS inspection if you want an independent check. Agree the points to be checked, and who pays, before you confirm the order.</p>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
            <figure className="m-0">
              <LoadingIllustration />
              <figcaption className="mt-2 text-muted text-[15px]">Illustration of container loading.</figcaption>
            </figure>
            <ol className="m-0 list-none space-y-4 p-0">
              {LOADING_CHECKS.map((c, i) => (
                <li key={c.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-bright font-semibold text-ink">{i + 1}</span>
                  <div><h3 className="text-[1.15rem]">{c.title}</h3><p className="m-0 text-muted text-[1rem]">{c.detail}</p></div>
                </li>
              ))}
            </ol>
          </div>

          <h2 className="mt-20">Who does what on each trade term</h2>
          <p className="mt-4 text-muted">With Ex-Works, you collect from the pickup point named in your proforma invoice. <Link href="/insights/fob-cif-cnf-ex-works">Read the trade terms guide</Link>.</p>
          <div className="mt-6"><DataTable label="Who does what on each trade term" {...DUTIES} /></div>

          <h2 className="mt-20">Your documents</h2>
          <p className="mt-4 text-muted">The set depends on your product, trade term and country. Send us the list from your customs broker before you confirm the order.</p>
          <div className="mt-6"><DataTable label="Shipping documents" {...DOCUMENTS} /></div>
        </Container>
      </section>

      <section className="bg-navy py-20 text-salt">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-salt">If something is wrong</h2>
            <p className="mt-4 text-salt/85">A clear process for claims, agreed before you order.</p>
            <p className="mt-4"><Link href="/terms#claims" className="text-teal-bright">Read the full claims terms</Link></p>
          </div>
          <ol className="m-0 list-decimal space-y-3 pl-6 lg:col-span-7">{CLAIM_STEPS.map((c) => <li key={c} className="pl-2">{c}</li>)}</ol>
        </Container>
      </section>

      <section className="bg-leaf py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2>Get an exact quote</h2>
            <p className="mt-4 text-muted">The more of this you send, the more exact the first quote will be.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">Get a quote</Button>
              <Button href={whatsAppUrl()} external variant="whatsapp">Chat on WhatsApp</Button>
            </div>
          </div>
          <div className="rounded-tile border border-line bg-white p-8">
            <p className="m-0 font-semibold">What to send us</p>
            <ul className="mb-0 mt-3 list-disc pl-5 text-muted">
              <li>Product, grade and specification</li>
              <li>Quantity and packing</li>
              <li>Destination country and port</li>
              <li>Trade term and preferred payment method</li>
              <li>Documents or tests your country requires</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
