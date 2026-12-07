import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OriginFigure } from "@/components/ui/OriginFigure";
import { ProductGroups } from "@/components/products/ProductGroups";
import { getCategories, getCategory, groupBySubCategory } from "@/lib/catalog";
import { getOriginPhotos } from "@/lib/origin";
import { breadcrumbs, categoryTitle, pageMeta } from "@/lib/seo";
import { CATEGORY_SEO } from "@/data/seoText";
import { JsonLd } from "@/components/ui/JsonLd";
import { whatsAppUrl } from "@/lib/whatsapp";
import { SITE_URL } from "@/lib/site";
import { getGuide } from "@/data/guides";
import { BUYER_NOTES, SEASONS } from "@/data/trade";

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return pageMeta({ title: categoryTitle(category), description: CATEGORY_SEO[category.slug]?.description ?? category.description, path: `/products/${category.slug}`, image: category.heroImage });
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const guide = getGuide(category.slug === "salt" ? "himalayan-salt-grain-sizes" : category.slug === "rice" ? "steam-vs-sella-rice" : "import-documents-from-pakistan")!;
  const groups = groupBySubCategory(category);
  const originPhotos = category.originPhotoIds ? getOriginPhotos(category.originPhotoIds) : [];
  return (
    <>
      <JsonLd data={breadcrumbs(SITE_URL, [["Products", "/products"], [category.name, `/products/${category.slug}`]])} />
      <div className="relative h-[40vh] min-h-[280px] bg-navy">
        <Image src={category.heroImage} alt={`${category.name}: ${category.tagline}`} fill preload sizes="100vw" className="object-cover opacity-80" />
      </div>
      <Container className="py-12">
        <p className="m-0 text-[15px]"><Link href="/products">Products</Link></p>
        <h1 className="mt-2">{CATEGORY_SEO[category.slug]?.heading ?? category.name}</h1>
        <p className="mt-3 text-muted text-[1.2rem]">{category.tagline}</p>
        <p className="mt-3 text-muted text-[15px] max-w-prose">{category.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`/contact?category=${category.slug}`}>Get a quote for {category.name.toLowerCase()}</Button>
          <Button href={whatsAppUrl(`Quote request: ${category.name}`)} external variant="whatsapp">Chat on WhatsApp</Button>
        </div>
        <ProductGroups groups={groups} categorySlug={category.slug} />
        <section className="mt-14 grid gap-8 rounded-tile border border-line bg-white p-8 md:grid-cols-2">
          <div>
            <h2 className="text-[1.6rem]">Before you order</h2>
            <ul className="m-0 mt-4 list-disc space-y-2 pl-5">{BUYER_NOTES[category.slug]?.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-[1.6rem]">When it is available</h2>
            <dl className="m-0 mt-4 space-y-4">
              {SEASONS.filter((s) => s.category === category.slug).map((s) => <div key={s.name}><dt className="font-semibold">{s.name}</dt><dd className="m-0 text-muted">{s.summary}.</dd></div>)}
            </dl>
            <p className="mb-0 mt-4"><Link href="/season-calendar">See the season calendar</Link></p>
            <p className="mb-0 mt-2"><Link href={`/insights/${guide.slug}`}>Guide: {guide.title}</Link></p>
          </div>
        </section>
        {originPhotos.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[1.6rem]">From the source</h2>
            <div className={`mt-4 grid gap-8 ${originPhotos.length > 1 ? "sm:grid-cols-2" : "max-w-2xl"}`}>
              {originPhotos.map((photo) => (
                <OriginFigure key={photo.id} photo={photo} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
