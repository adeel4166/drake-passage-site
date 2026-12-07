import { describe, it, expect } from "vitest";
import { categoryTitle, productTitle } from "@/lib/seo";
import { CATEGORY_SEO, PRODUCT_SEO } from "@/data/seoText";
import { getCategories, getCategory, getProduct, getProducts } from "@/lib/catalog";

describe("seo titles", () => {
  it("builds keyword-focused titles for the primary lines", () => {
    expect(categoryTitle(getCategory("rice")!)).toBe("Basmati rice exporter in Pakistan");
    expect(categoryTitle(getCategory("salt")!)).toBe("Himalayan salt exporter in Pakistan");
    expect(categoryTitle(getCategory("spices")!)).toBe("Spice exporter in Pakistan");
    expect(productTitle(getProduct("rice", "irri-6")!)).toBe("IRRI-6 rice exporter in Pakistan");
  });

  it("has a search description of 160 characters or fewer for every category and product", () => {
    for (const c of getCategories()) expect(CATEGORY_SEO[c.slug]?.description.length, c.slug).toBeLessThanOrEqual(160);
    for (const p of getProducts()) expect(PRODUCT_SEO[p.slug]?.description.length, p.slug).toBeLessThanOrEqual(160);
  });
});
