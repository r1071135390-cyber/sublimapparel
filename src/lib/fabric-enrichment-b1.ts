// 2026-12-04 (R147): long-form enrichment for the first block of the 40
// fabrics that live in fabric-data.ts (the polyester, mesh, fleece, blend and
// banner substrates). Those entries carry `sections`, `sublimationSuitability`
// and `processCompatibility` fields that the /fabric/[slug]/ template already
// renders, but the fields were never populated, so those pages shipped with no
// fabric guide, no "can I sublimation-print on this?" answer and no
// per-process rating table.
//
// Facts here are drawn from the matching entry in fabric-data.ts (comp, gsm,
// spec, use, printMethods, characteristics, faq) plus general textile
// knowledge. Nothing contradicts the source catalogue.

import type { FabricEnrichment } from "./fabric-enrichment";

export const fabricEnrichmentB1: Record<string, FabricEnrichment> = {
  "polyester-jersey": {
    sections: [
      {
        heading: "Construction, weight and hand",
        body: "Polyester jersey is a smooth single knit, and ours is supplied 150-180cm wide so most tee and jersey blocks can be cut from one length. Stock weight is 110-160 gsm, the range most brands settle on: light enough for summer tees, dense enough to hold a seam. The hand is soft and the surface carries no pile or brushed texture, so nothing interrupts a print. Recovery is one-way, around 5-10%, which suits a relaxed tee but not a fitted cut.",
      },
      {
        heading: "Why it takes dye-sublimation cleanly",
        body: "Because the fiber is 100% polyester, dispersed dye goes into the polymer rather than sitting on the surface. Under heat and pressure the dye becomes part of the filament, so the graphic stretches, breathes and washes with the garment instead of cracking or peeling. Practically that means we can run edge-to-edge all-over prints across a full jersey panel, including the back yoke and sleeves, with no white border and no blank areas. color reproduction is the strongest of any substrate we run.",
      },
      {
        heading: "Choosing the right weight",
        body: "Weight selection is the decision that matters most here. 110-140 gsm suits summer tees, running tops and anything worn next to the skin, because it moves with body heat and dries fast. 150-160 gsm is the standard for t-shirts and team jerseys: still soft, but opaque enough and structured enough to hold a number or a sponsor block without the graphic reading through the back. Above 160 gsm we move to premium streetwear and layering pieces.",
      },
      {
        heading: "Washing, print durability and handling",
        body: "Care is simple because there is no cotton content to shrink. Machine wash cold with like colors, tumble dry low or hang dry, and skip bleach and fabric softeners, which dull the hand and leave residue in the knit. Never iron directly on a printed panel; use a cloth barrier at low heat. Because the dye sits inside the fiber, print durability is measured in years of wear rather than in wash cycles, and printed colors stay on a par with the base fabric.",
      },
    ],
    sublimationSuitability:
      "Yes. Polyester accepts dispersed dye at the molecular level, so dye-sublimation is our default process on this fabric and gives the sharpest, most permanent result of any option. DTF is the alternative when a design needs dark-heavy coverage, very short runs, or a substrate change mid-program, and screen print suits bold spot-color logos.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Production-grade default for this knit, dye bonds inside the fiber for edge-to-edge color" },
      { process: "dtf", rating: 4, note: "Reliable fallback for dark-heavy artwork and short runs where ink coverage matters" },
      { process: "screen-print", rating: 4, note: "Crisp spot-color logos on the smooth face, limited to about twelve screens" },
      { process: "embroidery", rating: 4, note: "Clean on the smooth knit, logos above 5 cm distort the fine yarn" },
      { process: "heat-transfer", rating: 3, note: "Usable for simple one-color transfers, though edges can curl on larger panels" },
      { process: "dtg", rating: 2, note: "Poor pigment pick-up on this synthetic fiber, only suits simple light artwork" },
    ],
  },

  "bird-eye-mesh": {
    sections: [
      {
        heading: "How the bird-eye knit is built",
        body: "Bird-eye mesh is knitted with a tiny, perfectly regular perforation that repeats across the face, and that small hole size is what separates it from open sports mesh. Our stock runs 130-180 gsm on a 150-180cm width, so it cuts into full jersey or singlet bodies without piecing. Despite the perforations the fabric is opaque in normal wear. Held against a strong light you can pick out faint dots, but it reads as a solid cloth, and slight mechanical stretch comes from the knit structure itself.",
      },
      {
        heading: "Sublimation behavior on the mesh face",
        body: "The yarn knit around each perforation is smooth and unbroken, and that continuous surface is what accepts dispersed dye. Sublimation therefore gives a full-color graphic with clean detail and no ink bridging, and because the dye enters the filament the print keeps its color after the mesh has been washed and pulled a dozen times. For a panel that has to stay light and ventilated, this is the combination we recommend most often to buyers running team kit.",
      },
      {
        heading: "Moisture management in hot conditions",
        body: "Perforated construction moves sweat off the skin and lets it evaporate instead of trapping it, which is why bird-eye is the default for training and match kit in warm climates. At 130-180 gsm the fabric is light enough to run in, and the open structure cools faster than a solid jersey of the same weight. Fabric softener is the enemy here: it leaves a film in the holes and blocks the airflow the whole construction depends on.",
      },
      {
        heading: "Placement, finishing and garment use",
        body: "Print across the whole torso panel if you want an all-over look, but keep fine lettering away from the seam allowances where the holes open up. The mesh is normally cut and sewn with a flatlock or coverstitch on the body and bound or self-fabric at the armholes. For production we run sublimation as the default and DTF when the design needs heavier coverage or a spot color added to a sublimated panel.",
      },
    ],
    sublimationSuitability:
      "Yes. The polyester in bird-eye mesh takes dispersed dye cleanly on the smooth face around each perforation, and the print stays part of the fiber through repeated washing. DTF is the alternative for heavier coverage or spot colors, and screen print is used for simple high-opacity logos on the chest.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for this mesh, dye reaches the yarn knit around every single perforation" },
      { process: "dtf", rating: 4, note: "Useful when the artwork needs heavier ink coverage or added spot colors" },
      { process: "screen-print", rating: 3, note: "Plastisol bridges the small holes, so keep the artwork simple and open" },
      { process: "embroidery", rating: 2, note: "Stitching bridges the perforations and drifts, so keep to solid panel areas" },
      { process: "heat-transfer", rating: 3, note: "Fine for simple transfers, but watch the edge curl on larger panels" },
      { process: "dtg", rating: 2, note: "Pigment sits on the surface, with low detail and poor wash fastness" },
    ],
  },

  "poly-spandex-stretch": {
    sections: [
      {
        heading: "Blend construction and stretch behavior",
        body: "This is a 92% polyester, 8% spandex knit supplied at 160-220 gsm on a 150cm width, and the four-way stretch comes from the elastane content rather than from the weave. In practice it extends roughly 60-80% across the width and 30-40% along the length, then returns to its original measurements without bagging at the seams. That recovery is the reason the fabric holds its shape through a full season of wear and repeated washing.",
      },
      {
        heading: "Why sublimation suits this blend",
        body: "Sublimation works on the polyester share of the blend, which is 92% of the fiber, so the graphic reads almost as strongly as it does on a solid polyester. More important, the print is inside the filament rather than on top, which means it stretches and recovers with the fabric instead of cracking the way plastisol does on spandex. If a garment uses panels cut from the same roll, the print will not distort across the seams.",
      },
      {
        heading: "Elastane limits on heat and chemicals",
        body: "Spandex is the part of this fabric to handle carefully. Sustained high heat relaxes and weakens the elastane, so we avoid hot pressing and recommend cold washes with no bleach and no softener. Hang drying is the safest option. Spandex also holds odour and picks up body oils more readily than polyester alone, so for compression pieces worn against skin we specify a higher gsm and recommend a lined or garment-dyed finish.",
      },
      {
        heading: "Cut-and-sew and sizing notes",
        body: "Because the fabric grows under stretch, panels should be cut true to size or with a slight negative ease so the finished garment measures correctly on the body. Compression tops are usually cut on the grain with gusseted underarms and flatlock seams to keep the print continuous across the torso. For base layers a lighter 160 gsm works, while 220 gsm suits pieces that need to hold shape through repeated movement.",
      },
    ],
    sublimationSuitability:
      "Yes, with one caveat. The 92% polyester content accepts dispersed dye, so sublimation produces vivid prints that stretch with the garment and will not crack. The 8% spandex takes dye only faintly, which keeps colors true. DTF is the alternative for dark-heavy artwork, and screen print is not recommended on stretch panels because plastisol cracks.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for this blend, dye sits inside the fiber and survives stretch" },
      { process: "dtf", rating: 4, note: "Reliable for dark-heavy designs since the transfer film stretches with the panel" },
      { process: "screen-print", rating: 2, note: "Plastisol cracks as the panel stretches, so limit to small static artwork" },
      { process: "embroidery", rating: 4, note: "Holds well on the dense knit, keep stitch density moderate to avoid puckering" },
      { process: "heat-transfer", rating: 3, note: "Works for simple transfers, though vinyl stiffens the stretch in the panel" },
      { process: "dtg", rating: 2, note: "Poor pigment uptake on this synthetic fiber, so not a production-grade option" },
    ],
  },
  "polar-fleece": {
    sections: [
      {
        heading: "Two-sided brushed construction",
        body: "Polar fleece is a heavy polyester knit brushed on both faces to raise a deep, lofty pile, and ours runs 200-300 gsm on a 150-180cm width. The brushed surface traps air in the loft, which is where the warmth comes from, and that loft is what makes fleece feel bulkier than french terry at a comparable weight. Because both faces are brushed, panel and lining choices stay flexible, and the same roll can serve hoodies, jackets and blankets.",
      },
      {
        heading: "How sublimation reads on brushed pile",
        body: "Sublimation works on fleece because the base fiber is 100% polyester, but the result is not the same as a print on smooth jersey. The dye penetrates into the brushed pile rather than stopping at the surface, so edges look softer and slightly diffused. That is the character of the fabric, not a defect, and many buyers prefer it for hoodies because the graphic appears woven into the texture. When you need crisp fine text, DTF is the better route.",
      },
      {
        heading: "Warmth, weight and pilling",
        body: "Fleece delivers more warmth per gram than wool and dries faster, which is why it is the default for cold-weather casual and team wear. The main durability issue is pilling in high-friction zones such as underarm and cuff areas. We supply an anti-pill finish on request, which forms a fiber film that reduces fuzzing. High tumble heat flattens the pile permanently, so cold washes and low drying are the care instructions we send out.",
      },
      {
        heading: "Print placement and garment application",
        body: "Decide early whether the graphic goes on the face or the back, because the brushed face reads as the print surface while the other side is reserved for lining or self-fabric. For hoodies and zip-ups, a center-front sublimation panel covers the chest without fighting the pile texture. Screen print and embroidery still have a place on fleece for small chest logos and numerals, but the pile should be brushed flat before the screen is made.",
      },
    ],
    sublimationSuitability:
      "Yes. The 100% polyester base accepts dispersed dye, and on the brushed pile the print integrates into the texture with a soft, diffused edge. Sublimation is our default for fleece panels and hoodies. Use DTF instead when the design carries fine text or hard edges that must stay crisp, and screen print for simple high-opacity chest logos.",
    processCompatibility: [
      { process: "sublimation", rating: 4, note: "Works on the polyester base, edges read softer through the brushed pile" },
      { process: "dtf", rating: 5, note: "Production-grade default here, the film holds sharp detail over the brushed nap" },
      { process: "screen-print", rating: 4, note: "Fine for chest logos, brush the pile flat before making the screen" },
      { process: "embroidery", rating: 5, note: "Reliable on fleece, a dense underlay keeps the pile from crushing under thread" },
      { process: "heat-transfer", rating: 3, note: "Simple transfers only, the film stiffens the brushed surface where it sits" },
      { process: "dtg", rating: 2, note: "Pigment sits on the nap rather than the fiber and washes out quickly" },
    ],
  },

  "nylon-spandex": {
    sections: [
      {
        heading: "Where nylon differs from polyester",
        body: "Nylon is a polyamide, not a polyester, and the chemistry matters for printing. Polyamide has a lower affinity for dispersed dye, so heat-set results are less saturated and less predictable than on polyester, and the workable heat window is narrower. Our stock is 75-85% nylon with 15-25% spandex at 150-220 gsm on a 150cm width. The fabric itself is excellent: a silky cool-touch hand, strong recovery, and better handling of salt water and chlorine than any polyester blend.",
      },
      {
        heading: "Stretch, recovery and body contour",
        body: "Four-way stretch across both axes is what lets swim and yoga pieces move without binding. The spandex content supplies the recoil, so a fitted garment returns to its original shape rather than going baggy at the seat and knee. Nylon also has a lower modulus than polyester, which is why the hand feels fluid rather than stiff, and why it drapes against the body in a way that reads as second skin.",
      },
      {
        heading: "Swimwear chemical exposure",
        body: "Pool chlorine and salt are what actually kill swim fabric, not the print. The nylon amide backbone tolerates both better than polyester does, which is why competitive swimwear is specified in nylon and not in poly-spandex. We still advise rinsing garments immediately after pool or sea use, and washing them without softener, since softener residue sits on the fiber and dulls both the color and the printed graphic over time. Both DTF and sublimation are tested on a sample before a swim program is approved.",
      },
      {
        heading: "Choosing the print process per color",
        body: "For light colors, sublimation is workable on nylon-spandex and gives a soft, integrated image. For dark or saturated designs, DTF is the reliable production choice, because it does not depend on the base color and puts no heat dwell on the elastane. Sublimation bonds the dye into the filament; DTF bonds a film to the face. Both survive pool exposure well enough for regular training cycles and for a full competitive season.",
      },
    ],
    sublimationSuitability:
      "Partially. Nylon accepts dispersed dye, but less strongly than polyester, so sublimation works on light colors with softer, less saturated results and a narrower heat window. For dark or strong colors use DTF, which is more reliable on this fabric. Screen print is not recommended on stretch panels because plastisol cracks.",
    processCompatibility: [
      { process: "dtf", rating: 5, note: "Production-grade default here, it needs no dye affinity and no heat dwell" },
      { process: "sublimation", rating: 3, note: "Light colors only, and both saturation and repeatability fall short of polyester" },
      { process: "screen-print", rating: 2, note: "Plastisol cracks once the panel stretches, so keep decoration to fixed panels" },
      { process: "heat-transfer", rating: 3, note: "Acceptable for simple one-color transfers, though the vinyl blocks drape and stretch" },
      { process: "embroidery", rating: 3, note: "Works on solid panels, fine fibers snag if the needle is dull" },
      { process: "dtg", rating: 1, note: "Not applicable here, synthetic fibers give water-based pigment nothing to bond to" },
    ],
  },

  "direct-print-fabric": {
    sections: [
      {
        heading: "What the coating changes",
        body: "Direct print fabric is a tightly woven 100% polyester base finished with an ink-receptive coating, and that coating is what makes the difference. Stock weight is 100-180 gsm on a 110-150cm width, and the cloth is noticeably stiffer than any apparel substrate we run because it is built to hold flat rather than to drape. The coating also gives the surface a degree of water and weather resistance, which is why the same roll works indoors and outdoors.",
      },
      {
        heading: "Direct print versus transfer sublimation",
        body: "Transfer sublimation prints onto paper first and then heat-presses that paper against the fabric, so the ink has to travel into the fiber. Direct print puts the image straight onto the coated face with an industrial inkjet head, so nothing has to migrate and the resolution is higher. The trade-off is that direct print only works on this coated construction, while transfer sublimation works on many substrates and gives a softer hand.",
      },
      {
        heading: "Outdoor durability and ink selection",
        body: "A flag that lives on a pole sees UV, wind and abrasive rubbing against the edge, so ink choice decides the lifespan. We use UV-resistant ink sets on outdoor programs and specify the heavier 180 gsm cloth where flags are flown permanently. color fastness on the coated face is excellent, but the print is still a surface deposit rather than an in-fiber dye, so expect it to last for seasons rather than for the life of the flag.",
      },
      {
        heading: "Signage and display production",
        body: "Most of this fabric goes into hand-held flags, vertical banner displays, trade show tablecloths and backdrops, pennants and bunting. We print the cloth before fabrication and then hem, pole-sleeve or finish it, so the artwork needs to allow 15-20mm for hems and any pole pocket. Store finished pieces rolled rather than folded, since a crease set into a coated cloth is difficult to remove and shows in the graphic under raking light.",
      },
    ],
    sublimationSuitability:
      "Yes. The polyester base accepts dispersed dye and the coating holds it at the surface, so transfer sublimation gives sharp edge-to-edge results. For flags and banners we default to direct print instead, which prints onto the coated face at higher resolution with no heat dwell. Use UV-resistant inks for anything left outdoors.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Transfer process works well, dye reaches the coated face with sharp edges" },
      { process: "direct-print", rating: 5, note: "Production-grade default for flags and banners, giving the highest resolution we run" },
      { process: "uv-print", rating: 4, note: "Good for signage and light boxes, but the gamut differs from dye-sub colors" },
      { process: "screen-print", rating: 3, note: "Plastisol bonds to the coating, but rules out fine detail and gradients" },
      { process: "dtf", rating: 2, note: "Transfer film needs heat dwell, and the coating softens under the press" },
      { process: "embroidery", rating: 1, note: "Not applicable on this coated woven face, it will not hold stitches" },
    ],
  },

  "poly-cotton-blend": {
    sections: [
      {
        heading: "Why the blend exists",
        body: "Poly-cotton is a 65% polyester, 35% cotton construction supplied at 180-220 gsm on a 150cm width, in woven or knit form depending on the end use. The polyester half brings wrinkle resistance, color retention and abrasion durability; the cotton half brings the hand and the breathability that pure polyester cannot match. That combination is why this fabric, rather than cotton jersey, ended up as the standard for polos, work shirts and school uniforms.",
      },
      {
        heading: "Printing on a two-fiber surface",
        body: "Decoration behaves differently on each fiber, and that is the working constraint when you plan a poly-cotton program. Screen print lays a film of plastisol over the surface and bridges both fibers without bonding into either, so it is the most predictable option. DTF behaves the same way and gives full color with no screen setup. DTG absorbs into the cotton fraction only, so coverage on the polyester fraction is thinner and the image reads flatter.",
      },
      {
        heading: "Shrinkage, color and care",
        body: "The cotton fraction is the part that moves in the wash, but the polyester content holds the weave together so dimensional stability stays good and a garment keeps its size through industrial laundering. Bright dye colors hold well, which matters for school and corporate programs where a fading uniform becomes a replacement problem. Machine wash warm, tumble dry low, and iron on medium heat, since high temperatures scorch cotton fibers.",
      },
      {
        heading: "Choosing decoration per application",
        body: "For a polo, most buyers put an embroidered logo on the chest and a screen-printed number or back graphic on the body, which keeps the decoration crisp and repeatable across sizes. For work shirts and coveralls, screen print handles large areas at low cost per piece. Where the program needs photographic images in many colors, DTF is the right call. Uniforms also benefit from the fact that this fabric needs no ironing to look presentable.",
      },
    ],
    sublimationSuitability:
      "Not for sublimation. The 35% cotton content rejects disperse dye, and on a blend the ink transfers to the polyester fraction only, giving a patchy, weak result with a visible hand difference. Use DTF as the most versatile option across both fiber types, screen print for spot-color workwear graphics, DTG for cotton-forward designs, and embroidery for premium logos.",
    processCompatibility: [
      { process: "screen-print", rating: 5, note: "Production-grade default here, the ink film bridges both fiber types without bleeding" },
      { process: "embroidery", rating: 5, note: "Best for polo and uniform logos, the weave holds stitches without distortion" },
      { process: "dtf", rating: 5, note: "Most versatile here, one transfer covers both fiber types in full color" },
      { process: "dtg", rating: 4, note: "Pigment bonds to the cotton fraction, so coverage thins on the polyester" },
      { process: "heat-transfer", rating: 3, note: "Simple transfers work, although the vinyl sits heavy on a soft knit" },
      { process: "sublimation", rating: 1, note: "Not applicable, the cotton fraction rejects disperse dye and the result is patchy" },
    ],
  },
  "french-terry": {
    sections: [
      {
        heading: "Face and back construction",
        body: "French terry is a knit with two distinct surfaces: a smooth, flat face on the outside and small loops on the inside. Our stock runs 220-320 gsm on a 150-180cm width, which places it between jersey and fleece in both weight and warmth. The flat face is what gets printed and what you see, while the loops provide the insulation and the soft feel against the skin. That two-sided build is also what gives it a clean silhouette.",
      },
      {
        heading: "Printing on the smooth face",
        body: "The flat face is smooth enough to take dye-sublimation cleanly, so we can run all-over graphics across a hoodie body, sleeve or jogger panel with no risk of the ink sitting on a texture. Because the print is inside the fiber it survives the repeated washing that streetwear hoodies get. DTF is our second choice for heavier artwork, and screen print still works well for small chest graphics where the ink build is thin.",
      },
      {
        heading: "French terry against fleece",
        body: "French terry and fleece are often quoted at similar weights, but they behave differently. Fleece is brushed on both sides into a fuzzy loft; terry keeps its loops. That means terry is lighter on the body, more breathable and better for transitional weather, while fleece is warmer and better for deep winter. It also means terry holds a cleaner drape for relaxed and oversized fits, which is why it dominates the streetwear hoodie and jogger market.",
      },
      {
        heading: "Garment construction and shrinkage",
        body: "Most of what we cut from this fabric is a pullover hoodie, a zip-up, a jogger or a sweat short, usually with a matching rib cuff and hem. The loops are the element to watch in the wash: fabric softener flattens them, and heat can shrink them unevenly, so we specify cold gentle cycles and low tumble. Plan for a slightly larger block if you want the garment to keep its shape through repeated washing.",
      },
    ],
    sublimationSuitability:
      "Yes. The polyester version takes dispersed dye cleanly on its smooth face, and sublimation is the process we use for all-over hoodie bodies and joggers. DTF is the alternative for heavier coverage or fine text, screen print for simple spot-color chest graphics, and embroidery for premium logos. The poly-cotton version is not sublimation-friendly.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for all-over hoodie bodies, the dye integrates into the flat face" },
      { process: "dtf", rating: 5, note: "Production-grade alternative, holds detail on heavy artwork and on added spot colors" },
      { process: "screen-print", rating: 4, note: "Good for chest graphics, keep the ink build thin to stay soft" },
      { process: "embroidery", rating: 5, note: "Classic for hoodie logos, and the flat face holds dense stitching without puckering" },
      { process: "dtg", rating: 3, note: "Pigment bonds into the cotton fraction, so coverage is thinner on polyester" },
      { process: "heat-transfer", rating: 3, note: "Simple transfers only, the vinyl stiffens the drape of a relaxed hoodie" },
    ],
  },

  "polyester-compression": {
    sections: [
      {
        heading: "Interlock construction and opacity",
        body: "This is a 100% polyester interlock at 200-260 gsm on a 150cm width. Interlock means the knit is built with two opposing faces knitted together, so the fabric has no separate back loop pile and no brushed surface. That construction is what gives compression fabric its opacity: stretched over the body it stays fully opaque, with none of the see-through quality that makes lighter jersey unusable for compression cuts, which is where most teams first go wrong.",
      },
      {
        heading: "Why the print stays crisp",
        body: "Because the surface is dense and smooth, dye-sublimation produces noticeably sharper edges here than on fleece or terry, where the pile softens the graphic. The dye is fixed inside the polyester filament, so there is no film to crack when the panel is pulled, and the print survives the constant flexing that compression wear puts through a garment in a single training session. Full-opacity base colors also mean no white line where panels are joined.",
      },
      {
        heading: "Compression without elastane",
        body: "Compression here comes from the tight knit and the garment engineering, not from spandex. The polyester itself has enough elasticity to pull the fabric back against the body, so you get a supportive feel without the heat sensitivity of an elastane blend. It also means the print cannot be damaged by the temperatures that degrade spandex, and the fabric stays stable through repeated stretching and washing in a way a poly-spandex panel will not.",
      },
      {
        heading: "Garment use and care",
        body: "We cut this into compression tops and long sleeves, base layers and thermal underwear, triathlon and cycling suits, and grappling or MMA wear that has to survive abrasion. Wash cold on a gentle cycle with no softener, since softener leaves a film that reduces wicking, and hang dry to protect the structure. Do not iron the printed panels directly. Panels are usually flatlocked at the side seams so the graphic runs continuously around the torso.",
      },
    ],
    sublimationSuitability:
      "Yes. It is 100% polyester, so dispersed dye is fully accepted and sublimation is our default process for all-over compression panels, with sharper edge definition than on any pile fabric. DTF is the alternative for dark-heavy artwork or spot colors. Screen print is workable for simple graphics but the print is less flexible than the panel.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Production-grade default here, and the sharpest edges of any substrate we print" },
      { process: "dtf", rating: 4, note: "Strong alternative where the artwork is dark-heavy or needs added spot colors" },
      { process: "screen-print", rating: 3, note: "Plastisol sits stiff on the panel, so restrict to simple bold graphics" },
      { process: "embroidery", rating: 3, note: "Workable on the dense knit, keep stitch density low to limit pucker" },
      { process: "heat-transfer", rating: 3, note: "Simple transfers only, the applied film reduces stretch across the whole panel" },
      { process: "dtg", rating: 1, note: "Not applicable on this synthetic fiber, pigment has no cellulose to bond into" },
    ],
  },

  "microfiber-peach": {
    sections: [
      {
        heading: "Microfiber and the sueded finish",
        body: "Microfiber peach skin is a 100% polyester microfiber woven at 80-130 gsm on a 150-180cm width, with a brushed sueded finish on the face. The filaments are finer than silk, and raising them into a nap gives the fabric its characteristic soft, slightly fuzzy hand. It is the lightest substrate in our standard range, which is exactly why it works for linings and accessories where weight and comfort matter more than structure.",
      },
      {
        heading: "Print resolution on microfiber",
        body: "The micro-fine filaments give this fabric an unusually high print resolution, which is why scarves and sleepwear printed here come out looking photographic. Dispersed dye penetrates the individual fibers rather than sitting on the nap, so colors are deep and saturated and the graphic survives washing without cracking. Because the nap is so fine it barely softens an edge, so type and line work stay legible where the same artwork would diffuse on fleece.",
      },
      {
        heading: "Lightweight handling and translucency",
        body: "At 80-130 gsm this is a lining-weight cloth. It drapes close to the body, moves without resistance and dries quickly, which suits sleepwear and lightweight fashion pieces. The trade-off is translucency: in white or pale shades it is slightly sheer when held to light, so for a standalone scarf or panel we suggest a darker base color or a doubled layer, and for lining use it works without any concern.",
      },
      {
        heading: "Applications and handling",
        body: "Custom printed scarves, pajama sets, jacket linings and lightweight fashion pieces are what we run on this fabric. Because the material is so fine, handle it gently: hand wash or use a gentle cycle, never wring it, roll it in a towel and dry it flat or on a hanger away from direct sun. Iron on low with a cloth barrier, since the sueded nap marks easily under pressure, and the nap takes a while to recover.",
      },
    ],
    sublimationSuitability:
      "Yes, and it is the process we run by default on this fabric. The 100% polyester microfiber accepts dispersed dye exceptionally well and gives the sharpest, most saturated results we can produce. DTF is the alternative when a design needs heavier coverage, and screen print or embroidery suit simple logo work, though the fine nap takes ink unevenly.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default for this fabric, and the finest substrate we print for sharpness" },
      { process: "dtf", rating: 4, note: "Good alternative when the artwork needs heavier ink coverage on dark bases" },
      { process: "heat-transfer", rating: 4, note: "Strong for simple transfers, the vinyl bonds well to the tight weave" },
      { process: "screen-print", rating: 3, note: "Ink sits on the nap and looks uneven, keep graphics small and flat" },
      { process: "embroidery", rating: 3, note: "Fine for small logos, use a light stabilizer behind the fine sueded nap" },
      { process: "dtg", rating: 1, note: "Not applicable, the synthetic microfiber gives water-based pigment nothing to bond into" },
    ],
  },
};