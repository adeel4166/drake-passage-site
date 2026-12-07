import { describe, it, expect } from "vitest";
import { BUYER_NOTES, TRADE_FACTS, seasonFor } from "@/data/trade";
import { getCategories, getProducts } from "@/lib/catalog";

describe("trade data", () => {
  it("covers every product and category in the catalog", () => {
    for (const p of getProducts()) {
      expect(TRADE_FACTS[p.slug]?.hsCode, p.slug).toBeTruthy();
      expect(seasonFor(p.slug)?.category, p.slug).toBe(p.category);
    }
    for (const c of getCategories()) expect(BUYER_NOTES[c.slug]?.length, c.slug).toBeGreaterThan(0);
  });
});
