import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";
import { getCategories, getProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/products", "/private-label", "/certifications", "/services", "/about", "/insights", "/season-calendar", "/contact", "/terms", "/privacy"];
  const pages: { path: string; image?: string }[] = [
    ...staticPaths.map((path) => ({ path })),
    ...GUIDES.map((g) => ({ path: `/insights/${g.slug}` })),
    ...getCategories().map((c) => ({ path: `/products/${c.slug}`, image: c.heroImage })),
    ...getProducts().map((p) => ({ path: `/products/${p.category}/${p.slug}`, image: p.images[0] })),
  ];
  return pages.map(({ path, image }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: CONTENT_UPDATED,
    ...(image ? { images: [`${SITE_URL}${image}`] } : {}),
  }));
}
