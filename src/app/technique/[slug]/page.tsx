import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  DollarSign,
  Layers,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { techniques, getTechniqueBySlug, getRelatedTechniques } from "@/lib/techniques";
import { clampDescription } from "@/lib/seo-utils";
import { InquiryCTA } from "@/components/inquiry-cta";
import { JsonLd } from "@/components/json-ld";
import { buildHowToNode } from "@/lib/breadcrumb";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return techniques.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const t = getTechniqueBySlug(slug);
  if (!t) return {};
  return {
    // 2026-12-03 (R146): t.metaTitle already carries the
    // "| SublimApparel" suffix and is capped at 60 chars, so it must
    // bypass the root template (layout.tsx "%s | SublimApparel")
    // or the rendered title becomes "... | SublimApparel | SublimApparel".
    title: { absolute: t.metaTitle },
    description: clampDescription(t.metaDescription, 155),
    keywords: t.keywords,
    alternates: {
      canonical: `https://sublimapparel.com/technique/${t.slug}/`,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `https://sublimapparel.com/technique/${t.slug}/`,
      type: "article",
      images: [
        {
          url: `https://sublimapparel.com${t.heroImage}`,
          width: 1200,
          height: 1200,
          alt: t.heroAlt,
        },
      ],
    },
  };
}

