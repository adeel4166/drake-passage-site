import type { Metadata } from "next";
import { PRODUCT_SEO } from "@/data/seoText";
import type { Category, Product } from "@/lib/types";

// Full metadata for a page. Next.js replaces the whole openGraph object per page, so everything is set here.
export function pageMeta({ title, description, path, image, type = "website" }: { title: string; description: string; path: string; image?: string; type?: "website" | "article" }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: "Drake Passage", locale: "en_GB", title, description, url: path, images: [image ? { url: image, alt: title } : { url: "/opengraph-image", width: 1200, height: 630, alt: "Drake Passage" }] },
    twitter: { card: "summary_large_image" },
  };
}

// Breadcrumb trail for search results; the last item is the current page.
export function breadcrumbs(siteUrl: string, items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
  };
}

export function categoryTitle(category: Category): string {
  return `${category.seoName ?? category.name} exporter in Pakistan`;
}

export function productTitle(product: Product): string {
  return `${PRODUCT_SEO[product.slug]?.name ?? product.name} exporter in Pakistan`;
}

// "FOB, CIF, CNF or Ex-Works"
export function joinOr(items: readonly string[]): string {
  return new Intl.ListFormat("en-GB", { type: "disjunction" }).format(items);
}

export function lowerFirst(s: string): string {
  return s.length ? s[0].toLowerCase() + s.slice(1) : s;
}
