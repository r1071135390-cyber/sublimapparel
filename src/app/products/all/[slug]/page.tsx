import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles, ArrowRight, Truck, Ruler, Compass, Building2, Tag as TagIcon, Star, Quote } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { tagArchiveLink } from "@/lib/tag-utils";
import { RequestQuoteLink } from "@/components/request-quote-link";
import { RequestSampleButton } from "@/components/request-sample-button";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
  type ProductCategory,
  type Sport,
  type Scenario,
} from "@/lib/products-data";
import {
  SOLUTIONS,
  INDUSTRIES,
  getSolutionsForProduct,
  getIndustriesForProduct,
} from "@/lib/taxonomy";
import { buildProductDetailGraph } from "@/lib/breadcrumb";
import {
  filterReviewsForProduct,
  hasAggregateableReviews,
  computeAggregateRating,
  toSchemaReview,
} from "@/lib/reviews";
import { ProductGallery } from "@/components/product-gallery";
import { KeywordCloud } from "@/components/keyword-cloud";
import { getProductImages } from "@/lib/product-images";
import { buildSeoContent, isJersey } from "@/lib/product-content";
import { buildProductTitle } from "@/lib/seo-utils";
import { solutionLink, industryLink } from "@/lib/tag-utils";
import { PageGeoAnswerBlock } from "@/components/geo-answer-block";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const seo = buildSeoContent(product);
  // 2026-12-03 (R146): the old title was `${product.name} — Custom All-Over
  // Print | MOQ ${moq}` — but every product name ALREADY starts with "Custom
  // All-Over Print ", so the suffix duplicated the keyword and pushed 121
  // pages past 100 characters. buildProductTitle() strips the duplication,
  // keeps the money keyword, and fits the 60-character SERP budget.
  const title = buildProductTitle(product.name);
  return {
    title: { absolute: title },
    description: seo.metaDescription,
    keywords: [
      product.name,
      product.category.toLowerCase(),
      "all-over print",
      "custom apparel",
      "sublimation",
      "all-over digital print on cotton",
      "DDP apparel factory",
      "Yiwu apparel factory",
      ...product.sports.map((s) => `${s.toLowerCase()} jersey`),
    ],
    alternates: { canonical: `./` },
    openGraph: {
      title,
      description: seo.metaDescription,
      url: `/products/all/${product.slug}/`,
      type: "website",
      images: ["/product-hero-products.webp"],
    },
  };
}

const PLACEHOLDER_GRADIENTS = [
  "from-orange-500 to-red-500",
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-green-500 to-emerald-500",
  "from-yellow-500 to-orange-500",
  "from-pink-500 to-rose-500",
  "from-indigo-500 to-blue-500",
  "from-teal-500 to-green-500",
];

function getGradient(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  return PLACEHOLDER_GRADIENTS[Math.abs(hash) % PLACEHOLDER_GRADIENTS.length];
}

