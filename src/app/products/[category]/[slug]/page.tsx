import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SpecTable } from "@/components/ui/SpecTable";
import { getCategory, getProduct, getProducts, getProductsByCategory } from "@/lib/catalog";
import { breadcrumbs, pageMeta, productTitle, joinOr } from "@/lib/seo";
import { whatsAppUrl } from "@/lib/whatsapp";
import { company } from "@/data/company";
import { LAB_NOTES } from "@/data/productDetails";
import { PRODUCT_SEO } from "@/data/seoText";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_URL } from "@/lib/site";
import { HS_NOTE, LOAD_FALLBACK, TRADE_FACTS, seasonFor } from "@/data/trade";

type Params = { category: string; slug: string };

export function generateStaticParams(): Params[] {
  return getProducts().map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category: c, slug } = await params;
  const category = getCategory(c);
  const product = getProduct(c, slug);
  if (!category || !product) return {};
  return pageMeta({ title: productTitle(product), description: PRODUCT_SEO[product.slug]?.description ?? product.summary, path: `/products/${category.slug}/${product.slug}`, image: product.images[0] });
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { category: c, slug } = await params;
  const category = getCategory(c);
  const product = getProduct(c, slug);
  if (!category || !product) notFound();

  const trade = TRADE_FACTS[product.slug];
  const season = seasonFor(product.slug);
  const path = `/products/${category.slug}/${product.slug}`;
  const others = getProductsByCategory(category.slug).filter((p) => p.slug !== product.slug).slice(0, 6);

  return (
    <Container className="py-12">
      {/* No Product schema: Google reports an error for it without a price, review or rating. */}
      <JsonLd data={breadcrumbs(SITE_URL, [["Products", "/products"], [category.name, `/products/${category.slug}`], [product.name, path]])} />
      <p className="m-0 text-[15px]">
        <Link href="/products">Products</Link> / <Link href={`/products/${category.slug}`}>{category.name}</Link>
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-tile bg-navy">
            <Image src={product.images[0]} alt={`${product.name}: ${product.tagline}`} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <h1>{product.name}</h1>
          <p className="mt-3 text-muted text-[1.2rem]">{product.tagline}</p>
          <p className="mt-4">{product.summary}</p>
          {product.origin && (
            <>
              <h2 className="mt-8 text-[1.6rem]">Origin</h2>
              <p className="mt-3">{product.origin}</p>
            </>
          )}
          {product.process && (
            <>
              <h2 className="mt-8 text-[1.6rem]">How it is prepared</h2>
              <p className="mt-3">{product.process}</p>
            </>
          )}
          {product.specs.length > 0 && (
            <>
              <h2 className="mt-8 text-[1.6rem]">Specifications</h2>
              <div className="mt-3"><SpecTable caption={`${product.name} specifications`} specs={product.specs} /></div>
              {LAB_NOTES[product.slug] && (
                <div className="mt-5 rounded-tile border border-line p-5">
                  <h3 className="m-0 text-[1.15rem]">Laboratory figures</h3>
                  <p className="mt-2">{LAB_NOTES[product.slug]}</p>
                  <p className="m-0 mt-3"><Link href={`/contact?category=${category.slug}&product=${product.slug}&inquiry=certificate&name=${encodeURIComponent("Lab-tested specification")}`} className="font-semibold">Request a lab-tested specification</Link></p>
                </div>
              )}
            </>
          )}
          {product.packagingOptions.length > 0 && (
            <>
              <h2 className="mt-8 text-[1.6rem]">Packing</h2>
              <ul className="mt-3 list-disc pl-5">{product.packagingOptions.map((o) => <li key={o}>{o}</li>)}</ul>
            </>
          )}
          {trade && (
            <>
              <h2 className="mt-8 text-[1.6rem]">Trade details</h2>
              <div className="mt-3">
                <SpecTable
                  caption={`${product.name} trade details`}
                  specs={[
                    { label: "HS code", value: trade.hsCode },
                    { label: "Container load", value: trade.load ?? LOAD_FALLBACK },
                    ...(season ? [{ label: "Availability", value: season.summary }] : []),
                  ]}
                />
              </div>
              <p className="mt-2 text-muted text-[15px]">{HS_NOTE} <Link href="/season-calendar">See the season calendar</Link>.</p>
            </>
          )}
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 border-t border-line pt-6">
            <div><dt className="font-semibold">Trade terms</dt><dd className="m-0 text-muted">{joinOr(product.supportedTradeTerms)}</dd></div>
            {product.moq && <div><dt className="font-semibold">Minimum order</dt><dd className="m-0 text-muted">{product.moq}</dd></div>}
            <div><dt className="font-semibold">Samples</dt><dd className="m-0 text-muted">By {company.sampleCouriers.join(" or ")}</dd></div>
            <div><dt className="font-semibold">Documents</dt><dd className="m-0 text-muted">Available on request</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/contact?category=${category.slug}&product=${product.slug}`}>Get a quote</Button>
            <Button href={whatsAppUrl(`Quote request: ${product.name}`)} external variant="whatsapp">Chat on WhatsApp</Button>
          </div>
        </div>
      </div>
      {others.length > 0 && (
        <section className="mt-14 border-t border-line pt-8">
          <h2 className="text-[1.6rem]">More {category.name.toLowerCase()}</h2>
          <ul className="m-0 mt-4 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => <li key={p.slug}><Link href={`/products/${category.slug}/${p.slug}`}>{p.name}</Link></li>)}
          </ul>
        </section>
      )}
    </Container>
  );
}
