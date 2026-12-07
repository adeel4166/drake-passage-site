import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { PRIVATE_LABEL_PRODUCTS, PRIVATE_LABEL_STEPS } from "@/data/privateLabel";
import { getProduct } from "@/lib/catalog";
import { whatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Private label salt, rice and spices",
  description: "Himalayan salt, Basmati rice and spices from Pakistan packed under your own brand. Pack types and sizes, the order steps and what to send us for a quote.",
  path: "/private-label",
});

export default function PrivateLabelPage() {
  return (
    <>
      <Container className="py-16">
        <h1>Private label</h1>
        <p className="mt-4 max-w-prose text-muted text-[1.2rem]">You bring the brand, we supply and pack the product. Choose a product and a pack, send your artwork, and approve a sample before the order is packed.</p>

        <h2 className="mt-16">What we can pack for you</h2>
        <ul className="m-0 mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {PRIVATE_LABEL_PRODUCTS.map((p) => (
            <li key={p.title} className="overflow-hidden rounded-tile border border-line bg-white">
              <div className="relative aspect-[3/2] bg-navy">
                <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-[1.25rem]"><Link href={p.href}>{p.title}</Link></h3>
                <ul className="mb-0 mt-3 list-disc space-y-1 pl-5 text-muted">
                  {getProduct(p.category, p.slug)?.packagingOptions.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">Need another product or pack size? Ask us and we will tell you what is possible.</p>
      </Container>

      <section className="bg-leaf py-20">
        <Container>
          <h2>How a private label order works</h2>
          <div className="mt-10"><ProcessSteps steps={PRIVATE_LABEL_STEPS} /></div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2>Get a private label quote</h2>
            <p className="mt-4 text-muted">The more of this you send, the more exact the first quote will be.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact?inquiry=private-label">Get a quote</Button>
              <Button href={whatsAppUrl("Private label enquiry")} external variant="whatsapp">Chat on WhatsApp</Button>
            </div>
          </div>
          <div className="rounded-tile border border-line bg-white p-8">
            <p className="m-0 font-semibold">What to send us</p>
            <ul className="mb-0 mt-3 list-disc pl-5 text-muted">
              <li>Product, grade and grain size</li>
              <li>Pack type, pack size and number of packs</li>
              <li>Artwork, or a photo of a pack you like</li>
              <li>Destination country and port</li>
              <li>Label rules for your market, if you know them</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
