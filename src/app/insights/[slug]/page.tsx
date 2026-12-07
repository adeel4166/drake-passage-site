import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { DataTable } from "@/components/ui/DataTable";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";
import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { GUIDES, GUIDES_UPDATED, getGuide } from "@/data/guides";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return pageMeta({ title: guide.title, description: guide.description, path: `/insights/${guide.slug}`, type: "article" });
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  return (
    <Container className="py-16">
      <JsonLd data={{ "@graph": [
        { "@type": "Article", headline: guide.title, description: guide.description, url: `${SITE_URL}/insights/${guide.slug}`, image: `${SITE_URL}/opengraph-image`, datePublished: "2026-12-07", dateModified: CONTENT_UPDATED, author: { "@type": "Organization", name: company.name, url: SITE_URL }, publisher: { "@type": "Organization", name: company.name, logo: `${SITE_URL}/logo.png` } },
        breadcrumbs(SITE_URL, [["Insights", "/insights"], [guide.title, `/insights/${guide.slug}`]]),
      ] }} />
      <article className="max-w-3xl">
        <p className="m-0 text-[15px]"><Link href="/insights">Insights</Link></p>
        <h1 className="mt-2">{guide.title}</h1>
        <p className="mt-4 text-muted text-[1.2rem]">{guide.intro}</p>
        <p className="mt-2 text-muted text-[15px]">Last updated: {GUIDES_UPDATED}</p>
        {guide.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="text-[1.6rem]">{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-4">{p}</p>)}
            {s.bullets && <ul className="m-0 mt-4 list-disc space-y-2 pl-5">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            {s.table && (
              <div className="mt-4"><DataTable label={s.heading} {...s.table} /></div>
            )}
          </section>
        ))}
        {guide.sources && (
          <section className="mt-12">
            <h2 className="text-[1.25rem]">Sources</h2>
            <ul className="m-0 mt-3 list-disc space-y-1 pl-5 text-[1rem]">{guide.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </section>
        )}
        <section className="mt-12 rounded-tile bg-leaf p-8">
          <h2 className="text-[1.5rem]">Next step</h2>
          <ul className="m-0 mt-3 list-none space-y-1 p-0">{guide.related.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}</ul>
          <div className="mt-6"><Button href="/contact">Get a quote</Button></div>
        </section>
        <p className="mt-6 text-muted text-[15px]">General information for buyers, not legal or customs advice.</p>
      </article>
    </Container>
  );
}
