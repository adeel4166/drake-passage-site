import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";
import { TERMS, TERMS_UPDATED } from "@/data/terms";

export const metadata: Metadata = pageMeta({
  title: "Terms and conditions of sale",
  description: "Drake Passage export terms: orders, payment by advance, LC or agreed terms, trade terms, samples, quality, inspection, claims, cancellation and disputes.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="py-16">
      <h1>Terms and conditions</h1>
      <p className="mt-4 text-muted text-[1.2rem]">How we quote, take payment, ship and handle claims, so both sides know what to expect before an order is confirmed.</p>
      <p className="mt-2 text-muted">Last updated: {TERMS_UPDATED}</p>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <nav aria-label="Terms sections" className="lg:col-span-4">
          <div className="rounded-tile border border-line bg-white p-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <p className="m-0 font-semibold">On this page</p>
            <ol className="m-0 mt-3 list-decimal space-y-1 pl-7 text-[1rem]">
              {TERMS.map((s) => <li key={s.id}><a href={`#${s.id}`} className="no-underline hover:underline">{s.title}</a></li>)}
            </ol>
          </div>
        </nav>

        <div className="lg:col-span-8">
          {TERMS.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-line py-8 first:border-t-0 first:pt-0">
              <h2 className="text-[1.5rem]">{i + 1}. {s.title}</h2>
              <ul className="m-0 mt-4 max-w-prose list-disc space-y-2 pl-5">
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          ))}

          <section className="mt-4 rounded-tile bg-leaf p-8">
            <h2 className="text-[1.5rem]">Questions about these terms?</h2>
            <p className="mt-3">
              Ask us before you order. Email <a href={`mailto:${company.email}`} className="break-all">{company.email}</a> or call <a href={`tel:+${company.phoneE164}`} className="whitespace-nowrap">{company.phoneDisplay}</a>, {company.hours}.
            </p>
            <div className="mt-6"><Button href="/contact">Contact us</Button></div>
          </section>
        </div>
      </div>
    </Container>
  );
}
