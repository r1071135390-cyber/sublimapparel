import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shirt, Trophy, Briefcase } from "lucide-react";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ALL_TAGS, getAllTagSlugs, type TagDimension } from "@/lib/tag-archive";
import { JsonLd } from "@/components/json-ld";

export const dynamic = "force-static";

export const metadata: Metadata = buildPageMetadata({
  keywords: [
    "custom apparel tags",
    "sublimated t-shirts by category",
    "sports team apparel",
    "race shirts sublimation",
    "event merchandise",
    "corporate apparel",
    "hoodies sublimation",
    "polo shirts custom",
    "jerseys by sport",
    "esports apparel",
    "cycling jerseys",
    "running shirts",
    "golf polos custom",
    "music festival merch",
    "campaign apparel",
    "sublimation tag archive",
    "custom apparel tag archive",
    "B2B apparel tag archive",
    "apparel manufacturer tag",
    "fabric tag archive",
    "garment type tag archive",
    "all-over print tag",
    "sublimation technique tag",
    "industry tag archive",
    "apparel process tag",
    "use case tag archive",
    "buyer intent tag archive",
    "apparel SEO tag archive",
    "sublimation guide tag",
    "custom apparel articles",
    "MOQ articles tag",
    "production articles tag",
    "shipping articles tag",
    "pricing articles tag",
    "team apparel articles",
    "event apparel articles",
    "corporate apparel articles",
    "fabric articles tag",
    "private label articles",
  ],
  alternates: { canonical: "/tag/" },
  title: "Browse Custom Apparel by Tag | SublimApparel",
  description:
    "Browse our custom sublimation and all-over-print apparel by category, sport, and use case. T-shirts, hoodies, race jerseys, esports, team kits, and more."

});

const DIMENSIONS: {
  dim: TagDimension;
  label: string;
  plural: string;
  desc: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    dim: "category",
    label: "By Apparel Type",
    plural: "categories",
    desc: "Browse custom apparel by garment type — t-shirts, hoodies, polos, singlets, and more.",
    Icon: Shirt,
  },
  {
    dim: "sport",
    label: "By Sport",
    plural: "sports",
    desc: "Sport-specific sublimated uniforms and apparel for leagues, clubs, and event teams.",
    Icon: Trophy,
  },
  {
    dim: "scenario",
    label: "By Use Case",
    plural: "use cases",
    desc: "Apparel grouped by the use case — corporate events, festivals, race events, and more.",
    Icon: Briefcase,
  },
];