function getCategoryEmoji(category: ProductCategory) {
  const map: Partial<Record<ProductCategory, string>> = {
    "Hoodie": "🧥",
    "T-Shirt": "👕",
    "Pants": "👖",
    "Sweatshirt": "👕",
    "Tank Top & Camis": "🎽",
    "Sportswear": "🏃",
    "Shirt": "👔",
    "Home": "🏠",
    "Skirt": "👗",
    "Polo Shirt": "👔",
    "Cap": "🧢",
    "Jacket": "🧥",
  };
  return map[category] ?? "👕";
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const gradient = getGradient(product.id);
  const emoji = getCategoryEmoji(product.category);
  const seo = buildSeoContent(product);

  const productSolutions = getSolutionsForProduct(product);
  const productIndustries = getIndustriesForProduct(product);

  // 2026-09-11 push (Round 7): enrich Product schema. The previous version
  // had name + image + brand + category + offers only. To help Google
  // match real buyer queries and earn product rich results, we add:
  //  - sku / mpn from product.number (the 4-digit catalog number, also
  //    printed on the inner care label)
  //  - material from the first fabric (covers 95% of products where
  //    material is uniform across variants)
  //  - additionalProperty for fabric GSM and process so Google can match
  //    "210gsm polyester sublimation t-shirt" style long-tail queries
  //  - multiple images from the product gallery (Google rewards
  //    multi-image Product schemas with higher visual SERP coverage)
  //  - brand as a @id reference to the Organization in the root @graph
  //    so Google joins this product to the publisher entity
  //  - seller reference via @id for the same reason
  //  - priceSpecification with priceCurrency and a "from" price range
  //    stub (we don't list retail pricing, so we mark the offer as
  //    MadeToOrder with a "Contact for pricing" PriceSpecification)
  //
  // 2026-09-11 (R30): also embed `review` and `aggregateRating`
  // INSIDE this Product node (Google's preferred shape for Product
  // rich-results — see
  // https://developers.google.com/search/docs/appearance/structured-data/product#review-properties).
  // We embed in-place rather than emitting a sibling Service node
  // (R28/R29 pattern on /cases/*) because Google only treats
  // embedded Product.review + Product.aggregateRating as eligible
  // for the product star-rating rich result. Same gating contract:
  // verifiedReviews empty today → both fields are stripped at
  // spread-time so the existing schema is byte-equivalent to R25
  // until a real review is added to verifiedReviews with
  // `relatedProductSlug: "${product.slug}"`.
  //
  // 2026-09-12 (R35-B): consolidate the previous 3 independent
  // <script> tags (BreadcrumbList + flat Product + FAQPage) into a
  // single @graph block via buildProductDetailGraph. The product +
  // review + aggregateRating + offer payload built below is fed
  // straight into the helper; the helper wraps it with WebPage,
  // Service, BreadcrumbList, and FAQPage siblings, all joined via
  // @id so Google parses the entire entity surface in one pass.
  const productImages = getProductImages(product.number);
  const productImageUrls = productImages.length
    ? productImages.map((p) => `https://sublimapparel.com${p}`)
    : ["https://sublimapparel.com/product-hero-products.webp"];
  const mainFabric = product.fabrics[0];
  const fabricProps: { "@type": string; name: string; value: string }[] = [];
  if (mainFabric?.gsm && mainFabric.gsm !== "—") {
    fabricProps.push({ "@type": "PropertyValue", name: "Fabric weight", value: mainFabric.gsm });
  }
  if (mainFabric?.material) {
    fabricProps.push({ "@type": "PropertyValue", name: "Material", value: mainFabric.material });
  }
  if (mainFabric?.process) {
    fabricProps.push({ "@type": "PropertyValue", name: "Print process", value: mainFabric.process });
  }
  fabricProps.push({ "@type": "PropertyValue", name: "MOQ", value: `${product.moq} pieces per design` });

  const productReviews = filterReviewsForProduct(product.slug);
  const productAggregate = hasAggregateableReviews(productReviews)
    ? computeAggregateRating(productReviews)
    : null;

  // The 6 FAQ items live in seo.faq (per-product, generated by
  // buildSeoContent). Map the {question, answer} shape to the
  // {q, a} FaqItem shape the shared helper expects.
  const productFaqSchema = seo.faq.map((q) => ({ q: q.question, a: q.answer }));

  const productGraph = buildProductDetailGraph({
    slug: product.slug,
    name: product.name,
    description: seo.metaDescription,
    image: productImageUrls,
    sku: product.number,
    mpn: product.number,
    category: product.category,
    material: mainFabric?.material ?? "Polyester / Cotton blend",
    additionalProperty: fabricProps,
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products/" },
      { name: "All Products", path: "/products/all/" },
      { name: product.name, path: `/products/all/${product.slug}/` },
    ],
    faq: productFaqSchema,
    ...(productReviews.length > 0
      ? { review: productReviews.map(toSchemaReview) }
      : {}),
    ...(productAggregate
      ? {
          aggregateRating: {
            ratingValue: productAggregate.ratingValue,
            reviewCount: productAggregate.reviewCount,
            bestRating: productAggregate.bestRating,
            worstRating: productAggregate.worstRating,
          },
        }
      : {}),
  });

  return (
    <>
      <JsonLd data={productGraph} />

      {/* 2026-09-18 (R74 hotfix): every catch-all product detail
          page (/products/all/{slug}/) now surfaces a fact-dense
          Direct Answer block. R73 only wired up the static category
          hubs, so dynamic product pages had no `data-speakable="true"`
          target — AI engines skipped them. The block is generated
          from the live product record (MOQ, fabric GSM + process,
          category, sports) via tldr-content.ts#buildDynamicProductTldr
          so the answer is per-product and never template-y. */}
      <PageGeoAnswerBlock path={`/products/all/${product.slug}/`} />

      {/* HERO BAND */}
      <section className="relative overflow-hidden border-b-2 border-black bg-[#0A0A0A] text-white">
        <div className="absolute inset-0 opacity-30">
          <div
            className={`h-full w-full bg-gradient-to-br ${gradient}`}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
          <Link
            href="/products/all/"
            className="mb-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-white/70 hover:text-white md:text-xs"
          >
            <ArrowLeft className="h-3 w-3" />
            All products
          </Link>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-widest md:text-xs">
            <span className="rounded-sm bg-[#ff4d00] px-2 py-1 text-black">{product.category}</span>
            {isJersey(product) && (
              <Link
                href="/products/jerseys/"
                className="rounded-sm bg-[#00C2FF] px-2 py-1 text-white transition-all hover:bg-white hover:text-[#0a0a0a]"
                title="Browse all custom sport jerseys"
              >
                Jersey
              </Link>
            )}
            <span className="rounded-sm bg-white/15 px-2 py-1 text-white backdrop-blur-sm">
              MOQ {product.moq} pcs
            </span>
            {product.sports.slice(0, 2).map((s) => (
              <span key={s} className="rounded-sm bg-white/15 px-2 py-1 text-white backdrop-blur-sm">
                {s}
              </span>
            ))}
          </div>
          <h1 className="mb-3 max-w-4xl text-3xl font-black uppercase leading-[0.95] tracking-tight md:mb-4 md:text-5xl lg:text-6xl">
            {product.name}
          </h1>

          {/* Meta info — all 5 dimensions (category, sports, solutions, industries, scenarios) */}
          <div className="mb-5 flex flex-col gap-2 md:mb-6 md:gap-2.5">
            {/* Row 1: Category + Sports */}
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 md:text-[11px]">
                Category
              </span>
              <Link
                href={tagArchiveLink("category", product.category)}
                className="inline-flex items-center gap-1 rounded-sm border-2 border-[#ff4d00] bg-[#ff4d00] px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-black transition-colors hover:bg-[#e64500] md:text-[11px]"
              >
                <TagIcon className="h-3 w-3" />
                {product.category}
              </Link>
              <span className="mx-1 text-white/30">·</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 md:text-[11px]">
                {product.sports.length > 0 ? "Sports" : "Sports (general)"}
              </span>
              {product.sports.length === 0 ? (
                <span className="inline-flex items-center rounded-sm border-2 border-white/20 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white/80 md:text-[11px]">
                  No specific sport
                </span>
              ) : (
                product.sports.map((s) => (
                  <Link
                    key={s}
                    href={tagArchiveLink("sport", s)}
                    className="inline-flex items-center rounded-sm border-2 border-white/20 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white transition-colors hover:border-[#ff4d00] hover:bg-[#ff4d00] md:text-[11px]"
                  >
                    {s}
                  </Link>
                ))
              )}
            </div>

            {/* Row 2: Solution(s) */}
            {productSolutions.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 md:text-[11px]">
                  {productSolutions.length === 1 ? "Solution" : "Solutions"}
                </span>
                {productSolutions.map((s) => (
                  <Link
                    key={s.slug}
                    href={solutionLink(s.slug)}
                    className="inline-flex items-center rounded-sm border-2 border-[#00c2ff] bg-[#00c2ff]/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-[#7adbff] transition-colors hover:bg-[#00c2ff] hover:text-black md:text-[11px]"
                  >
                    <Compass className="mr-1 h-3 w-3" />
                    {s.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Row 3: Industry/Industries */}
            {productIndustries.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 md:text-[11px]">
                  {productIndustries.length === 1 ? "Industry" : "Industries"}
                </span>
                {productIndustries.map((i) => (
                  <Link
                    key={i.slug}
                    href={industryLink(i.slug)}
                    className="inline-flex items-center rounded-sm border-2 border-[#00c2ff]/40 bg-[#00c2ff]/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#7adbff] transition-colors hover:border-[#00c2ff] hover:bg-[#00c2ff] hover:text-black md:text-[11px]"
                  >
                    <Building2 className="mr-1 h-3 w-3" />
                    {i.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Row 4: Scenarios */}
            {product.scenarios.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 md:text-[11px]">
                  Scenarios ({product.scenarios.length})
                </span>
                {product.scenarios.map((s) => (
                  <Link
                    key={s}
                    href={tagArchiveLink("scenario", s)}
                    className="inline-flex items-center rounded-sm border-2 border-white/20 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white/90 transition-colors hover:border-[#00c2ff] hover:bg-[#00c2ff] hover:text-black md:text-[11px]"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
            {product.description}
          </p>
        </div>
      </section>

      {/* IMAGE + SPEC */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
            <ProductGallery
              images={getProductImages(product.number)}
              productName={product.name}
            />

            {/* Specs */}
            <div>
              <div className="mb-6 border-b-2 border-black pb-3 md:mb-8 md:pb-4">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
                  Specs at a glance
                </p>
                <h2 className="text-2xl font-black uppercase leading-tight text-black md:text-3xl">
                  {product.fabrics.length} fabric options
                </h2>
              </div>

              <div className="space-y-1.5">
                {product.fabrics.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 border border-black/10 bg-[#f5f5f5] px-3 py-1.5"
                  >
                    <div className="flex flex-1 items-center gap-2 min-w-0">
                      <span className="text-[10px] font-black uppercase text-black md:text-xs">
                        {f.material}
                      </span>
                      <span className="hidden text-[9px] uppercase tracking-wide text-[#6b6b6b] sm:inline md:text-[10px]">
                        · {f.process}
                      </span>
                    </div>
                    <span className="flex-shrink-0 bg-white px-1.5 py-0.5 text-[10px] font-black tracking-wide text-black md:text-xs">
                      {f.gsm}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row md:mt-8">
                <RequestQuoteLink
                  label={`Product / ${product.name} / Get a quote`}
                  prefill={{
                    productName: product.name,
                    productNumber: product.number,
                    productCategory: product.category,
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#ff4d00] px-4 py-3 text-sm font-black uppercase tracking-wide text-black transition-colors hover:bg-[#e64500] md:text-base"
                >
                  Get a quote
                  <ArrowRight className="h-4 w-4" />
                </RequestQuoteLink>
                <RequestSampleButton className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border-2 border-black bg-white px-4 py-3 text-sm font-black uppercase tracking-wide text-black transition-colors hover:border-[#ff4d00] hover:text-[#cc3d00] md:text-base">
                  Request a sample
                </RequestSampleButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THIS GARMENT — SEO content (paragraphs + highlights) */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
          <div className="mb-8 border-b-2 border-black pb-4 md:mb-12 md:pb-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-sm">
              About this garment
            </p>
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-black md:text-4xl">
              {seo.tagline}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            <div className="md:col-span-2 space-y-5 text-[13px] leading-relaxed text-[#1a1a1a] md:text-[15px] md:leading-relaxed">
              <p>{seo.overview}</p>
              <p>{seo.printMethod}</p>
              <p>{seo.useCases}</p>
              <p>{seo.careAndSpecs}</p>
            </div>

            <aside className="md:pl-6 md:border-l-2 md:border-black/10">
              <h3 className="mb-4 text-[10px] font-black uppercase tracking-widest text-black md:text-xs">
                Highlights
              </h3>
              <ul className="space-y-3">
                {seo.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-[12px] leading-snug text-[#1a1a1a] md:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#cc3d00]" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ — SEO structured content */}
      <section className="border-y-2 border-black bg-[#f5f5f5]">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-6 md:mb-10">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
              Frequently asked
            </p>
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-black md:text-3xl">
              Questions about this blank
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {seo.faq.map((q) => (
              <details
                key={q.question}
                className="group border-2 border-black bg-white p-4 md:p-5"
              >
                <summary className="cursor-pointer list-none text-[13px] font-black uppercase leading-snug text-black md:text-sm">
                  <span className="flex items-start justify-between gap-3">
                    <span>{q.question}</span>
                    <span className="text-[#cc3d00] transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-[12px] leading-relaxed text-[#3a3a3a] md:text-[13px]">
                  {q.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* TAGS BY DIMENSION */}
      <section className="border-y-2 border-black bg-[#1A1A1A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
            Cross-reference this product
          </p>
          <h2 className="mb-6 text-2xl font-black uppercase leading-tight tracking-tight md:mb-8 md:text-3xl">
            Where this fits
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
            <div>
              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/80 md:text-xs">
                Sports ({product.sports.length})
              </h3>
              {product.sports.length === 0 ? (
                <p className="text-sm text-white/50">— no specific sport —</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {product.sports.map((s) => (
                    <Link
                      key={s}
                      href={tagArchiveLink("sport", s)}
                      className="rounded-sm border-2 border-white/20 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white transition-colors hover:border-[#ff4d00] hover:bg-[#ff4d00] md:text-xs"
                    >
                      {s}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/80 md:text-xs">
                Scenarios ({product.scenarios.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {product.scenarios.map((s) => (
                  <Link
                    key={s}
                    href={tagArchiveLink("scenario", s)}
                    className="rounded-sm border-2 border-white/20 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white transition-colors hover:border-[#00c2ff] hover:bg-[#00c2ff] md:text-xs"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/80 md:text-xs">
                {productSolutions.length === 1 ? "Solution" : `Solutions (${productSolutions.length})`}
              </h3>
              {productSolutions.length === 0 ? (
                <p className="text-sm text-white/50">— none —</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {productSolutions.map((s) => (
                    <Link
                      key={s.slug}
                      href={solutionLink(s.slug)}
                      className="inline-flex items-center gap-1 rounded-sm border-2 border-[#00c2ff] bg-[#00c2ff]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#7adbff] transition-colors hover:bg-[#00c2ff] hover:text-black md:text-xs"
                    >
                      <Compass className="h-3 w-3" />
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/80 md:text-xs">
                {productIndustries.length === 1 ? "Industry" : `Industries (${productIndustries.length})`}
              </h3>
              {productIndustries.length === 0 ? (
                <p className="text-sm text-white/50">— none —</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {productIndustries.map((i) => (
                    <Link
                      key={i.slug}
                      href={industryLink(i.slug)}
                      className="inline-flex items-center gap-1 rounded-sm border-2 border-[#00c2ff]/40 bg-[#00c2ff]/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#7adbff] transition-colors hover:border-[#00c2ff] hover:bg-[#00c2ff] hover:text-black md:text-xs"
                    >
                      <Building2 className="h-3 w-3" />
                      {i.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-white/80 md:text-xs">
                Garment type
              </h3>
              <Link
                href={tagArchiveLink("category", product.category)}
                className="inline-flex rounded-sm border-2 border-[#ff4d00] bg-[#ff4d00] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-black transition-colors hover:bg-[#e64500] md:text-xs"
              >
                {product.category}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE MAKE IT */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
          <div className="mb-8 border-b-2 border-black pb-4 md:mb-12 md:pb-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-sm">
              Production, in-house
            </p>
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-black md:text-4xl">
              How we make {product.category.toLowerCase()}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {product.fabrics
              .filter((f) => f.process.toLowerCase().includes("sublimation"))
              .slice(0, 4)
              .map((f, i) => (
                <div key={i} className="border-2 border-black bg-[#f5f5f5] p-4 md:p-6">
                  <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ff4d00] text-sm font-black text-black md:h-10 md:w-10 md:text-base">
                    {i + 1}
                  </div>
                  <h3 className="mb-2 text-sm font-black uppercase text-black md:text-base">
                    {f.process}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-[#3a3a3a] md:text-xs">
                    CMYK ink infused into {f.material.toLowerCase()} fibers at 200°C. Permanent,
                    breathable, no cracking or peeling.{" "}
                    {f.gsm !== "—" && `Standard ${f.gsm}.`}
                  </p>
                </div>
              ))}
            {product.fabrics
              .filter((f) => f.process.toLowerCase().includes("all-over digital print on cotton"))
              .slice(0, 4)
              .map((f, i) => (
                <div key={`cot-${i}`} className="border-2 border-black bg-[#f5f5f5] p-4 md:p-6">
                  <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#00c2ff] text-sm font-black text-black md:h-10 md:w-10 md:text-base">
                    {i + 1}
                  </div>
                  <h3 className="mb-2 text-sm font-black uppercase text-black md:text-base">
                    {f.process}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-[#3a3a3a] md:text-xs">
                    Cut & sew workflow — pre-cut fabric printed in panels, then assembled. Full
                    edge-to-edge coverage on {f.material.toLowerCase()}.
                    {f.gsm !== "—" && ` Standard ${f.gsm}.`}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <section className="border-t-2 border-black bg-[#f5f5f5]">
          <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
            <div className="mb-6 flex items-end justify-between border-b-2 border-black pb-4 md:mb-10 md:pb-6">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
                  Cross-sell
                </p>
                <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-black md:text-3xl">
                  Related products
                </h2>
              </div>
              <Link
                href="/products/all/"
                className="hidden text-[10px] font-bold uppercase tracking-wide text-[#cc3d00] hover:underline md:inline md:text-xs"
              >
                See all →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {related.map((p) => {
                const imgs = getProductImages(p.number);
                const mainImg = imgs[0];
                return (
                <Link
                  key={p.id}
                  href={`/products/all/${p.slug}/`}
                  className="group flex flex-col border-2 border-black bg-white transition-all hover:border-[#ff4d00] hover:shadow-[4px_4px_0_0_#ff4d00] md:hover:shadow-[6px_6px_0_0_#ff4d00]"
                >
                  <div className="relative aspect-square w-full overflow-hidden border-b-2 border-black bg-[#f5f5f5]">
                    {mainImg ? (
                      <Image
                        src={mainImg}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${getGradient(p.id)} text-5xl md:text-7xl`}>
                        <span className="opacity-80">{getCategoryEmoji(p.category)}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3 md:p-4">
                    <h3 className="text-[11px] font-black uppercase leading-tight text-black md:text-sm">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[9px] uppercase tracking-wide text-[#6b6b6b] md:text-[10px]">
                      {p.category} · MOQ {p.moq}
                    </p>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Buyer feedback — per-product review surface.
          2026-09-11 (R30): mirrors the /about/, /cases/[slug]/, and
          /cases/[slug]/[caseId]/ review blocks, but scoped to this
          product (filtered by relatedProductSlug === product.slug).
          Renders only when at least one review is attached to this
          product — when empty (today's state), the entire section is
          omitted to keep the page focused on the product content. The
          /about/ page already shows the global "Reviews coming soon"
          placeholder; repeating it on every one of the 120 product
          detail pages would be visual noise. The embedded schema
          fields (Product.review + Product.aggregateRating) and the UI
          section light up simultaneously the day a real review with
          relatedProductSlug === product.slug is added to
          verifiedReviews. */}
      {productReviews.length > 0 && (
        <section className="border-b-2 border-black bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 inline-block bg-[#00c2ff] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                  Buyer feedback
                </div>
                <h2 className="text-3xl font-black leading-tight text-black md:text-5xl">
                  What buyers say
                  <br />
                  <span className="text-[#cc3d00]">about this {product.name.toLowerCase()}.</span>
                </h2>
              </div>
              {productAggregate ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[#cc3d00]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={
                          "h-5 w-5 " +
                          (i <= Math.round(productAggregate.ratingValue)
                            ? "fill-[#cc3d00]"
                            : "opacity-30")
                        }
                      />
                    ))}
                  </div>
                  <div className="text-sm font-black uppercase tracking-widest text-black">
                    {productAggregate.ratingValue.toFixed(1)} / 5
                    <span className="ml-1 text-black/60">
                      · {productAggregate.reviewCount} review
                      {productAggregate.reviewCount === 1 ? "" : "s"}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {productReviews.map((r) => (
                <article
                  key={r.id}
                  className="flex flex-col border-2 border-black bg-[#faf9f6] p-6"
                >
                  <div className="mb-3 flex items-center gap-1 text-[#cc3d00]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={
                          "h-4 w-4 " +
                          (typeof r.ratingValue === "number" &&
                          i <= Math.round(r.ratingValue)
                            ? "fill-[#cc3d00]"
                            : "opacity-30")
                        }
                      />
                    ))}
                    {typeof r.ratingValue === "number" ? (
                      <span className="ml-1 text-xs font-black uppercase tracking-widest text-black/70">
                        {r.ratingValue.toFixed(1)} / 5
                      </span>
                    ) : null}
                  </div>
                  <Quote className="mb-2 h-5 w-5 text-[#00c2ff]" />
                  <p className="flex-1 text-base leading-relaxed text-black">
                    {r.reviewBody}
                  </p>
                  <div className="mt-4 border-t-2 border-black/10 pt-3 text-xs font-black uppercase tracking-widest text-black/70">
                    {r.author}
                    {r.authorRole ? ` · ${r.authorRole}` : ""}
                    <span className="ml-2 text-black/40">
                      {r.datePublished}
                    </span>
                    {r.url ? (
                      <a
                        href={r.url}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="ml-2 text-[#00c2ff] underline"
                      >
                        Source ↗
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED SEARCHES — SEO */}
      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
              Continue browsing
            </p>
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-black md:text-3xl">
              More custom apparel by keyword
            </h2>
            <p className="mt-3 max-w-3xl text-sm text-black/70 md:text-base">
              {`This is one of ${products.length}+ custom-printed garments we make at our Yiwu factory. Pick a sport you coach, a use case you serve, or a garment type to keep browsing — all shipped DDP to your door.`}
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <KeywordCloud dimension="category" title="By apparel type" />
            <KeywordCloud dimension="sport" title="By sport" />
            <KeywordCloud dimension="scenario" title="By use case" />
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="border-t-2 border-black bg-[#0A0A0A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3 md:gap-8">
            <div className="md:col-span-2">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
                Ready to order?
              </p>
              <h2 className="text-2xl font-black uppercase leading-tight tracking-tight md:text-4xl">
                Send artwork.<br />
                Get a quote in 1 business day.
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/get-a-quote/"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#ff4d00] px-4 py-3 text-sm font-black uppercase tracking-wide text-black hover:bg-[#e64500] md:text-base"
              >
                Get a quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-white bg-transparent px-4 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-white hover:text-black md:text-base"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
