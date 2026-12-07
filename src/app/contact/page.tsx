import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { OfficeMap } from "@/components/contact/OfficeMap";
import { EnquiryFormLoader } from "@/components/contact/EnquiryFormLoader";
import { getCategories, getProductsByCategory } from "@/lib/catalog";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { FAQS } from "@/data/faq";
import { company } from "@/data/company";

export const metadata: Metadata = pageMeta({
  title: "Contact: get a quote or a sample",
  description: `Request a quote, a sample or export documents from Drake Passage, Lahore. WhatsApp or phone ${company.phoneDisplay}, email, ${company.hours}.`,
  path: "/contact",
});

export default function ContactPage() {
  const formCategories = getCategories().map((c) => ({
    slug: c.slug, name: c.name, products: getProductsByCategory(c.slug).map((p) => ({ slug: p.slug, name: p.name })),
  }));

  return (
    <Container className="py-16">
      <JsonLd data={{ "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
      <h1>Let&apos;s move your next shipment</h1>
      <p className="mt-4 text-muted">Tell us what you need, where it is going, and the quantity.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5"><ContactDetails /></div>
        <section id="enquiry" aria-label="Enquiry form" className="lg:col-span-7">
          <h2 className="mb-6">Send your requirement</h2>
          <EnquiryFormLoader categories={formCategories} />
        </section>
      </div>
      <section id="location" className="mt-20 scroll-mt-24">
        <h2>Find our office</h2>
        <p className="mt-2 mb-6 text-muted">{company.address}</p>
        <OfficeMap />
      </section>
      <section id="faq" className="mt-20 max-w-3xl scroll-mt-24">
        <h2 className="mb-6">Frequently asked questions</h2>
        <FaqList items={FAQS} />
      </section>
    </Container>
  );
}