export default function TagIndexPage() {
  // 2026-09-11 (R15-P3): /tag/ is the canonical tag-archive index page that
  // hubs 80+ tag pages (13 categories × 42 sports × 25 use cases). It now
  // emits a CollectionPage + ItemList + BreadcrumbList @graph so Google can
  // (a) understand the page is a hub linking to a structured inventory of
  // 80+ related pages and (b) surface it in a sitelinks-style "browse all
  // tags" rich result.
  const totalTags =
    Object.keys(ALL_TAGS.category).length +
    Object.keys(ALL_TAGS.sport).length +
    Object.keys(ALL_TAGS.scenario).length;

  const tagItems: { "@type": "ListItem"; position: number; name: string; url: string }[] = [];
  let pos = 1;
  for (const dim of ["category", "sport", "scenario"] as const) {
    for (const [value, info] of Object.entries(ALL_TAGS[dim])) {
      const slug = value
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      tagItems.push({
        "@type": "ListItem",
        position: pos++,
        name: info.label,
        url: `https://sublimapparel.com/tag/${dim}/${slug}/`,
      });
      if (tagItems.length >= 50) break; // Google ignores ItemList > 50
    }
    if (tagItems.length >= 50) break;
  }

  // 2026-09-12 (R46): merge 2 separate JsonLd calls into a single @graph.
  // Adds BreadcrumbList + CollectionPage + WebPage + Service (catalog
  // browse service) with proper @id anchoring to the brand entity graph.
  const tagGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://sublimapparel.com/tag/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://sublimapparel.com/" },
          { "@type": "ListItem", position: 2, name: "Browse by Tag", item: "https://sublimapparel.com/tag/" },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": "https://sublimapparel.com/tag/#collection",
        url: "https://sublimapparel.com/tag/",
        name: "Browse Custom Apparel by Tag",
        description:
          "Browse our custom sublimation and all-over-print apparel by category, sport, and use case. T-shirts, hoodies, race jerseys, esports, team kits, and more.",
        inLanguage: "en",
        isPartOf: { "@id": "https://sublimapparel.com/#website" },
        about: { "@id": "https://sublimapparel.com/#organization" },
        provider: { "@id": "https://sublimapparel.com/#organization" },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: totalTags,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: tagItems,
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/tag/#webpage",
        url: "https://sublimapparel.com/tag/",
        name: "Browse Custom Apparel by Tag | SublimApparel",
        description:
          "Browse our custom sublimation and all-over-print apparel by category, sport, and use case.",
        inLanguage: "en",
        isPartOf: { "@id": "https://sublimapparel.com/#website" },
        about: { "@id": "https://sublimapparel.com/#organization" },
        mainEntity: { "@id": "https://sublimapparel.com/tag/#collection" },
        speakable: {
          "@type": "SpeakableSpecification",
          xpath: ["/html/body//h1", "/html/body//section[1]//p"],
        },
      },
      {
        "@type": "Service",
        "@id": "https://sublimapparel.com/tag/#service",
        name: "Browse Custom Apparel Catalog by Tag",
        description:
          "B2B custom apparel catalog browser. Browse by garment type, sport, or use case to find the right sublimation or all-over-print product for your project.",
        serviceType: "Custom apparel catalog browsing & discovery",
        url: "https://sublimapparel.com/tag/",
        provider: { "@id": "https://sublimapparel.com/#organization" },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "Germany" },
          { "@type": "Country", name: "France" },
          { "@type": "Country", name: "Spain" },
          { "@type": "Country", name: "Japan" },
        ],
      },
    ],
  };

  return (
    <main className="bg-background text-foreground">
      {/* 2026-09-12 (R46): single @graph — BreadcrumbList + CollectionPage + WebPage + Service */}
      <JsonLd data={tagGraph} />
      <section className="border-b border-border bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Browse the Catalog
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
            Custom apparel, organized your way
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            Pick a tag dimension to browse our catalog. Each tag page shows
            product photography, fabric options, MOQ, and a quote form.
          </p>
        </div>
      </section>

      <div className="space-y-16 py-16 md:py-20">
        {DIMENSIONS.map(({ dim, label, plural, desc, Icon }) => {
          const tags = getAllTagSlugs(dim);
          return (
            <section key={dim} className="mx-auto max-w-6xl px-6">
              <div className="flex items-start gap-4 border-b border-border pb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold md:text-3xl">{label}</h2>
                  <p className="mt-1 text-muted-foreground">{desc}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {tags.map(({ slug, value }) => {
                  const info = ALL_TAGS[dim][value];
                  const labelText = info?.label ?? value;
                  // 2026-12-03 (R146): every tile now carries a one-line
                  // summary. The R146 audit measured /tag/ at 218 words —
                  // the thinnest hub on the site despite it linking to 80+
                  // tag pages. A bare label-only anchor grid gives the
                  // crawler nothing to index; the per-tag summary tells it
                  // what each archive page is actually about.
                  const blurb = info?.description
                    ? info.description.split(". ")[0].replace(/\.$/, "") + "."
                    : null;
                  return (
                    <Link
                      key={`${dim}-${slug}`}
                      href={`/tag/${dim}/${slug}/`}
                      className="group flex flex-col rounded-md border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all hover:border-primary hover:text-primary"
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span>{labelText}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </span>
                      {blurb && (
                        <span className="mt-1.5 block text-xs font-normal leading-relaxed text-muted-foreground">
                          {blurb}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {tags.length} {plural}
              </p>
            </section>
          );
        })}
      </div>

      {/* 2026-12-03 (R146): outbound cross-link band. Before R146 /tag/
          linked out to nothing except the 80+ tag pages it indexes — every
          one of which sits in the same /tag/ hierarchy. Adding the four
          top-level hubs gives the crawler a route out of the tag cluster
          into the pages that actually convert, and gives a buyer who
          landed on a tag archive a clear next step. */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Keep exploring
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
            Browse by what you need next
          </h2>
          <p className="mt-3 max-w-3xl text-base text-muted-foreground">
            Tags are the fastest way to narrow the catalog by garment, sport,
            or use case. If you already know what you need, these four hubs
            get you there in one click.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/products/",
                eyebrow: "Catalog",
                title: "All 119 products",
                desc: "The full garment catalog across 14 categories, filterable by sport, scenario, and garment type.",
              },
              {
                href: "/fabric/",
                eyebrow: "Fabric",
                title: "64 fabric profiles",
                desc: "Every fabric we run — gsm, composition, stretch, print method, and the jobs it suits best.",
              },
              {
                href: "/cases/",
                eyebrow: "Case studies",
                title: "7 written case studies",
                desc: "Real briefs with the technical challenge, the decision we made, and the outcome numbers.",
              },
              {
                href: "/get-a-quote/",
                eyebrow: "Quote",
                title: "Get a landed price",
                desc: "Send your spec and get a duty-paid DDP price within one business day.",
              },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-md"
              >
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                  {c.eyebrow}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-primary">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {c.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
