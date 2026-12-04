// 2026-12-04 (R147): per-fabric characteristics + best-for lists for the
// 24 fabrics that live in fabric-extra.ts. Those fabrics ship a
// "Key characteristics" list and a "Best for" grid on their detail page,
// but the fields were never populated, so both blocks rendered empty.

import type { FabricEnrichment } from "./fabric-enrichment";

export const fabricEnrichmentA: Record<string, FabricEnrichment> = {
  "cotton-jersey": {
    characteristics: [
      "Single knit construction in 26-32S yarn",
      "Stock weight 160-200 gsm; custom 140-240 gsm available",
      "Sanforized to 3% or less residual shrinkage",
      "Soft, breathable hand that keeps softening with washing",
      "DTG pigment sinks into the fiber, so prints bond inside the yarn",
    ],
    bestForList: [
      "Crew-neck, V-neck and long-sleeve tees",
      "Tank tops and muscle tees",
      "Underlayer and layering garments",
      "Event and promotional tees",
      "Brand merch cotton tees",
    ],
  },
  "cotton-fleece": {
    characteristics: [
      "Three-end fleece, more stable and less pill-prone than two-end",
      "Brushed back pile with a smooth, tight-knit face",
      "300-400 gsm, roughly twice the yarn of a 160 gsm tee",
      "Prints sit cleanly on the smooth face, not the brushed side",
      "May pill slightly on high-friction areas over time",
    ],
    bestForList: [
      "Pullover and zip-up hoodies",
      "Crewneck sweatshirts",
      "Joggers and sweat shorts",
      "Oversized and cropped hoodies",
      "Sports team warm-up layers",
    ],
  },
  "cotton-poplin": {
    characteristics: [
      "Plain weave with a fine 60x60 yarn count",
      "110-130 gsm, light and breathable yet opaque without lining",
      "Crisp hand that holds pleats and pressed structure",
      "Prints sit on the surface with sharp, defined edges",
      "Pure cotton wrinkles easily; poly blends add wrinkle recovery",
    ],
    bestForList: [
      "Dress shirts and button-downs",
      "Blouses and lightweight tunics",
      "Hospitality and corporate uniform shirts",
      "School uniform shirts",
      "Lightweight dresses and skirts",
    ],
  },
  "cotton-twill": {
    characteristics: [
      "3/1 twill weave with a pronounced diagonal wale",
      "200-280 gsm, structured enough for pants and jackets",
      "Sanforized to 3% or less residual shrinkage",
      "Diagonal grain gives a tooth that holds embroidery without puckering",
      "More yarn per inch than plain weave, so better abrasion resistance",
    ],
    bestForList: [
      "Chinos, work pants and cargo pants",
      "Chef pants and server aprons",
      "Chore coats and shirt-jacs",
      "Hospitality and workwear uniforms",
      "Reflective-transfer safety wear",
    ],
  },
  "cotton-canvas": {
    characteristics: [
      "Plain weave with thick, low-twist yarns",
      "300-450 gsm, the heaviest standard cotton weave",
      "Holds shape better than any other cotton fabric",
      "Textured surface reduces fine print detail",
      "Unwashed canvas shrinks 8-10% on first wash",
    ],
    bestForList: [
      "Tote bags, duffels and backpack panels",
      "Chore coats and work jackets",
      "Structured pants and utility vests",
      "Work and chef aprons",
      "Heritage workwear programs",
    ],
  },
  "cotton-oxford": {
    characteristics: [
      "Basket weave, two warp yarns crossed with two weft",
      "Visible grain that softens with each wash",
      "More abrasion resistant than poplin at the same weight",
      "Hides small stains and wear marks better than smooth weaves",
      "Textured surface limits fine DTG and DTF detail",
    ],
    bestForList: [
      "Button-down shirts",
      "School uniform shirts",
      "Hospitality and staff shirts",
      "Casual work shirts and overshirts",
      "Unstructured blazers",
    ],
  },
  "pima-cotton": {
    characteristics: [
      "Extra-long staple fiber, 1.4-2.0 inches long",
      "60-80S yarn count in 160-200 gsm",
      "Fewer exposed fiber ends give a smoother, softer hand",
      "Resists pilling better than regular upland cotton",
      "Takes dye evenly, so color stays consistent across runs",
    ],
    bestForList: [
      "Premium retail tees",
      "Polo shirts and dress shirts",
      "Luxury loungewear and sleepwear",
      "Baby clothing",
      "Premium corporate gift apparel",
    ],
  },
  "organic-cotton-gots": {
    characteristics: [
      "GOTS certified from farm through finished fabric",
      "160-200 gsm, same hand and print performance as conventional cotton",
      "Grown without synthetic pesticides, herbicides or fertilizers",
      "Water consumption typically 30-50% lower than conventional cotton",
      "GOTS-approved inks and films keep the chain of custody intact",
    ],
    bestForList: [
      "Sustainable branded tees",
      "Baby and children's wear",
      "Underwear and sleepwear",
      "Fair-trade and eco-brand collections",
      "Corporate sustainability gifting",
    ],
  },
  "linen": {
    characteristics: [
      "Hollow flax fibers absorb up to 20% of their weight in moisture",
      "About 30% stronger than cotton and softer with every wash",
      "Wrinkles easily; pre-washed stock shrinks 3% or less",
      "Natural slubs give an uneven, textured print surface",
      "Plain weave with natural flax fiber",
    ],
    bestForList: [
      "Summer shirts and blouses",
      "Dresses and jumpsuits",
      "Wide-leg and relaxed pants",
      "Unstructured blazers and lightweight suiting",
      "Resort wear collections",
    ],
  },
  "linen-cotton-blend": {
    characteristics: [
      "55/45 linen-cotton plain weave in 150-200 gsm",
      "Keeps about 80% of pure linen's breathability",
      "Wrinkles noticeably less than pure linen",
      "More stable in cut-and-sew, so panels shift less during sewing",
      "Typically 30-40% cheaper than pure linen",
    ],
    bestForList: [
      "Casual summer shirts and overshirts",
      "Summer pants and jumpsuits",
      "Resort and warm-climate uniforms",
      "Lightweight dresses",
      "Unstructured blazers",
    ],
  },
  "silk-charmeuse": {
    characteristics: [
      "Satin weave with a glossy face and a soft matte back",
      "19-28 momme, equal to 90-120 gsm",
      "Fluid, heavy drape that stays cool and smooth to the touch",
      "Accepts dye and print with excellent color depth and clarity",
      "Delicate: dry clean recommended, press only with a cloth barrier",
    ],
    bestForList: [
      "Evening and occasion dresses",
      "Blouses and camisoles",
      "Printed silk scarves",
      "Lingerie and sleepwear",
      "Pocket squares and luxury linings",
    ],
  },
  "silk-chiffon": {
    characteristics: [
      "Sheer 50-80 gsm, about 12-18 momme",
      "Highly twisted yarn in a plain weave, giving a soft, slightly rough hand",
      "Dye-based screen print reads through both sides at equal intensity",
      "Slips and frays in cutting; needs French seams and rolled hems",
      "Hand wash only, never wring",
    ],
    bestForList: [
      "Sheer printed silk scarves",
      "Flowing dresses and decorative overlays",
      "Layered blouses",
      "Bridal veils and sashes",
      "Stage and evening costumes",
    ],
  },
  "wool-flannel": {
    characteristics: [
      "Twill weave brushed into a soft, fuzzy surface pile",
      "300-450 gsm; midweight is the classic jacket and trouser weight",
      "Brushed pile reduces fine print detail",
      "Worsted combed yarn gives a refined surface, carded wool is fuzzier",
      "Dry clean recommended; steam rather than press",
    ],
    bestForList: [
      "Suit jackets and blazers",
      "Tailored dress pants",
      "Overshirts and unstructured coats",
      "Heritage work jackets",
      "Fall and winter tailored collections",
    ],
  },
  "merino-wool": {
    characteristics: [
      "Fine single jersey knit in 18-19.5 micron fibers",
      "Absorbs up to 30% of its weight in moisture without feeling wet",
      "Naturally odor resistant and temperature regulating",
      "Lanolin can block ink adhesion, so merino is pre-washed before printing",
      "Lay flat to dry, never tumble dry",
    ],
    bestForList: [
      "Base layer tops and bottoms",
      "Performance and travel apparel",
      "Lightweight sweaters",
      "Merino polo shirts",
      "Outdoor and hiking layers",
    ],
  },
  "wool-felt": {
    characteristics: [
      "Non-woven construction: fibers pressed and fulled, no weave or grain",
      "300-500 gsm, dense and rigid enough to hold a set shape",
      "Cuts in any direction without fraying",
      "Cannot take a standard machine needle without visible holes",
      "Shaped over blocks with steam and pressure",
    ],
    bestForList: [
      "Fedoras, bowlers and structured caps",
      "Berets and top hats",
      "Costume and theatrical millinery",
      "Structured bags and clutches",
      "Applique patches and pennants",
    ],
  },
  "modal": {
    characteristics: [
      "Regenerated beechwood cellulose fiber, finer than cotton",
      "120-180 gsm single jersey knit",
      "Absorbs about 50% more moisture than cotton",
      "Silky, cool hand with excellent fluid drape",
      "Holds dye more permanently and resists shrinkage better than cotton",
    ],
    bestForList: [
      "Underwear, briefs and bras",
      "Loungewear and sleepwear",
      "Premium soft-hand tees",
      "Lightweight summer dresses",
      "Second-skin basics",
    ],
  },
  "tencel-lyocell": {
    characteristics: [
      "Closed-loop solvent process recovers and reuses 99%+ of the solvent",
      "Stronger than cotton and modal, both wet and dry",
      "Absorbs about 50% more moisture than cotton",
      "Smooth surface with a subtle sheen and silk-like drape",
      "Can fibrillate into surface pills under aggressive washing",
    ],
    bestForList: [
      "Premium tees with a silk-like drape",
      "Dresses and blouses",
      "Sleepwear and underwear",
      "Sustainable fashion lines",
      "Lightweight button-down shirts",
    ],
  },
  "bamboo": {
    characteristics: [
      "Bamboo viscose in a single jersey knit, 140-200 gsm",
      "Absorbs 3-4 times more moisture than cotton",
      "Bamboo kun gives lasting natural antibacterial and odor resistance",
      "Naturally UV protective, UPF 50+ equivalent in most weaves",
      "Can fibrillate under aggressive washing, so use gentle cycles",
    ],
    bestForList: [
      "Underwear and base layers",
      "Performance and activewear tees",
      "Soft-hand premium tees",
      "Baby clothing",
      "Sustainable basics lines",
    ],
  },
  "denim": {
    characteristics: [
      "3/1 twill with indigo warp yarns and a white weft",
      "280-450 gsm; 340-400 gsm is the classic jeans weight",
      "Indigo is a vat dye that sits on the fiber surface and fades with wear",
      "Heavier and stiffer than chambray, so it holds more structure",
      "Indigo bleeds on the first few washes",
    ],
    bestForList: [
      "Jeans in every fit, skinny through wide-leg",
      "Trucker and chore denim jackets",
      "Denim shirts and shackets",
      "Denim skirts and dresses",
      "Heritage Americana collections",
    ],
  },
  "corduroy": {
    characteristics: [
      "Cut pile with vertical ribs, from 1.5 to 21 wales per inch",
      "280-380 gsm; 8-12 wale is the standard pants weight",
      "Matte surface over a soft, fuzzy pile face",
      "Wales make fine direct printing impractical",
      "Restore the pile by brushing after washing",
    ],
    bestForList: [
      "Five-pocket and pleated pants",
      "Hunting, chore and trucker jackets",
      "Overshirts and shirt-jacs",
      "Caps, bucket hats and flat caps",
      "Heritage autumn collections",
    ],
  },
  "chambray": {
    characteristics: [
      "Plain weave with colored warp yarn and a white weft",
      "100-150 gsm, the lightweight version of a denim look",
      "Softer and more drapey than 3/1 twill denim",
      "100-130 gsm for summer, 150-180 gsm for light jackets",
      "Stretch versions add 2-3% spandex for fitted cuts",
    ],
    bestForList: [
      "Chambray button-down shirts",
      "Summer dresses and blouses",
      "Light overshirts and unstructured jackets",
      "Hospitality work shirts",
      "Children's wear",
    ],
  },
  "velvet": {
    characteristics: [
      "Woven cut pile in 180-280 gsm",
      "Polyester version is dye-sublimation printable, silk-viscose is not",
      "Dense pile lies flat for a deep, directional sheen",
      "Pile interferes with screen ink laydown and DTG fine detail",
      "Steam or press on the reverse, never iron the pile face",
    ],
    bestForList: [
      "Sublimated scarves and kimonos",
      "Evening dresses",
      "Blazers and formal jackets",
      "Stage and dance costumes",
      "Hair accessories and sashes",
    ],
  },
  "suede": {
    characteristics: [
      "Napped surface from brushed microfiber or buffed split leather",
      "200-400 gsm, soft and drapey",
      "Polyester microfiber is dye-sublimation printable, leather is not",
      "Faux suede is machine washable, genuine suede is not",
      "Brush the nap to restore the surface",
    ],
    bestForList: [
      "Bomber jackets and shirt-jacs",
      "Suede-style pants and vests",
      "Faux suede bags and clutches",
      "Heritage outerwear programs",
      "Premium genuine suede accessories",
    ],
  },
  "pu-leather": {
    characteristics: [
      "Polyurethane coating on a polyester base, 200-400 gsm",
      "The coating blocks sublimation dye transfer",
      "DTF and UV printing work well on the coated surface",
      "Embroidery needs leather needles and backing on thinner grades",
      "Surface can peel over 3-5 years; never machine wash",
    ],
    bestForList: [
      "Vegan leather jackets and moto styles",
      "Coated pants and leggings",
      "Tote bags, backpacks and belts",
      "Trucker, newsboy and flat caps",
      "Vegan streetwear programs",
    ],
  },
};
