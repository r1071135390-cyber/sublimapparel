import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * 2026-12-03 (R146): cross-links between the conversion pages.
 *
 * Context: the R146 SEO crawl showed every money page (pricing, samples,
 * production, quality control, quote, shop) had only 1–2 outbound links
 * to its siblings, and /shop/ had ZERO inbound links from anywhere in
 * the site. That left the highest commercial-intent URLs effectively
 * orphaned for crawl budget.
 *
 * This component renders the same "next step" band on each money page so
 * every one of them links out to the other five. `current` is the href
 * of the page rendering the band — it is filtered out so a page never
 * links to itself.
 */
const MONEY_PAGES = [
  {
    href: "/pricing/",
    label: "Pricing & MOQ",
    desc: "Per-piece price ranges by quantity and exactly what a DDP quote includes.",
  },
  {
    href: "/samples/",
    label: "Order a sample",
    desc: "Three tiers — free stock swatches, paid pre-production samples, comparison packs.",
  },
  {
    href: "/production/",
    label: "Production timeline",
    desc: "Real lead times from artwork approval to delivery, and how to work backward.",
  },
  {
    href: "/quality-control/",
    label: "Quality control",
    desc: "4-stage AQL 2.5 inspection before anything leaves the factory.",
  },
  {
    href: "/get-a-quote/",
    label: "Get a quote",
    desc: "Send your spec and get a landed, duty-paid price within one business day.",
  },
  {
    href: "/shop/",
    label: "Shop stock apparel",
    desc: "Buy stock sublimated tees and fabric swatch packs online — ships in 3–7 days.",
  },
];

export function MoneyPathLinks({ current }: { current: string }) {
  const links = MONEY_PAGES.filter((p) => p.href !== current);
  if (links.length === 0) return null;

  return (
    <section className="border-t-4 border-black bg-[#f5f5f5] py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d00]">
          Next steps
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Where buyers go from here
        </h2>
        <p className="mt-3 max-w-2xl text-[#6b6b6b]">
          Every step below is handled by the same Yiwu production team — no
          hand-off to an agent, no markup between them.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="group flex h-full flex-col gap-2 border-2 border-black bg-white p-5 transition-colors hover:bg-[#ff4d00]"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-lg font-extrabold tracking-tight text-black">
                    {p.label}
                  </span>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-[#ff4d00] transition-transform group-hover:translate-x-1 group-hover:text-black"
                    strokeWidth={2.5}
                  />
                </span>
                <span className="text-sm leading-relaxed text-[#3a3a3a]">
                  {p.desc}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
