import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import { joinOr } from "@/lib/seo";

export function TermsBand() {
  return (
    <section className="bg-navy py-16 text-salt">
      <Container className="grid gap-10 md:grid-cols-3">
        <div><h2 className="text-salt">Terms at a glance</h2><p className="mt-4"><Link href="/terms" className="text-teal-bright">Read the full terms</Link></p></div>
        <dl className="m-0 grid gap-6 md:col-span-2 md:grid-cols-2">
          <div><dt className="font-semibold">Trade terms</dt><dd className="m-0 text-salt/85">{joinOr(company.tradeTerms)}. FOB is quoted at Karachi port, CIF and CNF to your destination port; Ex-Works means you collect from the agreed pickup point in Pakistan.</dd></div>
          <div><dt className="font-semibold">Payment</dt><dd className="m-0 text-salt/85">Agreed with you and written on the proforma invoice. Repeat buyers: {company.paymentTerms.repeatBuyers}. We also accept {company.paymentTerms.alternative}.</dd></div>
          <div><dt className="font-semibold">Samples</dt><dd className="m-0 text-salt/85">Dispatched by {company.sampleCouriers.join(" or ")}.</dd></div>
          <div><dt className="font-semibold">Documents</dt><dd className="m-0 text-salt/85">Certificate of origin, certificate of analysis (COA), SGS inspection and phytosanitary certificate on request.</dd></div>
        </dl>
      </Container>
    </section>
  );
}
