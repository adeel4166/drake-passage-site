import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { OriginFigure } from "@/components/ui/OriginFigure";
import { ORIGIN_PHOTOS } from "@/data/origin";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ARRANGE_STEPS, CERTIFICATES, TESTS, WARNING_SIGNS } from "@/data/certificates";
import { company } from "@/data/company";
import { whatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMeta({
  title: "Export certificates and documents",
  description: "Certificate of origin, COA, SGS inspection and phytosanitary certificate from Pakistan: what each one shows, who issues it and how to check it.",
  path: "/certifications",
});

const PHOTO = ORIGIN_PHOTOS.find((p) => p.id === "paddy-chunian");

export default function CertificationsPage() {
  return (
    <>
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1>Certifications and documents</h1>
            <p className="mt-4 text-muted text-[1.2rem]">The right papers get your goods through customs. Here is what each certificate shows, who issues it, and how you can check that it is genuine.</p>
            <p className="mt-4 text-muted">These certificates are issued for your own shipment, not copied from an old one. Each is available on request and agreed before you confirm the order.</p>
            <section aria-labelledby="registration" className="mt-8 rounded-tile bg-navy p-6 text-salt">
              <h2 id="registration" className="text-salt text-[1.35rem]">Our company registration</h2>
              <dl className="m-0 mt-4 grid gap-4 sm:grid-cols-3">
                <div><dt className="text-salt/70 text-[15px]">Registered name</dt><dd className="m-0 font-semibold">{company.legalName}</dd></div>
                <div><dt className="text-salt/70 text-[15px]">SECP registration no.</dt><dd className="m-0 font-semibold">{company.cuin}</dd></div>
                <div><dt className="text-salt/70 text-[15px]">National tax number</dt><dd className="m-0 font-semibold">{company.ntn}</dd></div>
              </dl>
            </section>
          </div>
          {PHOTO && <OriginFigure photo={PHOTO} sizes="(min-width: 1024px) 33vw, (min-width: 448px) 448px, 100vw" className="max-w-md lg:col-span-4" />}
        </div>

        <h2 className="mt-16">Certificates for your shipment</h2>
        <ul className="m-0 mt-8 grid list-none gap-6 p-0 md:grid-cols-2">
          {CERTIFICATES.map((c) => (
            <li key={c.name} className="rounded-tile border border-line bg-white p-6">
              <h3 className="text-[1.35rem]">{c.name}</h3>
              <p className="mt-2 text-muted">{c.shows}</p>
              <dl className="m-0 mt-4 space-y-3 text-[1rem]">
                <div><dt className="font-semibold">Issued by</dt><dd className="m-0 text-muted">{c.issuedBy}</dd></div>
                <div><dt className="font-semibold">When</dt><dd className="m-0 text-muted">{c.when}</dd></div>
                <div>
                  <dt className="font-semibold">How to check it</dt>
                  <dd className="m-0 text-muted">{c.check}{c.checkLink && <> <a href={c.checkLink.href} target="_blank" rel="noopener noreferrer">{c.checkLink.label}</a></>}</dd>
                </div>
              </dl>
              <p className="mb-0 mt-4 text-[1rem]"><Link href={`/contact?inquiry=certificate&name=${encodeURIComponent(c.name)}`} aria-label={`Ask about the ${c.name}`}>Ask about this document</Link></p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">Other certificates, such as fumigation, can be arranged on request to meet the rules of your country. If you plan to claim a lower import duty, ask us about the origin document before you order.</p>
      </Container>

      <section className="bg-gold-soft py-20">
        <Container>
          <h2>Tests and documents by product</h2>
          <p className="mt-4 text-muted">A starting point for your discussion with your customs broker. The rules of your country decide the final list.</p>
          <div className="mt-8"><DataTable label="Tests and documents by product" {...TESTS} /></div>
          <p className="mt-6"><Link href="/insights/import-documents-from-pakistan">Read the import documents guide</Link></p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2>How to arrange your documents</h2>
          <div className="mt-8"><ProcessSteps steps={ARRANGE_STEPS} /></div>
          <div className="mt-14 rounded-tile border border-line bg-white p-8">
            <h2 className="text-[1.6rem]">Warning signs on any certificate</h2>
            <p className="mt-3 text-muted">Use this list with every supplier, including us. If you see one of these, ask before you pay.</p>
            <ul className="mb-0 mt-4 list-disc space-y-2 pl-5">{WARNING_SIGNS.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </Container>
      </section>

      <section className="bg-leaf py-20">
        <Container className="text-center">
          <h2>Not sure what your country needs?</h2>
          <p className="mx-auto mt-4 text-muted">Send us the product and destination. We will tell you which documents we can arrange.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact?inquiry=certificate">Ask about documents</Button>
            <Button href={whatsAppUrl("Documents enquiry")} external variant="whatsapp">Chat on WhatsApp</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
