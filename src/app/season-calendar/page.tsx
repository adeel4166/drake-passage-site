import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MONTHS, SEASONS } from "@/data/trade";

export const metadata: Metadata = pageMeta({
  title: "Season calendar for Pakistani produce",
  description: "When to buy from Pakistan: harvest and supply months for Basmati and IRRI-6 rice, potatoes, onions, red chilli, turmeric, mangoes and Kinnow.",
  path: "/season-calendar",
});

export default function SeasonCalendarPage() {
  return (
    <Container className="py-16">
      <h1>Season calendar</h1>
      <p className="mt-4 text-muted text-[1.2rem]">When each product is harvested in Pakistan, so you can plan your order and book space in time.</p>
      <ul className="m-0 mt-6 flex list-none flex-wrap gap-6 p-0 text-[1rem]">
        <li className="flex items-center gap-2"><span aria-hidden="true" className="h-5 w-5 rounded-control bg-teal" />Harvest or fresh supply</li>
        <li className="flex items-center gap-2"><span aria-hidden="true" className="h-5 w-5 rounded-control border border-line bg-leaf" />Normally available</li>
      </ul>
      <div role="region" aria-label="Season calendar table" tabIndex={0} className="relative mt-6 overflow-x-auto rounded-tile border border-line bg-white">
        <table className="w-full min-w-[56rem] text-left text-[15px]">
          <thead><tr><th scope="col" className="px-4 py-3">Product</th>{MONTHS.map((m) => <th key={m} scope="col" className="px-1 py-3 text-center">{m}</th>)}</tr></thead>
          <tbody>
            {SEASONS.map((s) => (
              <tr key={s.name} className="border-t border-line">
                <th scope="row" className="whitespace-nowrap px-4 py-3 font-semibold"><Link href={`/products/${s.category}`}>{s.name}</Link></th>
                {MONTHS.map((m, i) => {
                  const harvest = s.harvest.includes(i + 1);
                  return (
                    <td key={m} className="px-1 py-3">
                      <span className={`block h-7 rounded-control ${harvest ? "bg-teal" : s.allYear ? "border border-line bg-leaf" : ""}`}>
                        <span className="sr-only">{harvest ? "Harvest or fresh supply" : s.allYear ? "Normally available" : "Off season"}</span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-14">Notes for each product</h2>
      <dl className="m-0 mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {SEASONS.map((s) => <div key={s.name}><dt className="font-semibold">{s.name}</dt><dd className="m-0 text-muted">{s.summary}.</dd></div>)}
      </dl>
      <p className="mt-10 text-muted">Months are typical. Weather, government export dates and market demand can move a season by some weeks, so ask us for the current position before you plan an order.</p>
      <div className="mt-6"><Button href="/contact">Ask about availability</Button></div>
    </Container>
  );
}
