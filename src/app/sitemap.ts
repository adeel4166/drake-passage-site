import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { SITE_URL } from "@/lib/site";
import { getCategories, getProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/products", "/private-label", "/certifications", "/services", "/about", "/insights", "/season-calendar", "/contact", "/terms", "/privacy"];
  const categories = getCategories().map((c) => `/products/${c.slug}`);
  const products = getProducts().map((p) => `/products/${p.category}/${p.slug}`);
  return [...staticPaths, ...GUIDES.map((g) => `/insights/${g.slug}`), ...categories, ...products].map((path) => ({ url: `${SITE_URL}${path}` }));
}
