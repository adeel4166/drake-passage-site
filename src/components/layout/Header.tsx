import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductsMenu } from "./ProductsMenu";
import { MobileNav } from "./MobileNav";
import { NAV_LINKS } from "./nav";
import { company } from "@/data/company";

export function Header({ categories }: { categories: Category[] }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-header/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 no-underline text-navy" aria-label={`${company.legalName} home`}>
          <Image src="/logo.png" alt="" width={45} height={48} preload />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-semibold whitespace-nowrap">
              <span className="text-navy">Drake</span> <span className="text-teal">Passage</span>
            </span>
            <span className="mt-1 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-muted whitespace-nowrap">Private Limited</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          <ProductsMenu categories={categories} />
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center whitespace-nowrap px-2 font-semibold text-ink no-underline hover:text-teal">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 xl:flex">
            <Button href="/contact" className="whitespace-nowrap">Get a quote</Button>
          </div>
          <div className="flex items-center gap-2 xl:hidden">
            <Button href="/contact" size="compact" className="max-[429px]:hidden">Get a quote</Button>
            <MobileNav categories={categories} />
          </div>
        </div>
      </Container>
    </header>
  );
}
