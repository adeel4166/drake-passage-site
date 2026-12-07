import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { getCategories, getProductsByCategory, groupBySubCategory } from "@/lib/catalog";

export const metadata: Metadata = pageMeta({
  title: "Export products: salt, rice, spices, fruit",
  description: "All our export products from Pakistan: Himalayan salt and lamps, Basmati and IRRI-6 rice, potatoes, onions, turmeric, red chilli, mangoes and Kinnow.",
  path: "/products",
});

export default function ProductsPage() {
  const categories = getCategories();
  const counts = Object.fromEntries(categories.map((c) => [c.slug, getProductsByCategory(c.slug).length]));
  return (
    <Container className="py-16">
      <h1>Products</h1>
      <p className="mt-4 text-muted">Open a category to see every product in it, then open a product for its origin, processing, specifications and packing. Ask us for a quote on anything you do not see.</p>
      <div className="mt-10"><CategoryGrid categories={categories} counts={counts} /></div>
      {categories.map((c) => (
        <section key={c.slug} className="mt-16 border-t border-line pt-10">
          <h2><Link href={`/products/${c.slug}`} className="text-ink no-underline hover:text-teal">All {c.name.toLowerCase()}</Link></h2>
          {groupBySubCategory(c).map((g) => (
            <div key={g.subCategory ?? "all"} className="mt-6">
              {g.subCategory && <h3 className="text-[1.25rem]">{g.subCategory}</h3>}
              <ul className="mt-2 grid list-none gap-2 p-0 m-0 sm:grid-cols-2 lg:grid-cols-3">
                {g.products.map((p) => (
                  <li key={p.slug}><Link href={`/products/${c.slug}/${p.slug}`}>{p.name}</Link> <span className="text-muted text-[15px]">· {p.tagline}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </Container>
  );
}
