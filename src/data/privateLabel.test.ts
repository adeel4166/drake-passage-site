import { describe, it, expect } from "vitest";
import { PRIVATE_LABEL_PRODUCTS } from "@/data/privateLabel";
import { getProduct } from "@/lib/catalog";

describe("private label products", () => {
  it("all point at a catalog product with packing options", () => {
    for (const p of PRIVATE_LABEL_PRODUCTS) {
      expect(getProduct(p.category, p.slug)?.packagingOptions.length, p.slug).toBeGreaterThan(0);
    }
  });
});
