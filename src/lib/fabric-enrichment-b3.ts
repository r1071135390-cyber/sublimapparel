// 2026-12-04 (R147): long-form guide copy, sublimation guidance and
// per-process ratings for the 40 fabrics defined in fabric-data.ts.
// Those entries shipped no `sections`, `sublimationSuitability` or
// `processCompatibility`, so their detail pages rendered the FABRIC GUIDE
// block and the PRINT METHODS table empty. Batch B3 covers the pile,
// knit, woven and non-polyester fabrics in that set.

import type { FabricEnrichment } from "./fabric-enrichment";

export const fabricEnrichmentB3: Record<string, FabricEnrichment> = {
  "fleece-brushed": {
    sections: [
      {
        heading: "Construction and hand-feel",
        body: "Brushed polyester fleece is a knit that has been mechanically brushed on both faces to raise the fibers into a soft, lofty pile. At 200-300 gsm in 150-180cm widths, that pile traps air, which is what makes the fabric warm without feeling heavy. The brushed surface hides construction detail, so the visual depth comes from the nap rather than from the weave. Anti-pill finishing is available and worth specifying for anything laundered commercially, and the same brushed face is what makes fleece easy to identify on the roll.",
      },
      {
        heading: "How it takes dye-sublimation",
        body: "The fleece in this range is 100% polyester, and polyester is the fiber dye-sublimation depends on. Under heat and pressure the dye vapor bonds into the fiber, so the print becomes part of the cloth and cannot crack or peel. Brushing changes how the print looks, not whether it takes: the raised pile softens edge definition, so thin type and hairline detail read less crisply than they would on flat jersey. Expect a softer, less graphic result than the same file on a smooth face.",
      },
      {
        heading: "Print methods beyond sublimation",
        body: "DTF is the stronger option on dark fleece, because the film carries its own white underbase and covers the nap more evenly than dye gas does. Screen printing works on the smooth back of the fleece for bold chest graphics, where a flat knit face gives the screen a stable surface. Embroidery is the premium route for logos, though the brushed side needs stabilizing from the reverse or the stitches will pucker. Applique patches bond best to a smooth base panel rather than directly to the pile.",
      },
      {
        heading: "Garment application and wash behavior",
        body: "This is the standard hoodie and sweatshirt body fabric at 250-300 gsm, and the lighter end of the range works as jacket lining or a soft back panel. Printed blankets use the heavier end because the loft gives the throw its weight. Wash cold on a gentle cycle and dry low, since high heat flattens the pile for good. Colors on fleece read slightly lighter than the same shade on smooth jersey, so hold a separate dyed swatch for matching trims and rib.",
      },
    ],
    sublimationSuitability:
      "Dye-sublimation works well on this fleece because the fiber is 100% polyester. The dye bonds into the brushed pile rather than sitting on top of it, so the print will not crack or peel, and the nap softens edges instead of obscuring the artwork. On dark fleece, DTF gives more solid coverage.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Our default for polyester fleece, dye bonds into the pile and cannot crack" },
      { process: "dtf", rating: 4, note: "Better on dark fleece, the film bridges the raised nap for solid coverage" },
      { process: "screen-print", rating: 3, note: "Workable on the smooth back, ink sits on the nap and needs thinner coats" },
      { process: "embroidery", rating: 4, note: "Clean premium logos, stabilize the reverse so pile stitches do not pucker" },
      { process: "applique", rating: 3, note: "Patches work well, bond them to a smooth non-brushed base panel for grip" },
      { process: "dtg", rating: 2, note: "Only simple artwork, white underbase needed and ink sinks into the nap" },
    ],
  },
  "mesh-open": {
    sections: [
      {
        heading: "Open-hole construction and ventilation",
        body: "Open-hole mesh is a single knit with large ventilation apertures, typically 5-8 mm, knitted at 100-150 gsm in 150-180cm widths. Because the holes are large rather than fine, the fabric is genuinely see-through in normal light, which rules it out as a single-layer garment fabric. It is used as an accent or ventilation panel combined with solid polyester sections, where the contrast between open and closed areas is the design. Aperture size is the specification to confirm before ordering, because it decides how much skin shows through.",
      },
      {
        heading: "Printing on an open structure",
        body: "Sublimation works on this mesh because the fiber is 100% polyester, but the open structure changes how the artwork reads. Dye transfers only where yarn is present, so a graphic printed on mesh appears as color sitting on the strands with the background showing through the holes. That is a real constraint on layout: large solids break up, and fine detail disappears. Edge-weighted designs and type sized for the aperture scale better than photographic imagery. Color stays saturated on the yarn itself, so a well-placed graphic reads cleanly from a distance.",
      },
      {
        heading: "Where mesh is used in a garment",
        body: "The standard placements are underarm and back ventilation panels in jackets and windbreakers, lining for jackets and vests, and mesh inserts in athletic shorts and training tops. We also use it as a full lining where the wearer moves hard and heat builds up. In most programs it is cut with a solid body fabric in the same garment, so the mesh reads as a technical detail rather than the entire shell. Panel proportions matter, because a wide open back panel changes both the look and the ventilation of the finished piece.",
      },
      {
        heading: "Cutting, snagging and wash behavior",
        body: "This is a light, slack fabric that shifts easily on the cutting table, so weight it down and cut against a stable backing. Open apertures snag more readily than a closed knit, which means selvedges and seam finishes matter more than usual. Wash cold, skip fabric softener because residue collects in the holes, and hang dry. A printed mesh should be washed inside out to protect the surface. Binding every raw edge with a narrow elastic keeps the mesh from stretching out of shape during wear.",
      },
    ],
    sublimationSuitability:
      "Yes, with a caveat. The fiber is 100% polyester, so dye-sublimation bonds correctly, but the print can only land on the yarn itself. Large solid areas break up across the apertures and fine detail is lost. DTF gives more even coverage when the design needs to read as continuous.",
    processCompatibility: [
      { process: "sublimation", rating: 4, note: "Works on the polyester yarn, color reads as strands across open holes" },
      { process: "dtf", rating: 3, note: "More solid coverage than dye, though the film bridges apertures and stiffens" },
      { process: "screen-print", rating: 2, note: "Only simple blocks, ink pools in the holes and blocks the ventilation path" },
      { process: "embroidery", rating: 1, note: "Not practical here, there is no continuous surface to hold the stitch" },
      { process: "applique", rating: 3, note: "Works as a patch, bond to the solid panel rather than the mesh" },
      { process: "dtg", rating: 1, note: "Not viable, the open structure gives ink no flat surface to sit on" },
    ],
  },
  "velour": {
    sections: [
      {
        heading: "Knitted pile and velvet-like sheen",
        body: "Velour is a knit with a cut pile, so it behaves differently from woven velvet in ways that matter on the sewing floor. At 200-280 gsm in 150cm widths it has stretch and recovery across the width, which makes it comfortable to wear and forgiving of body movement. The pile gives the soft, directional sheen that names the fabric, and the surface reads more casual and more robust than woven velvet at a similar price. Pile depth is the spec buyers should confirm, because it decides how a print will look.",
      },
      {
        heading: "Dye-sublimation on a cut pile",
        body: "The pile is 100% polyester, so sublimation transfers into the fiber rather than sitting on the surface. The visible result is richer color than on flat knits, with the print reading as integrated into the nap rather than printed on top of it. The trade-off is edge definition. Raised fibers scatter the image slightly, so sharp small type and thin outlines soften, and the print can look slightly lighter than the same artwork on jersey. If crisp edges matter more than a soft hand, choose a flatter face.",
      },
      {
        heading: "Choosing between sublimation, DTF and embroidery",
        body: "DTF gives the most consistent coverage on dark velour because it lays a film over the pile instead of relying on dye transfer into fibers. Screen printing is workable for simple spot graphics on track suit bodies, but the nap reduces ink laydown and one pass of ink will not give full opacity. Embroidery is the premium choice for logo-only pieces, placed where the cut pile gives a stable ground. A print that crosses a seam must be laid out on the finished garment, not on the roll.",
      },
      {
        heading: "Cut-and-sew and wash behavior",
        body: "Velour stretches across the width, so size it from a finished garment rather than the roll, and cut pairs of panels from the same position in the width to keep shade consistent. Do not iron the pile; heat crushes it and the flattened areas do not fully recover. Wash cold on a gentle cycle and brush the nap in one direction after drying to restore the sheen. Steam is safer than a press, and pressure marks can usually be brushed out while the pile is still slightly damp.",
      },
    ],
    sublimationSuitability:
      "Yes. The pile is 100% polyester, so dye-sublimation bonds into the fiber and produces the deep, saturated color this fabric is known for. The cut pile softens edges slightly, so artwork reads a touch diffused. For solid coverage on dark velour, DTF is the more consistent process.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for velour, dye penetrates the pile for deep saturated color and soft edges" },
      { process: "dtf", rating: 4, note: "Best on dark velour, film sits on the pile for solid coverage" },
      { process: "screen-print", rating: 3, note: "Usable for spot graphics, nap reduces opacity so allow extra ink passes" },
      { process: "embroidery", rating: 4, note: "Cleanest for logos, place the stitch on stable panels away from high pile" },
      { process: "applique", rating: 3, note: "Works on flat areas, test the bond because the cut pile leaves gaps" },
      { process: "dtg", rating: 2, note: "Limited use, ink sinks into the pile and loses the definition fast" },
    ],
  },
  "satin-polyester": {
    sections: [
      {
        heading: "Satin weave and the lustrous face",
        body: "Polyester satin in this range is a satin weave in 150cm widths at 80-120 gsm, where long warp floats sit over the weft to create the smooth, lustrous face. The back is matte, which makes the fabric easy to identify on the roll and easy to plan around in a lining. Compared to silk satin it is more durable, washes without the same fragility, and accepts printed graphics cleanly. The hand is cool and fluid, so it drapes without holding a crease.",
      },
      {
        heading: "Why satin takes dye-sublimation cleanly",
        body: "At 80-120 gsm the cloth is light enough that a dye-sublimation transfer passes through in one pass, and the tight satin weave leaves little surface texture to scatter the image. That combination gives the cleanest edge definition of any fabric we print on. Satin is also where saturated colors hold their depth, including solid blacks, and the lustrous face means a print can look almost wet-set rather than matte. Solid coverage on the dark ground is where DTF is worth adding.",
      },
      {
        heading: "Sizing, drape and lining use",
        body: "The face is slippery, which is exactly why satin is the standard lining for jackets and coats: garments slide over it instead of catching. Cut lining panels on the bias where you want the drape, and keep the fabric grain straight where you need the panel to sit flat in a bodice or skirt. For dresses and sleepwear the same lightness gives a fluid fall, and the 150cm width is enough for most panel layouts without a seam. Trim the print area a little inside the seam allowance.",
      },
      {
        heading: "Sewing, care and finishing",
        body: "Satin needs sharp shears or a rotary cutter and a needle that will not snag, because the long floats can be pulled and the seam will pucker if the fabric shifts while stitching. Hand wash or use a gentle cycle, roll in a towel rather than wringing, and hang or lay flat to dry. Iron on low with a cloth barrier, and keep printed areas out of the press where you can. Test on a length of the actual roll before a full run.",
      },
    ],
    sublimationSuitability:
      "Yes, and it is the cleanest substrate we have. Satin here is 100% polyester in a tight weave with a smooth, lightly lustrous face, so dye-sublimation transfers in a single pass with sharp edges and full color depth. It is the standard choice for printed linings, scarves and dress panels.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for satin, one-pass transfer with the sharpest edges we print on" },
      { process: "dtf", rating: 4, note: "Reliable on dark satins, film lies flat on the smooth lustrous face" },
      { process: "screen-print", rating: 3, note: "Usable for simple logos, ink sits on top and dulls the sheen" },
      { process: "embroidery", rating: 3, note: "Fine for small logos, but the slippery face shifts under the needle" },
      { process: "applique", rating: 3, note: "Workable for trims, keep the applique small and away from the seams" },
      { process: "heat-transfer", rating: 3, note: "Possible with polyester film, use low pressure to protect the satin sheen" },
    ],
  },
  "neoprene": {
    sections: [
      {
        heading: "Foam core construction and structure",
        body: "Neoprene is a synthetic rubber foam core laminated between two textile faces, typically polyester, supplied at 200-400 gsm in 130-150cm widths. That construction is why it holds a set shape without interfacing and why it insulates while wet. The cloth is thick and springy rather than drapey, so it behaves like a technical material in cut-and-sew and needs different handling from a flat knit. The face fabric is what gets printed, so its stretch matters.",
      },
      {
        heading: "Sublimation on the face fabric",
        body: "The outer faces are polyester textile, so dye-sublimation does transfer into them and can be used on light-colored neoprene. The limits are physical. Thick foam and a stretched face reduce the amount of dye that reaches the fiber, the result is less saturated than on flat polyester, and heat that is sufficient for a hard foam can distort the core. Sublimation is a light-color option here, not a production default. Always sample the specific thickness before committing to a run.",
      },
      {
        heading: "Why DTF is the default on neoprene",
        body: "DTF prints on the surface of the face fabric and does not depend on dye reaching the core, so coverage is consistent on both light and dark neoprene. The film sits on top and is heat-set, so pressure and dwell time are lower than for a dye transfer. For dark scuba-style fashion pieces or a wetsuit panel with a strong graphic, DTF is what we would specify. It also gives more solid coverage on curved panels, where a transfer paper cannot lay flat.",
      },
      {
        heading: "Cutting, bonding and wash behavior",
        body: "Cut neoprene with a sharp blade rather than scissors, since the foam compresses and drags. Sew with a ballpoint or stretch needle and a wider stitch, and bond rather than stitch where a seam needs to be airtight. Never iron it. Heat collapses the cell structure and leaves a permanent flat spot. Hand wash or use a gentle cycle, keep it out of direct sunlight, and do not use fabric softener. Rinse well, because trapped salt stiffens the foam over time.",
      },
    ],
    sublimationSuitability:
      "Yes on light colors only. The polyester face accepts sublimation ink, but the foam core and the stretched surface cut the amount of dye that reaches the fiber, so the result is less saturated and less predictable. DTF is the reliable choice for dark neoprene and for strong graphics.",
    processCompatibility: [
      { process: "dtf", rating: 5, note: "Default for neoprene, the film heats onto the face at a lower pressure" },
      { process: "sublimation", rating: 3, note: "Light colors only, the foam core reduces both transfer and final saturation" },
      { process: "screen-print", rating: 2, note: "Simple spot graphics only, ink sits on the face and flexes with it" },
      { process: "embroidery", rating: 3, note: "Fine on light neoprene, the face gives a stable ground for the stitching" },
      { process: "applique", rating: 3, note: "Workable, bond to the face with a neoprene adhesive and reinforce the edge" },
      { process: "dtg", rating: 1, note: "Not viable, water-based ink cannot reach the foam layer through the face" },
    ],
  },
  "jersey-single": {
    sections: [
      {
        heading: "Single knit construction and hand",
        body: "Single jersey is one layer of knit with a smooth face and a fine loop on the reverse, knitted at 140-180 gsm in 150-180cm widths. The face is flat enough for detailed printing and the looped back gives a little structure without stiffness. Compared with interlock, single jersey drapes more, stretches more across the width, and reads slightly more transparent on pale colors, which is why it is the default t-shirt base. The 150-180cm width also cuts most body panels without a side seam.",
      },
      {
        heading: "Sublimation on a smooth knit face",
        body: "This is the substrate dye-sublimation was built for. The fiber is 100% polyester, the face is smooth and evenly knit with no pile to interfere, and at 140-180 gsm there is enough body to hold a full-color print without the image reading thin. Colors come through saturated and blacks stay deep, and the print is soft in the hand because there is no film sitting on the surface. Full-bleed prints take cleanly with no edge cracking or lifting.",
      },
      {
        heading: "Matching process to the design",
        body: "Sublimation handles full-color, photographic and all-over work on this jersey without any of the color-count limits that apply to screen printing. DTF is the answer when the garment is dark and you want solid coverage without going into a full sublimation run, or when the design is a single heavy graphic on a small run. Screen printing still makes sense for large-volume simple logos where the cost per piece is what matters. Embroidery works when the brief calls for a premium crest.",
      },
      {
        heading: "Cutting, sizing and wash behavior",
        body: "Jersey is stable enough to cut accurately and it has enough stretch that sizing should come from the finished garment rather than the roll. Use a jersey or ballpoint needle so the knit does not ladder, and bind or clean-finish the shoulder and neckline seams where the looped back will show. Wash cold and avoid fabric softener, which leaves a film in the fibers and dulls the print over time. Tumble dry on low to keep the shape and the print.",
      },
    ],
    sublimationSuitability:
      "Yes. This is 100% polyester single jersey with a smooth, flat knit face, which is the best-case combination for dye-sublimation. Transfer is clean and saturated, detail is sharp, and the print will not crack or peel. DTF is the practical alternative when you need fast coverage on dark colors.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for polyester jersey, sharp detail and saturated color on every run" },
      { process: "dtf", rating: 4, note: "Best for dark jersey, the film plus underbase gives solid coverage quickly" },
      { process: "screen-print", rating: 3, note: "Good for volume logos, use plastisol inks sized for the knit face" },
      { process: "embroidery", rating: 4, note: "Clean on the smooth face, but back the knit to prevent any distortion" },
      { process: "applique", rating: 3, note: "Works well, bind the edges and stitch through to a stable ground layer" },
      { process: "dtg", rating: 2, note: "Limited on polyester, an underbase is needed and the ink sits on the face" },
    ],
  },
  "plush": {
    sections: [
      {
        heading: "Deep pile and construction",
        body: "Plush is a knit or woven base with a deep, dense pile, supplied at 200-300 gsm in 150cm widths. The pile is what makes it feel like a toy rather than a fabric, and it is also what traps the most air and gives the highest warmth per gram in this range. Compared with fleece, the nap is longer and fuller, the surface looks more deliberate, and the fabric compresses more visibly under pressure. Pile height is worth agreeing on a sample before cutting.",
      },
      {
        heading: "Sublimation into a deep pile",
        body: "The polyester pile accepts dye-sublimation, and the print integrates with the nap rather than sitting on it, so there is no film to crack and the hand stays soft. Because the pile is deep, the print reads with softer edges and slightly lower contrast than on a flat knit, and very fine detail is the first thing to disappear. Bold shapes, large type and simple color fields survive the pile far better than line art. Blocked-in color under a print gives better depth.",
      },
      {
        heading: "Producing toys and blankets",
        body: "For plush toys we print the fabric before cutting, so the design is applied across the full panel and then the panels are assembled, which is the only way to get a graphic that wraps the body of the toy rather than stopping at a seam. Blankets and throws use the same printed panel as the face layer. Toy projects typically start at 100-300 units depending on size, and the pile depth needs to match the detail level of the artwork. Sew inside out so the seam does not print through the pile.",
      },
      {
        heading: "Wash behavior and pile maintenance",
        body: "Plush needs cold water and a gentle cycle, and it should be dried low or hung flat so the pile does not mat down. Brush the nap in one direction after drying to bring the loft back. Print areas should be washed inside out, and fabric softener should be avoided because it leaves a residue that makes the deep pile mat and lint more quickly. Store filled toys loose and uncompressed, since a crushed pile does not spring back on its own.",
      },
    ],
    sublimationSuitability:
      "Yes. The pile is 100% polyester, so dye-sublimation bonds into the fibers and becomes part of the plush rather than a coating on it. Expect soft edges and slightly reduced contrast, since the deep nap diffuses the image. DTF gives more solid coverage when the design needs to hold up on a high pile.",
    processCompatibility: [
      { process: "sublimation", rating: 4, note: "Works well on polyester plush, and the print integrates with the pile" },
      { process: "dtf", rating: 4, note: "More solid coverage than dye, but the film stiffens the deep pile" },
      { process: "screen-print", rating: 2, note: "Only simple shapes, because the ink does not reach into a deep pile" },
      { process: "embroidery", rating: 3, note: "Usable on tighter panels, but long stitches sink down into the deep nap" },
      { process: "applique", rating: 3, note: "Useful for patch panels, sew them on after the pile is finished" },
      { process: "dtg", rating: 1, note: "Not viable, water-based ink cannot bind to a loose polyester pile surface" },
    ],
  },
  "acrylic": {
    sections: [
      {
        heading: "A wool substitute in knit and woven form",
        body: "Acrylic is a synthetic fiber spun to imitate wool, available here at 200-400 gsm in 150cm widths in both knit and woven constructions. It is warm and lightweight for its warmth, and it is sold for sweaters, scarves, beanies and blankets where wool price or care is the barrier. The hand is soft and the surface can be brushed or left smooth, and solution-dyed options hold their color particularly well. It also washes faster and dries faster than wool.",
      },
      {
        heading: "Why sublimation does not work",
        body: "Acrylic is polyacrylonitrile, not polyester, and the difference is chemical, not cosmetic. Dye-sublimation requires a polyester fiber that can open up under heat and accept gas-phase dye into its structure. Acrylic cannot, so the transfer either does not take or washes out. If a program specifies sublimation on acrylic, the substrate has to change to a polyester component or the print method has to change. This is the single most important spec to confirm on a knit order.",
      },
      {
        heading: "Choosing a print method for acrylic",
        body: "Screen printing is the standard for flat graphics on acrylic, using water-based or solvent inks that sit on the surface and can be heat-set. Embroidery is the better answer for premium logos and lettering, since it reads as part of the garment and will not crack with wear. DTF covers full-color artwork where a film is acceptable. For woven acrylic, heat-transfer vinyl is also viable for simple shapes and numbers. Test on the brushed hand before a full run.",
      },
      {
        heading: "Care, pilling and colorfastness",
        body: "Acrylic is easier to live with than wool: it machine washes cold, does not felt, and dries quickly. It does need to be washed cold or hand washed and laid flat to hold its shape, and it can pill at high-friction areas over time, so a brushed finish will go through a wear cycle. Bleach should be avoided. Solution-dyed acrylic keeps its color better than a surface-dyed version. Store it folded rather than on a hanger to hold the shape.",
      },
    ],
    sublimationSuitability:
      "No. Acrylic is polyacrylonitrile rather than polyester, so there is no polymer for dye-sublimation to bond to and the transfer will not hold. Use screen printing for flat graphics, embroidery for premium logos, or DTF where full-color artwork on a film is acceptable.",
    processCompatibility: [
      { process: "screen-print", rating: 4, note: "Standard for flat graphics, use water-based or solvent inks and heat-set them" },
      { process: "embroidery", rating: 5, note: "Default for acrylic logos, reads as part of the garment and will not crack" },
      { process: "dtf", rating: 4, note: "Full-color option, the film sits on the surface and adds hand to it" },
      { process: "sublimation", rating: 1, note: "Not applicable, acrylic has no polyester fiber for the dye to enter" },
      { process: "heat-transfer", rating: 3, note: "Viable for simple shapes on woven acrylic, but not on deep pile knits" },
      { process: "discharge-print", rating: 2, note: "Only on dyed acrylic, and it softens the hand on a coarse knit" },
    ],
  },
  "lurex": {
    sections: [
      {
        heading: "Metallic thread construction",
        body: "Lurex is 95% polyester with 5% metallic yarn woven through the cloth, supplied at 120-160 gsm in 150cm widths. The metallic is a fine core wrapped in polyester rather than a film on the surface, so it does not tarnish, crack or rub off the way older metallic yarns did. The result is a fine sparkle that moves with the fabric and a smooth, fluid hand that is noticeably crisper than a plain polyester of the same weight. It holds a pleat well.",
      },
      {
        heading: "Sublimation over a metallic ground",
        body: "The polyester component accepts dye-sublimation and the color comes through saturated, but the metallic threads are not dyed. They stay as the fabric's own sparkle, so a print lands on top of a field of fine reflective lines rather than replacing it. Full-bleed and gradient designs sit better on this ground than flat solid blocks, which can look flat between the metallic threads. Expect the print to read with texture in the shaded areas. Dark artwork flattens the metallic effect.",
      },
      {
        heading: "Process selection for metallic surfaces",
        body: "DTF is the more consistent choice when the design needs solid, unbroken color, because the film covers the metallic threads instead of weaving through them. Screen printing works for simple spot graphics, though the metallic yarns break the ink surface and one pass will not reach full opacity. Embroidery is viable for logos on flatter areas, where the pile of metallic thread does not distort the stitch. Embroidery on a busy ground can lose definition.",
      },
      {
        heading: "Drape, cutting and wash behavior",
        body: "At 120-160 gsm this is a light, fluid fabric with enough body to hold a pleat and enough drape for eveningwear. Hand wash cold, do not wring, roll in a towel and hang or lay flat. Press on the reverse with a cloth barrier and low heat, since direct heat dulls the metallic finish. Keep it away from abrasive surfaces, since the sparkle comes from fine fibers that can be abraded. Line the garment before wear if the base layer is rough.",
      },
    ],
    sublimationSuitability:
      "Yes for the polyester component, with one characteristic caveat. Dye-sublimation bonds into the 95% polyester carrier and colors come through saturated, but the 5% metallic threads do not take dye and remain the fabric's own sparkle. That texture runs through the print. DTF gives more continuous coverage if the design needs to read as flat.",
    processCompatibility: [
      { process: "sublimation", rating: 4, note: "Works on the polyester carrier, the metallic threads stay as the base" },
      { process: "dtf", rating: 4, note: "More continuous coverage, since the film covers the metallic texture and reflections fully" },
      { process: "screen-print", rating: 3, note: "Simple spot graphics only, the metallic yarns break up the ink surface" },
      { process: "embroidery", rating: 3, note: "Viable on flatter areas only, though the metallic threads distort dense fills and gradients" },
      { process: "applique", rating: 3, note: "Works for trims, bond over the weave so the edges do not lift" },
      { process: "heat-transfer", rating: 2, note: "Possible with polyester film, but the metallic finish dulls the first time" },
    ],
  },
  "lace": {
    sections: [
      {
        heading: "Openwork construction and gauge",
        body: "Lace in this range is knitted or woven openwork at 80-120 gsm in 150cm widths, made on a fine gauge so the ground is light and the pattern carries the design. What you are buying is structure and transparency rather than coverage, which is why lace is used for overlays, lingerie and eveningwear instead of as a shell fabric. The finest constructions need a backing or an underlayer to hang properly. The openwork is also the reason it stretches easily.",
      },
      {
        heading: "Dye transfer across an open ground",
        body: "The polyester fiber accepts dye-sublimation, and because the ground is open, the print shows through in the open areas as well. That transparency is usually the point on bridal and evening pieces, where the design reads across the pattern rather than as a solid panel. It also means coverage is never complete. DTF lays a film that bridges the openings and gives solid, more graphic coverage when the design needs it. That openwork pattern shows through the print.",
      },
      {
        heading: "Overlays, panels and engineered stability",
        body: "Most printed lace is used as an outer overlay over an opaque base, which lets the print read clearly and gives the garment its structure. Where lace is used on its own, it is backed with a fine tulle or mesh so the openwork does not stretch out of shape. Lined edges and scalloped decorative edging are the standard finishes, and any print should be positioned so the motif lands where the panel is visible. Stretch lace needs a stretch stitch when it is sewn.",
      },
      {
        heading: "Handling, cutting and wash behavior",
        body: "Openwork needs gentle handling. Pin into the waste side only, because a hole in a fine ground cannot be repaired, and cut on a stable surface so the pattern does not distort. Hand wash cold, do not wring, and lay flat to dry. Fabric softener is avoided because it leaves a film in the open structure. Do not iron directly; press from the reverse with a cloth barrier. Keep printed panels out of direct sun to protect the color.",
      },
    ],
    sublimationSuitability:
      "Yes, with the transparency showing. The fiber is 100% polyester, so dye-sublimation bonds into the yarn and the print reads across the pattern with the open ground still visible. Coverage is never solid by definition. DTF bridges the openings and is the better specification when the artwork needs to read as a continuous image.",
    processCompatibility: [
      { process: "sublimation", rating: 4, note: "Works well on polyester lace, though the open ground shows through the print" },
      { process: "dtf", rating: 4, note: "Solid coverage, since the film bridges the open ground and holds the color" },
      { process: "screen-print", rating: 2, note: "Only simple spots, ink pools in the open ground and stiffens it" },
      { process: "embroidery", rating: 3, note: "Workable on denser grounds, but the open areas will not hold the stitch" },
      { process: "applique", rating: 3, note: "Usable for edge trim, bind the motif so it does not distort" },
      { process: "dtg", rating: 1, note: "Not viable, there is no continuous surface for the water-based ink to sit on" },
    ],
  },
};