export default async function TechniqueDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const t = getTechniqueBySlug(slug);
  if (!t) notFound();

  const related = getRelatedTechniques(t.related);

  // R147: comparison rows = this technique first, then the related ones.
  // Capped at 6 so the table stays readable on a phone.
  const comparison = [t, ...related].slice(0, 6);

  const techUrl = `https://sublimapparel.com/technique/${t.slug}/`;
  const webpageId = `${techUrl}#webpage`;
  const breadcrumbId = `${techUrl}#breadcrumb`;
  const articleId = `${techUrl}#article`;
  const faqId = `${techUrl}#faq`;
  // 2026-09-12 (R49): every technique page already exposes a visible
  // numbered step list under the "How {shortName} Works" section
  // (t.process: { step, title, description }[]). That makes the page
  // a perfect match for Google's HowTo rich result — surfacing the
  // step list directly in SERPs and feeding step bullets into AI
  // Overviews for "how does {technique} work" queries. Map t.process
  // straight into buildHowToNode's { name, text } shape and drop the
  // returned node into the existing single @graph. 20 techniques
  // share this template so one change unlocks HowTo on every
  // /technique/[slug]/ page in the same build.
  const howToId = `${techUrl}#howto`;
  const howToNode = buildHowToNode({
    howToId,
    webpageId,
    name: `How ${t.shortName.toLowerCase()} works on custom apparel`,
    description: `Step-by-step ${t.shortName.toLowerCase()} process we use at SublimApparel: ${t.process
      .slice(0, 3)
      .map((s) => s.title.toLowerCase())
      .join(", ")} and final finishing. ${t.process.length} steps total.`,
    steps: t.process.map((s) => ({
      name: `Step ${s.step}: ${s.title}`,
      text: s.description,
    })),
  });

  // 2026-09-12 (R46): merge 3 separate JsonLd calls into a single @graph.
  // Article + BreadcrumbList + FAQPage all cross-linked via @id, with
  // WebPage anchoring the brand entity graph and mainEntity → FAQPage.
  // 2026-09-12 (R49): add HowTo as a 5th sibling node so the visible
  // step list is parseable as a Google HowTo rich result. HowTo joins
  // the graph via its @id so Google can pick it up for how-to queries.
  // 2026-09-12 (R50): with the HowTo now first-class on every
  // technique page, mainEntity shifts from FAQPage → HowTo. The
  // page's primary purpose is to teach a decoration process; the FAQ
  // is supporting content. The FAQPage node stays in the graph as a
  // sibling for PAA eligibility, but the WebPage now declares
  // HowTo as the page's primary entity, which is the correct
  // semantic for "how does X printing work" queries.
  const techniqueGraph = {
    "@context": "https://schema.org",
    "@graph": [
      // 1 · WebPage — anchors the page to the brand entity graph
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: techUrl,
        name: `${t.name} — SublimApparel`,
        description: t.metaDescription,
        inLanguage: "en",
        isPartOf: { "@id": "https://sublimapparel.com/#website" },
        about: { "@id": "https://sublimapparel.com/#organization" },
        mainEntity: { "@id": howToId },
        speakable: {
          "@type": "SpeakableSpecification",
          xpath: ["/html/body//h1", "/html/body//section[1]//p"],
        },
      },
      // 2 · Article (the technique guide content node) — R50:
  // upgrade @type from "Article" to ["Article", "TechArticle"]
  // so Google classifies the page as technical content, not
  // just a generic blog/news article. TechArticle is Google's
  // recognized sub-type for technical how-to articles and
  // explicitly supports the same fields we already populate
  // (headline, description, inLanguage, author, publisher,
  // keywords). The multi-@type array is the canonical
  // pattern — Google reads both, and downstream consumers
  // (PAA, AI Overviews) prefer TechArticle for technical
  // queries. proficiencyLevel + dependencies are the two
  // TechArticle-specific fields that make the classification
  // unambiguous to the parser.
      {
        "@type": ["Article", "TechArticle"],
        "@id": articleId,
        headline: `${t.name} — SublimApparel`,
        description: t.metaDescription,
        image: `https://sublimapparel.com${t.heroImage}`,
        inLanguage: "en",
        isPartOf: { "@id": webpageId },
        author: { "@id": "https://sublimapparel.com/#organization" },
        publisher: { "@id": "https://sublimapparel.com/#organization" },
        keywords: t.keywords.join(", "),
        // 2026-09-12 (R50): TechArticle-specific signals.
        // proficiencyLevel tells Google the technical depth
        // the article assumes of the reader. "Beginner" is
        // correct for our technique pages because they read
        // like onboarding guides for B2B buyers who are
        // often first-time importers of this print method.
        // dependencies lists the upstream skill/material
        // required to execute the technique — pattern making,
        // artwork separation, fabric sourcing — so Google
        // can connect this page to related content in the
        // entity graph (e.g. /technique/ hub and /fabric/).
        proficiencyLevel: "Beginner",
        dependencies: [
          "Apparel pattern (cut & sew template)",
          "Artwork file (vector or 300+ DPI raster)",
          "Base fabric compatible with this decoration method",
        ],
        url: techUrl,
      },
      // 3 · BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://sublimapparel.com/" },
          { "@type": "ListItem", position: 2, name: "Technique", item: "https://sublimapparel.com/technique/" },
          { "@type": "ListItem", position: 3, name: t.name, item: techUrl },
        ],
      },
      // 4 · FAQPage
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: t.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      // 5 · HowTo (R49) — visible step list rendered as a Google
      // HowTo rich result candidate. Joins the entity graph via
      // isPartOf → #webpage + about → #organization from inside
      // buildHowToNode, so the step list is traceable back to the
      // page that hosts it.
      howToNode,
    ],
  };

  return (
    <>
      {/* 2026-09-12 (R46): single @graph — WebPage + Article + BreadcrumbList + FAQPage */}
      {/* 2026-09-12 (R49): + HowTo (visible step list as Google HowTo rich result) */}
      <JsonLd data={techniqueGraph} />

      <main className="bg-background text-foreground">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-card/40">
          <div className="mx-auto flex max-w-6xl items-center gap-2 px-6 py-3 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/technique/" className="hover:text-foreground">
              Technique
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{t.shortName}</span>
          </div>
        </div>

        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 md:py-16">
            <div className="flex flex-col justify-center">
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">
                <Sparkles className="h-3 w-3" />
                Decoration Technique
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                {t.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {t.tagline}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/technique/"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
                >
                  All Techniques
                </Link>
              </div>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src={t.heroImage}
                alt={t.heroAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Quick specs */}
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-3 lg:grid-cols-6">
            <SpecCell label="Best For" value={t.quickSpecs.bestFor} icon={<Sparkles className="h-4 w-4" />} />
            <SpecCell label="Fabric" value={t.quickSpecs.fabric} icon={<Layers className="h-4 w-4" />} />
            <SpecCell label="MOQ" value={t.quickSpecs.moq} icon={<CheckCircle2 className="h-4 w-4" />} />
            <SpecCell label="Durability" value={t.quickSpecs.durability} icon={<CheckCircle2 className="h-4 w-4" />} />
            <SpecCell label="Cost" value={t.quickSpecs.cost} icon={<DollarSign className="h-4 w-4" />} />
            <SpecCell label="Lead Time" value={t.quickSpecs.leadTime} icon={<Clock className="h-4 w-4" />} />
          </div>
        </section>

        {/* Intro */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              About {t.shortName}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              {t.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Pros */}
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Why Choose {t.shortName}
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {t.pros.map((p, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-border bg-background p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Best use cases */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Best Use Cases
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {t.bestUseCases.map((u, i) => (
                <span
                  key={i}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              How {t.shortName} Works
            </h2>
            <ol className="mt-10 space-y-6">
              {t.process.map((s) => (
                <li
                  key={s.step}
                  className="grid gap-4 rounded-lg border border-border bg-background p-6 md:grid-cols-[80px_1fr] md:gap-6"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-4">
              {t.faq.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-lg border border-border bg-card p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold">
                    {f.q}
                    <ChevronRight className="h-4 w-4 shrink-0 transition group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 2026-12-04 (R147): technique selection guide.
            Every /technique/[slug]/ page measured 549-692 visible words —
            below the ~700-word thin-content floor. This block is generated
            from t.quickSpecs + the related-technique list, so each page
            carries a genuinely different comparison table instead of
            duplicated boilerplate, and the technique names act as
            in-content internal links to the sibling technique pages. */}
        {comparison.length > 0 && (
          <section className="border-b border-border">
            <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                {t.shortName} vs. other decoration techniques
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
                {t.shortName} is a {t.quickSpecs.bestFor.toLowerCase()} option, usually
                run on {t.quickSpecs.fabric.toLowerCase()} at a minimum of{" "}
                {t.quickSpecs.moq.toLowerCase()}. The numbers below put it next to the
                techniques buyers most often weigh it against, so you can see where
                {t.shortName} wins on cost and lead time and where a different
                process is simply the better fit for the garment.
              </p>
              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-3 pr-4 font-semibold">
                        Technique
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Best for
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Works on
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        MOQ
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Lead time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row) => (
                      <tr key={row.slug} className="border-b border-border/60">
                        <th scope="row" className="py-4 pr-4 font-medium">
                          {row.slug === t.slug ? (
                            <span className="font-semibold text-primary">
                              {row.name} (this page)
                            </span>
                          ) : (
                            <Link
                              href={`/technique/${row.slug}/`}
                              className="underline decoration-border underline-offset-4 transition hover:decoration-primary"
                            >
                              {row.name}
                            </Link>
                          )}
                        </th>
                        <td className="px-4 py-4 text-muted-foreground">
                          {row.quickSpecs.bestFor}
                        </td>
                        <td className="px-4 py-4 text-muted-foreground">
                          {row.quickSpecs.fabric}
                        </td>
                        <td className="px-4 py-4 text-muted-foreground">
                          {row.quickSpecs.moq}
                        </td>
                        <td className="px-4 py-4 text-muted-foreground">
                          {row.quickSpecs.leadTime}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold">
                    When {t.shortName} is the right call
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t.quickSpecs.durability} durability makes it a sensible default for
                    {t.bestUseCases.slice(0, 2).join(" and ").toLowerCase()}. At{" "}
                    {t.quickSpecs.cost.toLowerCase()} it also stays inside the budget of a
                    first production run rather than pushing the unit price up before
                    the design has been proven on real customers.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    When to choose something else
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    If the artwork is mostly fine line work, photographic gradients or
                    very small text, a different process will reproduce it more
                    faithfully. If the order is a single piece or a very short run,
                    ask us about digital options priced for low volume. We confirm
                    the process against your artwork and fabric before sampling, so
                    the sample you approve is the process you get in bulk.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Related techniques */}
        {related.length > 0 && (
          <section className="border-b border-border bg-card/40">
            <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Related Techniques
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/technique/${r.slug}/`}
                    className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition hover:border-foreground/30"
                  >
                    <div className="relative aspect-[4/3] bg-card">
                      <Image
                        src={r.heroImage}
                        alt={r.heroAlt}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <h3 className="text-sm font-semibold">{r.name}</h3>
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {r.tagline}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-primary">
                        View details
                        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Inquiry CTA */}
        <InquiryCTA />
      </main>
    </>
  );
}

function SpecCell({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 bg-card/40 p-5">
      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="text-sm font-semibold leading-tight">{value}</div>
    </div>
  );
}
