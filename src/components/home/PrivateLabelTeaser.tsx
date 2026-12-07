import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function PrivateLabelTeaser() {
  return (
    <section className="py-20">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-tile bg-navy">
          <Image src="/images/products/light-pink-food-grade-salt.jpg" alt="Light pink Himalayan food-grade salt" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2>Your brand, packed in Pakistan</h2>
          <p className="mt-4 text-muted text-[1.2rem]">Send us your artwork and we pack salt, rice and spices in retail pouches, bags, jars or boxes with your label.</p>
          <div className="mt-8"><Button href="/private-label">See private label options</Button></div>
        </div>
      </Container>
    </section>
  );
}
