import type { Metadata } from "next";
import {
  Music,
  Shirt,
  DollarSign,
  Users,
  Globe,
  MessageCircle,
  Layers,
  Calendar,
  Sparkles,
  Ruler,
  Package,
  Briefcase,
} from "lucide-react";
import { buildMetadata, type CustomerProfileData } from "@/lib/customer-profile-data";
import { CustomerProfilePage } from "@/components/customer-profile-template";
import { PageGeoAnswerBlock } from "@/components/geo-answer-block";

export const dynamic = "force-static";

const data: CustomerProfileData = {
  slug: "/industries/music-festival-tour-merchandise/",
  metaTitle: "Tour Merch Manufacturer — Band Tees, Hoodies & More",
  // 2026-09-11 push (Round 5): tightened from 167 → 149 chars to fit Google's
  // 160-char SERP cap.
  metaDescription:
    "Custom tour merch manufacturer for musicians, festivals and entertainment brands: band tees, hoodies and festival apparel with flexible MOQ.",
  keywords: [
    "festival merchandise supplier",
    "concert shirts",
    "tour merchandise",
    "band merchandise",
    "music festival merch",
    "concert t-shirts",
    "tour merch",
    "band t-shirts",
    "custom band apparel",
    "festival merchandise",
    "music merch",
    "tour shirts",
    "custom music apparel",
    "band merch",
    "concert merchandise",
    "festival shirts",
    "tour hoodies",
    "fan merchandise",
    "custom band merch",
    "music tour apparel",
    "festival apparel",
    "band merchandise manufacturer",
    "custom concert shirts",
    "festival staff shirts",
    "event merch",
  ],
  badge: "For Music, Festival & Tour Merchandise",
  hero: "/esports-hoodie-circuit.webp",
  h1: "Custom Tour Merchandise for Musicians, Festivals & Entertainment Brands",
  heroTitle: "Tour Merchandise That Fans Actually Want to Wear",
  heroBody:
    "Tour merchandise is more than a T-shirt. It is a memory, a brand impression, and a moment a fan keeps for years.\n\nWe manufacture custom tour merch and festival apparel for musicians, bands, festivals, and entertainment brands worldwide.",
  primaryCta: "Start Your Merch Project",
  secondaryCta: "See Merch Examples",
  stats: [
    { value: "100+", label: "Bands & Festivals" },
    { value: "10k+", label: "Shirts Produced" },
    { value: "20 days", label: "Lead Time" },
    { value: "DDP", label: "Global Shipping" },
  ],
  solutionsSection: {
    eyebrow: "Solutions",
    title: "Tour & Festival Merchandise We Produce",
    subtitle: "From indie artists to festival main stages, we make merch that fans want to...",
    sections: [
      {
        title: "Tour T-Shirts",
        icon: "Music",
        items: [
          { name: "Band Tour Shirts", details: [] },
          { name: "Album Merchandise", details: [] },
          { name: "Tour Date Shirts", details: [] },
          { name: "Tour Crew Apparel", details: [] },
        ],
      },
      {
        title: "Festival Apparel",
        icon: "Sparkles",
        items: [
          { name: "Festival T-Shirts", details: [] },
          { name: "Festival Hoodies", details: [] },
          { name: "Festival Souvenirs", details: [] },
          { name: "Event Merchandise", details: [] },
        ],
      },
      {
        title: "Tour Support Apparel",
        icon: "Briefcase",
        items: [
          { name: "Crew Shirts", details: [] },
          { name: "Tour Staff Apparel", details: [] },
          { name: "Tour Manager Gear", details: [] },
          { name: "Production Team Clothing", details: [] },
        ],
      },
    ],
  },
  whySection: {
    eyebrow: "Why Artists & Festivals Choose Us",
    title: "Four Reasons We Work for the Entertainment Industry",
    features: [
      {
        icon: "Layers",
        title: "Small to Mid-Run Production",
        body: "Independent artists and small festivals often need 50–500 pieces, not 10,000. Our minimums are friendly to small-batch merch, with unit pricing that scales up for larger drops.",
      },
      {
        icon: "DollarSign",
        title: "Pricing That Leaves Margin",
        body: "We are a direct factory in Yiwu, not a reseller. That means independent artists and labels can actually make money on merch instead of breaking even on T-shirts.",
      },
      {
        icon: "Calendar",
        title: "Tour & Festival Date Management",
        body: "Tour merch typically has fixed ship-to dates. We help plan production backwards from venue arrival dates so merch is on the merch table when the lights go down.",
      },
      {
        icon: "Package",
        title: "Apparel, Stickers & Accessories",
        body: "We produce T-shirts, hoodies, tank tops, hats, tote bags, and other apparel pieces. Custom packaging and labeling available for premium merch drops.",
      },
      {
        icon: "Globe",
        title: "International Shipping & Logistics",
        body: "We ship to US, UK, EU, and Australia with DDP options, so the merch can be delivered directly to warehouses, venues, or fulfillment centers.",
      },
      {
        icon: "MessageCircle",
        title: "Clear Communication for Busy Teams",
        body: "Tour managers, label operations, and festival producers have enough on their plate. We provide one English-speaking coordinator for all updates.",
      },
    ],
  },
  perfectFor: {
    eyebrow: "Perfect For",
    title: "Anyone Putting Merch on a Table",
    items: [
      "Independent musicians",
      "Bands on tour",
      "Music festivals",
      "Record labels",
      "Entertainment brands",
      "Tour managers",
    ],
  },
  faqTitle: "Tour & Festival Merch Questions, Answered",
  faqSubtitle: "Common questions from artists, managers and festival producers.",
  faqs: [
    {
      q: "What is the minimum order quantity?",
      a: "We support small runs. For T-shirts, we typically start at 30–50 pieces per design. This makes it realistic for independent artists and small labels to produce merch profitably.",
    },
    {
      q: "Can you produce merch for different tour dates?",
      a: "Yes. We can produce different designs for different legs of a tour, different cities, or different festivals — all coordinated under one production run.",
    },
    {
      q: "Do you handle shipping to multiple destinations?",
      a: "Yes. We can ship to a single warehouse, to multiple venues, or to fulfillment centers worldwide. DDP shipping available to the US, UK, EU and Australia.",
    },
    {
      q: "How fast can you turn around tour merch?",
      a: "Production typically takes 20–30 days depending on quantity and design complexity. Rush options are available for tight tour schedules.",
    },
  ],
  ctaTitle: "Have a Tour or Festival Coming Up?",
  ctaBody:
    "Send your design and tour dates. We will reply with a production plan, a clear quote, and options to fit your merch budget.",
  ctaButton: "Start Your Merch Project",
  ogImage: "/og/og-industry.webp",
  // 2026-09-13 (R59): per-industry HowTo (5-step buyer journey for
  // musicians, labels and festival producers: from tour dates +
  // merch design to DDP delivery at the venue merch table or
  // warehouse). Lifts the page to HowTo rich result eligibility
  // for "how to order band merch" / "how to make tour t-shirts"
  // PAA queries.
  howto: {
    name: "How we produce custom tour merch for musicians, bands and festivals",
    description:
      "Tour-date production: from the artist's first design to DDP delivery of finished merch at the venue merch table, warehouse, or fulfillment center.",
    totalTime: "P28D",
    steps: [
      {
        name: "Send tour dates + merch design",
        text: "Provide the tour / festival dates, quantity per SKU, and your album artwork or merch design (even a sketch works). We free-check the print file and reply within 1 business day with a per-SKU quote and ship-by date.",
      },
      {
        name: "Approve merch sample (recommended)",
        text: "Merch drops live or die on hand-feel and print quality. Pre-production sample costs $25–60 per piece, 5–7 day turnaround, refundable on bulk orders of 100+ pieces. Most labels and artists approve samples before going to bulk.",
      },
      {
        name: "Bulk production (20–30 days)",
        text: "Sublimation / DTG / screen print (your choice) starts once artwork is locked. We cut, sew and print every piece in-house at our Yiwu factory — T-shirts, hoodies, tank tops, hats, totes, all under one production run.",
      },
      {
        name: "Tour-ready packing",
        text: "AQL 2.5 inspection, then packed per your tour plan: by venue, by city, or by SKU. Optional: polybag with sizing sticker, custom neck labels, fold-in card inserts, or hanging pack for retail-style merch tables.",
      },
      {
        name: "DDP delivery to venue, warehouse or 3PL",
        text: "DDP shipping to 100+ countries (US, UK, EU, AU, CA). We can ship to a single tour warehouse, multiple venue addresses, or directly to a 3PL fulfillment center. Most merch drops arrive 7–14 days before the first show.",
      },
    ],
  },
};

export const metadata: Metadata = buildMetadata(data);

export default function Page() {
  return (
    <>
      <PageGeoAnswerBlock path="/industries/music-festival-tour-merchandise/" />
      <CustomerProfilePage data={data} />
    </>
  );
}

