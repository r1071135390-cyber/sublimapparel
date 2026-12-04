// 2026-12-04 (R147): long-form guide blocks, sublimation suitability and
// per-process print ratings for the 40 fabrics defined in fabric-data.ts.
// The detail template at /fabric/[slug]/ already renders all three fields,
// but they were never populated for these entries, so the pages shipped
// without a FABRIC GUIDE section, without a "can I dye-sub this?" answer
// and without the print process compatibility table.
//
// Style follows fabric-extra.ts: buyer-facing, specific, no marketing
// filler. Every fact traces back to the matching fabric-data.ts entry.

import type { FabricEnrichment } from "./fabric-enrichment";

export const fabricEnrichmentB2: Record<string, FabricEnrichment> = {
  "terry": {
    sections: [
      {
        heading: "Looped pile construction and hand-feel",
        body: "Terry cloth is built from uncut loops knitted onto one or both faces of the ground fabric, and those loops are what create the plush hand and high absorbency. Our 65% polyester, 35% cotton terry runs 280-340 gsm, a mid-to-heavy weight that works for a sweatshirt body without the bulk of a fleece. The polyester adds strength and faster drying, while the cotton face softens with each wash. Cut-and-sew panels need a firm backing because the loops grip the blade.",
      },
      {
        heading: "Why terry resists dye sublimation",
        body: "Dye sublimation requires polyester to open under heat so that gas-phase disperse dye can bond into the polymer. Terry cloth is 65% polyester, but the uncut loops on the face mean the print surface is a field of standing yarn rather than a flat sheet, so contact with the transfer paper varies from loop to loop. Partial transfer leaves uneven colour between the loops and the ground knit. DTF, screen printing and embroidery are the dependable routes here.",
      },
      {
        heading: "Printing on terry cloth",
        body: "DTF is the workhorse decoration on terry because the film bridges the loops and carries a full-colour graphic without sinking between them. Screen printing suits chest hits, numbers and bold logos, although large flood fills over the pile read softer than on a flat knit. Embroidery handles premium logos on hoodies and towels, with a stabiliser backing so the loops do not disappear under dense fill. Keep artwork clear of seams, hoods and rib trims.",
      },
      {
        heading: "Weight selection and garment use",
        body: "At the low end of the 280-340 gsm range, terry suits sweatshirt bodies, hoodies and beach cover-ups where quick drying matters more than warmth; the upper end gives a heavier drape suited to premium hoodies and loungewear sets. Printed towels and bathrobes run on the same cloth, so decoration and construction can be planned together. Avoid fabric softener, which coats the loops and cuts absorbency, and never iron directly on a print.",
      },
    ],
    sublimationSuitability:
      "Not for dye sublimation. The looped pile gives inconsistent contact with the transfer paper and the 35% cotton content will not hold disperse dye, so colour comes out uneven. Use DTF for full-colour graphics, screen printing for bold chest prints, or embroidery for premium logos.",
    processCompatibility: [
      { process: "dtf", rating: 5, note: "Best for full-colour hoodie graphics; the film bridges the looped pile evenly." },
      { process: "dtg", rating: 3, note: "Workable on the cotton content, though the soft hand loses some crispness." },
      { process: "screen-print", rating: 4, note: "Strong for chest hits and bold logos; wide flood fills read soft." },
      { process: "embroidery", rating: 4, note: "Premium logo option; back the loops so they do not sink under fill." },
      { process: "sublimation", rating: 1, note: "Not applicable: the pile and cotton content will not hold disperse dye." },
    ],
  },
  "polyester-satin-chiffon": {
    sections: [
      {
        heading: "Satin weave and chiffon weave",
        body: "This entry covers two polyester constructions. Satin uses a long float weave, giving a glossy face, a matte reverse and an opaque, fluid drape. Chiffon uses a fine plain weave with high-twist yarn, so it is sheer, soft and drapey with a slightly grainy hand. Both run 80-120 gsm on a 145-150 cm width, which is the narrowest in our polyester range and suits narrow panels, linings and scarf lengths. Buyers often order both for one programme, because they behave very differently in the press.",
      },
      {
        heading: "Why sublimation is the default here",
        body: "Both constructions are 100% polyester, so disperse dye bonds into the fibre at press temperature and never sits on top of it. The surface is even and nearly textureless, which lets transfer film make continuous contact and hold photographic detail, gradients and saturated blacks. There is no ink layer to crack or peel, and the hand of the fabric is unchanged after printing, which matters for a lining worn against skin.",
      },
      {
        heading: "Handling sheer and slippery panels",
        body: "Chiffon at the light end of the range is semi-transparent, so anything printed on it reads as its own shadow and shows seam lines through the panel. Backing, lining or a second sheer layer gives a wearable result without changing the drape. Cut on straight grain with sharp shears and do not stretch the panel before marking, because the weave relaxes and the print lands off-register if the fabric moves during pressing.",
      },
      {
        heading: "Garment use and care limits",
        body: "The practical applications are fashion blouses and dresses, scarves and hair accessories, jacket and suit lining, and dancewear or performance costumes where a fluid, skin-friendly surface is wanted. Durability is the limitation: at 80-120 gsm the fabric is rated low for high-abrasion use and will abrade at seams and cuffs. Pilling is minimal on the filament yarn, but snagging on rough hardware is common. Hand wash cold, hang dry without wringing, and press on low with a cloth between the iron and the face.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the best option. Both satin and chiffon are 100% polyester, so disperse dye bonds into the fibre at heat and gives saturated colour with photographic detail and no hand change. Heat transfer film is the alternative where a single cut graphic is enough.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Production default; saturated colour and sharp detail on the smooth, even face." },
      { process: "heat-transfer", rating: 4, note: "Workable for cut graphics, though the film adds thickness to a fluid fabric." },
      { process: "dtf", rating: 4, note: "Good for opaque graphics and dark solids printed on the matte reverse of satin." },
      { process: "screen-print", rating: 3, note: "Fine for one or two flat spot colours; not suited to gradients." },
      { process: "embroidery", rating: 2, note: "Not recommended; the face is too slippery and light to hold stitches." },
    ],
  },
  "cotton-tshirt": {
    sections: [
      {
        heading: "Why cotton needs a different print route",
        body: "Cotton is a cellulose fibre and has no affinity for disperse dye, so standard dye sublimation cannot bond to it at any press temperature. Print colour has to be delivered another way, either as water-based pigment pushed into the fibre with DTG or as a printed film applied with DTF. Both routes sit closer to the surface than a poly sublimation, but they carry the full colour range, so nothing is lost visually once the hand is right.",
      },
      {
        heading: "DTG, DTF and screen print compared",
        body: "DTG gives the softest hand and the sharpest photographic detail, and it is our production default on light cotton. DTF lays a thin film with a white underbase, so it is faster and cheaper on dark colours and on runs where screens would cost more than the order is worth. Screen printing still wins for simple vector artwork in one to four colours, and embroidery remains the premium route for small logos. Send artwork at 300 dpi and we will confirm the process.",
      },
      {
        heading: "All-over printing on cotton",
        body: "Edge-to-edge graphics on cotton are possible, but they run through a cut-and-sew digital transfer rather than through a single garment press. The garment is printed as flat panels, then sewn, which gives a true full-body print with no side seams running through the artwork. It costs more than poly sublimation because of the extra cutting, sewing and alignment steps, and it works best on mid-weight jersey where panels stay stable through the press.",
      },
      {
        heading: "Weight and garment selection",
        body: "Stock weight runs 160-220 gsm on a knitted jersey, 150-180 cm wide. The lighter end suits fashion tees, summer tops and baby wear where fine jersey drapes close to the skin, and the heavier end holds its shape through repeated washing and stands up to heavier decoration. Organic cotton is available on request. Wash dark colours separately for the first cycles, wash cold on a gentle cycle, and press on a cotton setting rather than high heat.",
      },
    ],
    sublimationSuitability:
      "Not for standard dye sublimation. Cotton is cellulose and will not accept disperse dye, so colour must be applied as water-based pigment. Use DTG on light garments, DTF on dark ones for a white underbase, screen print for simple vector artwork, or embroidery for premium logos. All-over digital printing on cotton panels is also available.",
    processCompatibility: [
      { process: "dtg", rating: 5, note: "Softest hand and sharpest detail on light cotton; our standard production default." },
      { process: "dtf", rating: 5, note: "Fast on dark cotton and on runs where screens would cost too much." },
      { process: "screen-print", rating: 4, note: "Efficient for vector artwork in one to four colours, but no photography." },
      { process: "embroidery", rating: 4, note: "Premium route for small logos; soft jersey holds dense stitching cleanly without distortion." },
      { process: "sublimation", rating: 1, note: "Not applicable: cotton is a cellulose fibre and cannot accept disperse dye." },
    ],
  },
  "microfiber-polyester": {
    sections: [
      {
        heading: "Micro denier construction and hand-feel",
        body: "Microfiber is made from micro denier polyester yarn, finer than a human hair, knitted into a surface at 100-130 gsm on a 150 cm width. Because the fibres are so fine there are many more of them per square centimetre than in a standard polyester, which is why the fabric feels soft and cool rather than slick and synthetic. The yarn count is the whole point: coarser filament yarn on the same weight would feel stiff and would print less evenly.",
      },
      {
        heading: "Moisture wicking and drying speed",
        body: "The fine fibres pull sweat off the skin and spread it across the surface instead of letting it sit, then release it to the air, which is why this cloth dries three to four times faster than cotton. That performance depends on keeping the channels open. Fabric softener and some anti-odour treatments deposit on the fibres and slow wicking, so both are avoided in laundering. Skip them on finished garments too, or the wearer loses the quick-dry behaviour they paid for.",
      },
      {
        heading: "Why sublimation prints so vividly",
        body: "Dense microfiber gives the transfer film an almost flat surface to contact, so disperse dye goes in evenly across the panel with no ink sitting on top. Colour comes out saturated and the print is part of the fibre, so it will not crack, peel or fade and it adds no weight to a garment meant to be light. All-over graphic singlets and race kits are the standard use, where both sides of the panel often carry artwork.",
      },
      {
        heading: "Athletic garment construction",
        body: "Typical applications are training tops, running and race singlets, cycling base layers and triathlon suits. Flatlock seams matter more here than on most knits, because raised seams chafe under sustained movement, and the fabric is usually cut close to the body so that moisture leaves the wearer quickly. Body-mapped panels keep artwork off the sweat zones. Wash cold on a gentle cycle, hang dry or tumble low, and never press a print with an iron.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the preferred process. Microfiber is 100% polyester with a dense, even surface, so disperse dye bonds into the fibre for saturated colour that will not crack or peel and adds no weight to a quick-dry garment. DTF is the alternative when a single panel carries the artwork.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Preferred route; saturated colour with no change to the light, quick-dry hand." },
      { process: "dtf", rating: 4, note: "Good for a single printed panel where a full garment print is unnecessary." },
      { process: "screen-print", rating: 3, note: "Usable for numbers and short team names; ink sits on the surface." },
      { process: "heat-transfer", rating: 2, note: "Only for simple transfers; the film stiffens the fabric and slows wicking." },
      { process: "embroidery", rating: 3, note: "Fine for small sponsor logos; hoops can leave a permanent mark on microfiber." },
    ],
  },
  "pique-knit": {
    sections: [
      {
        heading: "Waffle structure and breathability",
        body: "Pique knit is built with a raised geometric structure, usually a waffle or honeycomb repeat, on a 150-180 cm width at 180-220 gsm. The cells in the repeat create channels that let air move across the body and give the fabric visual depth that a flat jersey cannot. It is available as 100% polyester for sublimation work and as a poly-cotton blend where a softer, more relaxed hand is wanted for casual programmes.",
      },
      {
        heading: "Structure for collared garments",
        body: "The raised knit gives a polo its shape. A collar stand and button placket can be set into the body without the fabric collapsing, and the surface holds a crease through a warm day better than jersey does. That structure is also why pique holds a logo patch or a screen-printed number in position instead of letting it migrate. We knit the collar in the same yarn as the body so the dye batch stays consistent across the panel.",
      },
      {
        heading: "Printing across a textured surface",
        body: "Sublimation prints into the yarn and the texture reads through the image, which gives the graphic a tactile, woven-in look rather than a flat decal. DTF bridges the waffle cells and holds full colour, at the cost of a thin film that follows the texture. Screen printing works well for solid logos because the ink keys into the valleys of the repeat. Embroidery on the body will distort the structure, so it belongs on a smooth collar or placket.",
      },
      {
        heading: "Weight and end use",
        body: "At 180-220 gsm, pique is a mid-weight knit that works for polos and golf apparel, tennis and country club wear, corporate and team uniforms, and school uniform programmes. Golf and tennis polo production is the bulk of what we cut on this cloth, usually with a short sleeve, a knitted collar and a two or three button placket. Wash warm, tumble dry low, and press inside out on low heat.",
      },
    ],
    sublimationSuitability:
      "Suitable on the polyester version. Pique is 100% polyester, so disperse dye bonds into the yarn and the waffle texture reads through the graphic. On the poly-cotton blend, use DTG or DTF instead, screen print for flat spot colours, or embroidery for premium logos.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for polyester pique; the waffle texture shows through the printed graphic." },
      { process: "dtf", rating: 4, note: "Bridges the waffle cells and holds full colour on a single printed panel." },
      { process: "screen-print", rating: 4, note: "Reliable for flat spot-colour logos; ink keys into the valleys of the repeat." },
      { process: "embroidery", rating: 4, note: "Best on a smooth collar or placket; body embroidery distorts the structure." },
      { process: "dtg", rating: 3, note: "Usable on the poly-cotton blend; flat areas take the water-based pigment cleanly." },
    ],
  },
  "pbt-stretch": {
    sections: [
      {
        heading: "Why PBT instead of nylon",
        body: "PBT, polybutylene terephthalate, is a modified polyester that carries its own stretch, so no spandex is needed to make a swim fabric that recovers. It is more chlorine resistant than nylon, which matters in a pool where a fibre that degrades in a season is a write-off. The fabric is 100% PBT at 150-180 gsm on a 150 cm width, and it is the standard choice for competitive swimwear. It also pulls less water in when submerged and dries faster between training sessions.",
      },
      {
        heading: "Four-way stretch and shape recovery",
        body: "The construction gives stretch in all four directions, which lets a race suit follow the body through a stroke or a dive without binding at the shoulder or hip. Because the fibre returns rather than sags, the garment keeps its compression after hundreds of pool hours instead of going baggy at the seat and elbows. That recovery is also what keeps a printed graphic in register, because the panel does not grow under repeated stretching.",
      },
      {
        heading: "Sublimation in swimwear",
        body: "PBT is polyester-based, so disperse dye bonds into the fibre and the print becomes the fabric. There is no film, no ink layer and no hand change, which matters on a garment that sits against skin through a two-hour session. Full-body prints on race suits, water polo kit and triathlon apparel are done this way, in one piece per panel, with a seam map agreed before cutting so the artwork lands across the seams as designed.",
      },
      {
        heading: "Pool and open-water care",
        body: "Chlorinated and salt water are the working environment for this cloth, so the fabric is built to be rinsed and reused rather than washed hard. Rinse the garment in fresh water immediately after pool use, then hand wash or machine wash cold on a gentle cycle. Hang dry away from direct sun, which fades saturated colours faster than shade, and never use fabric softener, because it blocks the wicking that keeps a swimmer comfortable.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the only sensible route for full-colour swimwear. PBT is polyester-based, so disperse dye bonds into the fibre with no film and no change to the quick-dry hand. DTF works for a single printed panel. Avoid screen printing, since plastisol degrades in chlorinated water.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for race suits; full-panel prints with no film or added hand." },
      { process: "dtf", rating: 4, note: "Usable for a single printed panel such as a leg or chest panel." },
      { process: "screen-print", rating: 3, note: "Limited use; plastisol ink breaks down quickly in chlorinated pool water over time." },
      { process: "embroidery", rating: 3, note: "Fine for sponsor logos, though the hoop can distort a tight panel." },
      { process: "heat-transfer", rating: 2, note: "Not advised for race wear; transfer film stiffens the fabric and traps water." },
    ],
  },
  "interlock-knit": {
    sections: [
      {
        heading: "What double knit actually means",
        body: "Interlock is two layers of jersey knitted together as one fabric, so both faces are smooth and the structure is double the thickness of a single jersey. At 160-220 gsm on a 150-180 cm width it is stable enough to cut and sew without the distortion a single knit shows on a bias edge, and it does not curl at the cut edge. This is why it is the base for fitted garments rather than for loose tees.",
      },
      {
        heading: "Opacity and recovery under stretch",
        body: "The two layers hide the body completely. Stretched across a shoulder or a hip, interlock stays opaque, which is the deciding factor for fitted activewear that has to be worn without a lining. It also has excellent dimensional stability, so a garment keeps its measurements through repeated wash and wear cycles, and panels printed before assembly stay aligned with the seams. That opacity lets us cut it for base layers and bodycon leggings without adding a separate lining panel.",
      },
      {
        heading: "Printing on both faces",
        body: "Both sides of an interlock panel are printable, which is unusual in a knit and useful for reversible pieces and for all-over graphics that wrap a garment. Sublimation is the default because the surface is dense and flat enough for photographic detail, and the dye is now part of the fibre. DTF is our fallback on dark colours where a white underbase is needed. Both faces of a reversible panel are printed separately before sewing.",
      },
      {
        heading: "Activewear and base layer use",
        body: "Typical applications are fitted activewear tops, base layers and thermal underwear, cycling jerseys, and premium polo shirts where a smoother surface than pique is wanted. Cutting is straightforward, but panels need a small allowance because interlock relaxes slightly in the width, and flatlock or coverstitch seams are preferred against skin. Because both faces are printable, reversible panels carry artwork on each side. Wash cold, tumble low or hang dry, and press on low if needed.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the production default. Interlock is 100% polyester with a dense, smooth double-knit surface on both faces, so disperse dye bonds evenly and the print becomes part of the fabric with no added hand or cracking. DTF is the alternative for dark panels that need a white underbase.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Production default; the flat face carries photographic detail from edge to edge." },
      { process: "dtf", rating: 4, note: "Best for dark panels; the white underbase lies flat on both faces." },
      { process: "screen-print", rating: 3, note: "Works for flat spot colours, though the knit texture softens the edges." },
      { process: "embroidery", rating: 3, note: "Fine for small logos; the firm face holds dense stitching without puckering." },
      { process: "heat-transfer", rating: 2, note: "Simple transfers only; the film bridges the face and kills the stretch." },
    ],
  },
  "pongee": {
    sections: [
      {
        heading: "Lightweight plain weave construction",
        body: "Pongee is a plain weave polyester developed in China as a silk substitute, and it is still cut for the same reason: it gives a smooth surface at very low weight. Our stock runs 60-80 gsm on a 150 cm width, which makes it the lightest woven we hold. Despite the low weight it is tear resistant for what it is, because the plain weave has no loose floats to pull, and the surface carries a slight luster.",
      },
      {
        heading: "Water resistance and coatings",
        body: "Pongee is naturally water resistant: the dense weave sheds light rain without a finish. It is not waterproof, and for that the fabric is coated, either with polyurethane for a soft hand or with PVC for a harder, cheaper surface. Coatings also close the surface to dye, so any printing is done on the uncoated face or on uncoated stock. Always confirm which side of the material is coated before artwork goes to press.",
      },
      {
        heading: "Printing flags and linings",
        body: "At 60-80 gsm the fabric takes a full-colour disperse dye print cleanly, and the roll weight is low enough that a large flag or a run of linings stays easy to handle. Because the weave is smooth and nearly textureless, edges in artwork stay sharp and the reverse of the print is a mirror image, which matters if the flag is read from both sides. Screen printing is available for short runs where a single flat colour is enough.",
      },
      {
        heading: "Garment use and handling",
        body: "The main garment applications are jacket and coat linings, lightweight windbreakers and packable jackets, and custom printed flags and banners. As a lining it is often printed with the brand's own pattern so the inside of the jacket matches the outside, which is why it is cut on the bias in some constructions. Do not wring it after washing; roll it in a towel and press on low with a cloth barrier to avoid shine marks.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the default for this cloth. Pongee is 100% polyester in a smooth plain weave, so disperse dye bonds into the fibre with sharp edges and no added hand. DTF works for a single printed panel. Screen print for short runs of one flat colour.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for flags and linings; sharp edges on a smooth plain weave." },
      { process: "dtf", rating: 4, note: "Good for a single printed panel where a full roll is not needed." },
      { process: "screen-print", rating: 3, note: "Workable for short runs, with only one flat colour on each screen." },
      { process: "direct-print", rating: 4, note: "Common route for flags and banners printed at the full roll width." },
      { process: "heat-transfer", rating: 3, note: "Usable for cut vinyl on the smooth face; adds slight stiffness to the panel." },
    ],
  },
  "rib-knit-1x1": {
    sections: [
      {
        heading: "The 1x1 rib structure",
        body: "A 1x1 rib is knitted with one knit stitch alternating with one purl stitch, which produces the vertical rib lines that define the surface. The columns of knit stitches pull in less than the purl columns, so the fabric stretches sideways and snaps back, while the vertical direction stays comparatively stable. We run it in 100% polyester or in blends at 180-260 gsm on a 150 cm width. A 2x2 rib is wider and less stretchy, so state which construction you need.",
      },
      {
        heading: "Recovery and shape retention",
        body: "The rib is what makes a bodycon garment work. It stretches to fit the body and recovers to its original dimension instead of sagging at the waist and hips, and the high fibre content keeps that recovery through repeated wear. That recovery also matters for decoration, because a print that is stretched during fitting does not spring back into register. Lay garments flat to dry, since hanging a wet rib pulls the weight out of shape.",
      },
      {
        heading: "Printing on rib knit",
        body: "Polyester rib takes sublimation cleanly, and the graphic follows the rib lines, so a repeat or a gradient reads as part of the texture rather than fighting it. DTF film bridges the ribs and gives more even coverage on dark colours, but it also sits across the valleys and can look flatter than the knit beneath it. Screen printing suits flat spot-colour logos. Keep artwork off the side seams, where the rib is under tension.",
      },
      {
        heading: "Full garments and trim use",
        body: "The same cloth is used for whole garments and for trims. Full-rib bodycon dresses and tops, fitted long-sleeve tops, tank tops and shell layers take the 180-260 gsm range. Cuffs, collars and waistbands are cut from the lighter end and often matched to a jersey body. Rib consumes more yardage per garment than flat knit because it relaxes in the width, so mark the cutting plan with that in mind.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the cleanest route. The rib is 100% polyester, so disperse dye bonds into the fibre and the graphic follows the rib lines without any film or hand change. DTF is the alternative for dark panels needing a white underbase.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Cleanest result; the printed graphic follows the rib lines with no film." },
      { process: "dtf", rating: 4, note: "Even coverage on dark colours, though the printed film flattens the rib." },
      { process: "screen-print", rating: 3, note: "Suits flat spot-colour logos, though coverage varies with the depth of the rib." },
      { process: "embroidery", rating: 3, note: "Fine for trims and small chest logos on a firm rib panel." },
      { process: "heat-transfer", rating: 2, note: "Simple transfers only; the film bridges the ribs and kills the recovery." },
    ],
  },
  "eyelet-mesh": {
    sections: [
      {
        heading: "Perforated knit construction",
        body: "Eyelet mesh is a knit with small perforations distributed evenly across the surface, running 120-160 gsm on a 150 cm width. The holes are small and closely spaced, so the fabric is mostly opaque in normal wear and only shows the perforations when looked at closely, but the pattern gives it the decorative dotted look that separates it from a plain sports mesh. It stays soft against skin and does not scratch.",
      },
      {
        heading: "Ventilation and layering use",
        body: "The perforations are functional, not only decorative. Air moves through the holes rather than through the yarn, which is what makes the cloth work for summer tops and tunics, breathable layering pieces, and sports jerseys where ventilation matters under the arm and across the back. The openings are knitted in rather than punched, so they do not fray at the cut edge. It is a good base layer under a shell because it lifts the outer garment slightly off the skin and lets moisture escape from the gap.",
      },
      {
        heading: "Printing around the perforations",
        body: "Disperse dye bonds into the polyester fibre, so the colour appears in the yarn and around the holes rather than as a film stretched across them. Continuous artwork needs to be designed with the hole pattern in mind, because small details and fine line work can be lost between two perforations. DTF gives more solid coverage on dark colours but fills the holes visually. Keep artwork clear of the seams where the panel is pulled.",
      },
      {
        heading: "Opacity and care",
        body: "For anyone who needs full opacity, the answer is a lining layer or an undergarment rather than a different fabric, because the holes are structural and cannot be printed out. The light weight also means the cloth stretches less than a performance mesh and holds a seam better. Wash cold on a gentle cycle, hang dry, press on low inside out, and avoid fabric softener, which collects at the edges of the perforations.",
      },
    ],
    sublimationSuitability:
      "Suitable, and the standard route. The fabric is 100% polyester, so disperse dye bonds into the yarn and the print sits around the perforations rather than across them. DTF is the alternative when a dark panel needs solid coverage. Fine detail should be sized to the hole pitch.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Standard route; colour sits in the yarn and around the small holes." },
      { process: "dtf", rating: 4, note: "Solid coverage on dark colours, but the film visually fills the holes." },
      { process: "screen-print", rating: 3, note: "Usable for flat logos, though ink bridges some of the smaller holes." },
      { process: "embroidery", rating: 3, note: "Fine for small logos; the firm knit holds dense stitches between the holes." },
      { process: "heat-transfer", rating: 2, note: "Simple transfers only; the film closes the perforations and stiffens the cloth." },
    ],
  },
};
