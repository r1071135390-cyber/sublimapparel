// 2026-12-04 (R147): long-form guide copy for the 10 polyester-led fabrics
// assigned to batch B4. These entries live in fabric-data.ts and already
// carry characteristics, best-for lists, care notes and FAQs, but the three
// fields the detail template renders (FABRIC GUIDE sections, the sublimation
// suitability answer, and the print-process rating table) were never
// populated, so those pages shipped thin.

import type { FabricEnrichment } from "./fabric-enrichment";

export const fabricEnrichmentB4: Record<string, FabricEnrichment> = {
  "single-jersey": {
    sections: [
      {
        heading: "Weight selection and sheerness",
        body: "Single jersey is knitted from finer yarns than standard jersey, which is what keeps it cool and drapey against the skin. At 120 gsm the fabric carries visible sheerness, especially in light colours, and is normally used for linings, base layers and layering pieces where another shell sits behind it. Buyers who need opacity from 140 to 160 gsm get the same fine hand with a much more solid appearance on the body.",
      },
      {
        heading: "Why it takes dye-sublimation cleanly",
        body: "The 100% polyester construction is what makes this our default lightweight sublimation substrate. Dispersed dye converts to gas under heat and bonds with the polymer chains inside each fibre, so the graphic becomes part of the fabric rather than a film laid on top. The fine single-knit face produces especially vivid results because that smooth surface takes the transfer evenly, and the slight mechanical stretch in the knit lets the print move with the body.",
      },
      {
        heading: "How it behaves after washing",
        body: "Polyester single jersey has almost no shrinkage, so garment sizing stays stable across repeated laundering, and the fine knit does not sag at the shoulder or hem the way a lighter cotton jersey does. Skip fabric softener, which leaves a residue that reduces wicking and breathability, and wash cold to protect the print surface. Tumble drying on low is acceptable, but hang drying keeps the fine hand smooth and avoids any heat-driven distortion of the drape. Over time the surface picks up a faint peach-skin softness that most buyers prefer.",
      },
      {
        heading: "Where single jersey is the right call",
        body: "We build most of our lightweight summer programs on this fabric: tees, tanks, promotional shirts and performance base layers. Because it runs 150 to 180 cm wide, panel cutting is efficient and offcuts stay low on simple body panels. It is the wrong choice for outerwear, for anything that needs structure, or for garments that must stay fully opaque without a lining underneath. For a retail line, the 120 gsm end serves as a sampling fabric and the 160 gsm end as the sellable weight.",
      },
    ],
    sublimationSuitability:
      "Yes. 100% polyester single jersey is one of our strongest dye-sublimation substrates. The fine single-knit face accepts dispersed dye at the molecular level, so prints stay vivid and never crack or peel. DTF is the fallback when you need short runs, heavy white coverage or a small placement on a dark colour.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, the fine single-knit face takes dye evenly and prints edge to edge" },
      { process: "dtf", rating: 4, note: "Works well for small placements and short runs on dark colourways and panels" },
      { process: "screen-print", rating: 3, note: "Usable on solid colour, but needs underbase and gives thinner coverage on darks" },
      { process: "dtg", rating: 2, note: "Water-based ink sits on the surface, so it adds little over sublimation here" },
      { process: "embroidery", rating: 3, note: "Lightweight face offers little support for dense fill, so keep stitch density moderate" },
    ],
  },
  "double-knit": {
    sections: [
      {
        heading: "Two layers knitted into one fabric",
        body: "Double knit is two layers of jersey knitted together as a single fabric, so the yarn is effectively doubled at every point of the surface. At 220 to 320 gsm that construction produces a thick, stable knit that holds a silhouette without any interfacing, fusible or canvas backing. Both faces are smooth, which means you can print the inside or the outside without changing the decoration plan, and the fabric stays fully opaque in every colour we stock.",
      },
      {
        heading: "Sublimation on a dense double knit",
        body: "The 100% polyester base accepts dispersed dye at the molecular level, so sublimation produces a print that is part of the fabric. It will not crack or peel even at 320 gsm, because there is no separate film to fail. The heavier construction holds more dye in the cloth than a 140 gsm jersey and reads deeper on the finished panel, while the smooth face keeps the edges of the graphic crisp and the surface matte.",
      },
      {
        heading: "Dresses, jackets and co-ord sets",
        body: "We build knit dresses, A-line and pencil skirts, unlined knit jackets, structured tops and co-ord sets on this fabric. At 220 gsm it drapes with a softer fall for fitted dresses, while 280 to 320 gsm gives the body and shoulder definition that a structured jacket needs. Buyers often choose it specifically to avoid interlining, which cuts sewing time and removes the bubbling and print-through that lined garments develop over the life of the garment.",
      },
      {
        heading: "Care and shape retention",
        body: "Polyester double knit holds its dimensions well, but the heavy structure means it can crease where it is folded, so garments are washed cold and dried flat or on a hanger. Iron on low if a seam needs pressing, and never apply heat directly over a printed panel, because a pressed print on a dense knit can flatten permanently. Fabric softener is unnecessary and leaves a residue that dulls the surface over time. Store knits on a wide hanger to avoid a permanent shoulder crease.",
      },
    ],
    sublimationSuitability:
      "Yes. 100% polyester double knit takes dye-sublimation cleanly, and the 220 to 320 gsm construction reads deeper than a single jersey. DTF is the alternative when you need heavy white coverage on dark colourways or very short runs. Screen print works for solid-colour logos, but the dense double layer makes plastisol build up.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, deep colour saturation and no cracking over the heavy knit" },
      { process: "dtf", rating: 4, note: "Good for dark colourways where a white underbase under the artwork is needed" },
      { process: "screen-print", rating: 3, note: "Bold logos only, plastisol builds up on the dense double layer and stiffens it" },
      { process: "heat-transfer", rating: 3, note: "Fine for names and numbers on small areas, less suited to full panels" },
      { process: "embroidery", rating: 4, note: "The dense structure supports full fill and large stitch counts without distortion" },
      { process: "dtg", rating: 2, note: "Water-based ink lies on the surface with little benefit over sublimation here" },
    ],
  },
  "spandex-80-20": {
    sections: [
      {
        heading: "Choosing between 8% and 20% elastane",
        body: "At 20% spandex this blend sits well above the 8% used in standard poly-spandex, and that difference separates a comfortable fitted top from a true compression garment. The polyester carries the print and the elastane carries the recovery, so the fabric pulls back into shape after every stretch instead of bagging at the knee or elbow. Use 92/8 for everyday fitted tees and 80/20 when the garment has to hold tight through high-intensity movement.",
      },
      {
        heading: "Sublimation through heavy stretch",
        body: "Polyester remains the dominant fibre, so dispersed dye bonds with the polymer chains inside the fibre and the print becomes permanent at the molecular level. Because the colour is inside the yarn rather than on the surface, it stretches with the fabric instead of cracking when the garment is pulled. Saturated colour holds better on this blend than a lightly pigmented cotton print, and the graphic stays soft against the skin under compression.",
      },
      {
        heading: "Cutting patterns for four-way stretch",
        body: "Four-way stretch changes how you cut it. Patterns need to be cut with the stretch running around the body, and the width of 150 cm means body panels are usually split into two pieces rather than closed on the fold. Seams need a stretch stitch or overlock to stay flat under tension, and the cut pieces should be relaxed for an hour before sewing so the elastic memory is not locked permanently into the seam.",
      },
      {
        heading: "Protecting the elastane in the blend",
        body: "Spandex is the part of the blend to protect. Heat from the tumble dryer breaks down the elastane, which is why we specify hang drying, and fabric softener leaves a film that reduces the wicking performance of the whole garment. Wash cold and gentle with like colours, and never press directly on a printed panel, since high heat distorts both the print and the recovery of the fibre. Compression pieces that are dried hot repeatedly will loosen and stay loose.",
      },
    ],
    sublimationSuitability:
      "Yes. The 80% polyester carries the dye-sublimation chemistry, so prints bond inside the fibre and survive the highest stretch levels without cracking. DTF is the alternative for short runs, small placements or heavy white coverage on dark colours. Screen print is not recommended, since the elastane stretch makes an ink film prone to splitting.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, the print sits inside the fibre and stretches without cracking" },
      { process: "dtf", rating: 4, note: "Workable for small placements, though the film can bridge when the fabric stretches" },
      { process: "screen-print", rating: 2, note: "Ink film tends to split along stretch lines under repeated flexing and washing" },
      { process: "heat-transfer", rating: 3, note: "Useful for names and numbers, but the edges lift with heavy stretching" },
      { process: "dtg", rating: 2, note: "Water-based pigment sits on top and dries out on an elastic surface" },
      { process: "embroidery", rating: 4, note: "A stable under-stitch backing keeps dense fill from distorting the stretch panel" },
    ],
  },
  "waffle": {
    sections: [
      {
        heading: "How the grid traps warm air",
        body: "Waffle knit is built around a grid of small cells, and the trapped air inside those cells does the insulating work. That gives a warmth level closer to a light fleece while weighing far less and staying far more breathable, because air moves out through the channels as you sweat. It is why waffle has been the standard for thermal underwear and henley shirts for decades, and why it never feels itchy against the skin. Unlike fleece, the channels do not mat down, so the insulation survives repeated washing.",
      },
      {
        heading: "Sublimation through an open texture",
        body: "The polyester base takes dispersed dye at the molecular level, so a sublimated print is part of the fabric and cannot crack or peel. Expect the grid to read through the graphic: solid fills pick up the texture as a subtle play of light and shadow rather than a flat colour field. Photographic and gradient designs work well because the cells break up tonal steps, and the print stays vivid through repeated washing.",
      },
      {
        heading: "Weight and layering strategy",
        body: "At 180 to 240 gsm, waffle sits between a mid-weight jersey and a mid-layer fleece. The lighter end works as a base layer under heavier garments and the heavier end works as a shirt on its own for transitional weather. We build thermal sets, henley shirts, long-sleeve casual tops and lightweight layering pieces on it, and the width of 150 to 180 cm keeps panel cutting efficient. For colder base layers, buyers usually ask for a brushed reverse, which adds warmth without adding weight.",
      },
      {
        heading: "Care and what softener does",
        body: "Polyester waffle is easier to care for than cotton thermal, because it does not shrink and it dries fast. Wash cold and gentle, skip fabric softener, which fills the cells and blocks the airflow the construction depends on, and tumble dry on low or hang dry. Repeated laundering softens the peaks of the grid slightly without flattening the structure, so the hand stays consistent over the life of the garment.",
      },
    ],
    sublimationSuitability:
      "Yes. The polyester in our waffle knit accepts dye-sublimation cleanly, and the grid texture reads through the print as an intentional textured effect. DTF is the choice when you want a solid, opaque graphic instead of that textured look, or for dark colourways with heavy white coverage. Screen print suits bold flat logos.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, colour is permanent and the grid reads through the design" },
      { process: "dtf", rating: 4, note: "Better for solid, opaque coverage where you want the grid texture hidden" },
      { process: "screen-print", rating: 4, note: "Good for bold flat logos and spot colour work that tolerates the cell texture" },
      { process: "embroidery", rating: 3, note: "The open weave gives little support, so keep stitch density and coverage light" },
      { process: "heat-transfer", rating: 3, note: "Works on flat areas between cells, though the transfer edges soften over time" },
      { process: "dtg", rating: 2, note: "Water-based pigment pools in the cells and dries unevenly across the texture" },
    ],
  },
  "brushed-poly": {
    sections: [
      {
        heading: "What the brushing actually changes",
        body: "The face of brushed poly is put through a mechanical raising process that lifts the polyester fibres into a fine sueded pile, roughly the feel of peach skin. That pile is what makes the fabric warm and soft against the skin, and it is also why it behaves differently from cotton flannel: the raised fibres compress and recover instead of felting, so the hand stays smooth and the fabric does not shrink.",
      },
      {
        heading: "Sublimation under a brushed pile",
        body: "The fibre underneath is still 100% polyester, so dispersed dye bonds with the polymer chains and the print becomes permanent within the yarn. The brushed pile softens the edge definition of the graphic, so fine line work and small type read slightly less crisp than on a flat jersey. For that reason most buyers on this fabric go with bolder artwork, repeating patterns, or photographic imagery that suits a diffused surface.",
      },
      {
        heading: "Building flannel-style shirts on it",
        body: "We build flannel-style button-up shirts, lined jackets and vests, and pajama sets on brushed poly. It gives the look and warmth of cotton flannel with better washability, no shrinkage and a far more printable surface. Pattern work is straightforward, because the fabric behaves like a stable woven, so standard shirt blocks, collar stands and plackets cut and sew cleanly without the distortion a loosely knitted fabric would give. It also holds a pressed crease longer than cotton.",
      },
      {
        heading: "Care and how the surface wears",
        body: "Wash cold and gentle, tumble dry low or hang dry, and never bleach, since the raised pile can be damaged by harsh chemistry. Iron on low with a cloth barrier if a panel needs pressing. The one characteristic to plan around is that the brushed face flattens where it is repeatedly compressed, so pocket welts and heavy plackets will show a slightly shinier patch over time. That flattened area still takes dye, so it will not be visible in the print.",
      },
    ],
    sublimationSuitability:
      "Yes. 100% polyester brushed fabric takes dye-sublimation cleanly, and the print stays vivid after washing because the colour is inside the fibre. The brushed pile softens edge definition, so bold artwork reproduces best. DTF is the alternative when you need sharp small type or heavy white coverage on dark colourways.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, the vivid colour survives repeated washing without cracking or peeling" },
      { process: "dtf", rating: 4, note: "Best for sharp small type, since the film sits above the brushed pile" },
      { process: "screen-print", rating: 4, note: "Good for bold spot-colour logos and heavy chest graphics on flat panels" },
      { process: "embroidery", rating: 3, note: "The raised pile gives soft definition but little structural support beneath it" },
      { process: "dtg", rating: 2, note: "Water-based pigment sinks into the pile unevenly and dries down a matte shade" },
      { process: "heat-transfer", rating: 3, note: "Acceptable for names and numbers, but not the right choice for detailed graphics" },
    ],
  },
  "scuba": {
    sections: [
      {
        heading: "Why scuba holds a silhouette",
        body: "Scuba is a dense double knit with roughly 5% spandex added for shape retention, and it came out of wetsuit lining construction before fashion adopted it. The dense knit holds a curved silhouette on its own, so a fitted dress or a peplum top needs no interfacing, fusible or canvas, which is the main reason designers reach for it. At 250 to 350 gsm it has real body and a smooth, almost rubbery surface that resists creasing.",
      },
      {
        heading: "Sublimation on a dense, smooth face",
        body: "The polyester in the blend accepts dispersed dye at the molecular level, and because the surface is smooth and dense the transfer produces clean edges and strong saturation. The print is part of the fabric, so a bodycon dress that stretches across the body does not crack the graphic the way a surface-applied film would. It is also the natural choice for all-over prints, because the garment is cut from panels and the print is applied before sewing.",
      },
      {
        heading: "Cutting and sewing bodycon pieces",
        body: "Because the fabric is only 150 cm wide, most bodycon pieces are cut as multiple panels, and any seam that crosses a print has to be planned rather than discovered at the fitting. Aligning a repeating print across those panels takes extra pattern work, so we recommend a centred motif on a single front panel or a design that reads as a repeat. The 5% elastane also means panels should be relaxed before sewing, otherwise the elastic memory is locked into the seam.",
      },
      {
        heading: "Care and heat sensitivity",
        body: "Hang drying is the safe instruction for scuba, since heat and tumbling can distort a knit this dense. Wash cold and gentle, and if pressing is needed keep the iron on low with a cloth barrier over the surface. Bleach will dull the surface and weaken the elastane, and elastic recovery declines with repeated high-heat exposure, so the garment should be washed cold and dried flat or on a hanger to keep its shape.",
      },
    ],
    sublimationSuitability:
      "Yes. 95% polyester makes scuba a reliable dye-sublimation substrate, and the dense smooth surface gives sharp edges and strong saturation. DTF is the alternative for dark colourways or short runs where a white underbase is needed. Screen print is workable for solid-colour logos, but the dense knit leaves a noticeably stiff hand.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, the dense smooth face gives sharp edges and strong colour" },
      { process: "dtf", rating: 4, note: "Good for dark colourways and short runs that need a white underbase" },
      { process: "screen-print", rating: 3, note: "Bold logos only, the ink sits stiff on the dense knit surface" },
      { process: "heat-transfer", rating: 3, note: "Fine for names and numbers, since the dense knit takes the heat well" },
      { process: "dtg", rating: 2, note: "Water-based pigment spreads on the smooth dense surface rather than bonding in" },
      { process: "embroidery", rating: 3, note: "The dense fabric supports the fill well, though the stretch complicates placement" },
    ],
  },
  "performance-mesh": {
    sections: [
      {
        heading: "How the mesh moves sweat",
        body: "Performance mesh is a lightweight polyester knit with small, uniform perforations and a moisture-wicking finish that pulls sweat away from the skin and spreads it across the panel to evaporate. At 120 to 160 gsm it is one of the lightest substrates we run, and the hole structure is what creates the airflow. The holes are small and dense enough that the fabric stays opaque in normal wear, so it works as a face fabric, not only as an overlay.",
      },
      {
        heading: "Sublimation across perforated mesh",
        body: "Polyester fibres accept dispersed dye at the molecular level, so a sublimated graphic becomes part of the fabric and survives a high-output training schedule without cracking. The perforations break up the print slightly and add texture, but they do not distort artwork because the holes are regular and closely spaced. Colour saturation stays high because the transfer reaches the fibre around each opening rather than sitting on a flat film.",
      },
      {
        heading: "Where performance mesh is used",
        body: "Competitive team jerseys, running and cycling tops, racing singlets and high-intensity training wear are the standard programs on this fabric. The width of 150 to 180 cm gives full-body panels in most cases, so panel count stays low and seam placement can follow the pattern. For race kits we often combine the mesh with a solid polyester panel at the shoulder or side, so the print carries the sponsor artwork while the mesh handles ventilation.",
      },
      {
        heading: "Care and print durability",
        body: "Fabric softener is the enemy of this fabric: it collects in the perforations and blocks the wicking path the whole construction depends on. Wash cold and gentle, hang dry rather than tumble hot, and never iron directly on the print. Because the fabric is light and the structure is open, it also dries quickly, which matters for programs that are laundered and worn the same day. Sublimated artwork on this fabric has no film to crack, so print durability is effectively unlimited.",
      },
    ],
    sublimationSuitability:
      "Yes. 100% polyester performance mesh is a standard dye-sublimation substrate, with vivid colour that stays permanent through washing and sweat. DTF is the alternative for dark colourways or small placements that need a white underbase. Screen print is workable for flat spot-colour logos, but the ink sits on the surface and blocks airflow.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, the colour is permanent and the perforations texture the graphic" },
      { process: "dtf", rating: 4, note: "Good for dark colourways, though the film bridges the small perforations slightly" },
      { process: "screen-print", rating: 3, note: "Flat spot-colour logos only, because the ink blocks airflow where it sits" },
      { process: "embroidery", rating: 3, note: "The open structure gives poor stitch support, so keep the design small and tight" },
      { process: "heat-transfer", rating: 3, note: "Usable for names and numbers, though the film closes the holes underneath" },
      { process: "dtg", rating: 2, note: "Water-based pigment dots the open structure and then dries unevenly across it" },
    ],
  },
  "polar-anti-pill": {
    sections: [
      {
        heading: "What the anti-pill finish changes",
        body: "Regular fleece develops pills because loose surface fibres work their way out and tangle under friction. The anti-pill finish bonds those loose fibres into the pile so they cannot migrate, which is why this fleece stays smooth through 50 or more wash cycles while a conventional fleece often starts balling after 10 to 20. The hand is soft and the surface stays matte, so the fabric reads as a technical mid-layer rather than a casual sweatshirt fleece.",
      },
      {
        heading: "Sublimation on a raised fleece pile",
        body: "The fleece is 100% polyester, so dispersed dye bonds with the fibre at the molecular level and the print never cracks or peels. What changes is edge definition: the raised pile diffuses the transfer slightly, so fine type and sharp vector edges come out softer than on a flat jersey. Bold graphics, tonal patterns and photographic imagery reproduce well, and the colour stays stable because the dye is locked inside the fibre.",
      },
      {
        heading: "Building outdoor layers on it",
        body: "We build outdoor and technical jackets, premium hoodies and zip-ups, mid-layer pullovers, and hunting and fishing apparel on this fleece. At 220 to 320 gsm it carries enough loft to work as a standalone mid-layer in transitional conditions and as a warm layer under a shell in cold weather. Fleece panels also take embroidery cleanly, which is why branded chest logos are usually embroidered rather than printed on this fabric.",
      },
      {
        heading: "Care and what high heat does",
        body: "Tumble drying on low is fine; high heat is what flattens the pile and permanently reduces the loft. Wash cold and gentle, avoid fabric softener, and never press directly on a print. The one point to plan around is that the surface compresses where it is stressed, so heavy zips and pocket welts can leave a flatter patch that shows on a mid-weight fleece but far less on the heavier end of the range. Store fleece folded rather than on a wire hanger, which marks the pile.",
      },
    ],
    sublimationSuitability:
      "Yes. 100% polyester anti-pill fleece takes dye-sublimation cleanly, and the print is permanent rather than a film sitting on the pile. Expect slightly soft edge definition because the raised surface diffuses the transfer. DTF is the alternative for sharp small type or heavy white coverage, and embroidery is usually the better choice for chest logos.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, permanent colour with slightly softer edges thanks to the pile" },
      { process: "dtf", rating: 4, note: "Better for sharp small type, since the film sits above the pile surface" },
      { process: "screen-print", rating: 4, note: "Standard for bold chest logos and large back graphics on the fleece face" },
      { process: "embroidery", rating: 4, note: "Preferred for chest logos, where the raised pile hides the topstitching well" },
      { process: "dtg", rating: 2, note: "Water-based pigment sits on the pile surface and dries a flat matte" },
      { process: "heat-transfer", rating: 3, note: "Works for names and numbers, though the pressure flattens the pile underneath" },
    ],
  },
  "mesh-net": {
    sections: [
      {
        heading: "How far the openings go",
        body: "Mesh net is the most open structure in our mesh range, with clearly visible holes rather than the fine perforations of bird-eye or performance mesh. At 60 to 100 gsm it is the lightest fabric we carry. That openness means it is fully transparent, so it is never used as a standalone face fabric; it is a lining, an accent panel, or an overlay layered on top of a solid. The strand itself is a fine filament yarn, so the net stays soft against the skin.",
      },
      {
        heading: "Sublimation on a nearly open net",
        body: "The yarn itself is 100% polyester, so dispersed dye bonds with the fibre and the print is permanent at the molecular level. Because the surface is mostly hole, the graphic reads as colour on the strands rather than as a continuous field, which is the point of the fabric. The dye is still fully saturated and colourfast, and small repeated motifs read more clearly on net than large solid blocks.",
      },
      {
        heading: "Printing net as an accent layer",
        body: "Printing net works best when the artwork is designed for it. Repeat patterns, monograms, gradients and photographic crops that can be broken up by the openings all read better than a single large block, which fragments across the strands. For accent panels we usually print the net separately and sew it onto a base garment, and for overlay panels the artwork is placed so the underlying colour shows through the holes.",
      },
      {
        heading: "Handling and care",
        body: "At this weight the net is fragile, so handling is the main production consideration. It is cut with sharp knives to avoid snagging, and seams are often overlocked or bound with a narrow binding tape rather than conventional stitching. Hand wash or a gentle cycle with no softener, hang dry rather than machine dry, and press only on low with a cloth barrier if a crease needs working out. Binding the raw edges also stops the open structure from unraveling in wear.",
      },
    ],
    sublimationSuitability:
      "Yes. 100% polyester net takes dye-sublimation cleanly, and the colour is fully saturated and permanent in the yarn. The artwork reads as colour on the strands, so repeats and motifs suit it better than large solid blocks. DTF is the alternative when you need an opaque graphic over a dark base or a firm panel edge.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, saturated colour that reads clearly across the open net strands" },
      { process: "dtf", rating: 4, note: "Possible, but the printed film bridges the openings and stiffens the net" },
      { process: "screen-print", rating: 3, note: "Flat spot-colour logos only, since the ink spans the holes and closes them" },
      { process: "heat-transfer", rating: 2, note: "The film bridges the openings, so only very small placements will work" },
      { process: "dtg", rating: 2, note: "Water-based pigment drops between the strands and never reaches a full coverage" },
      { process: "embroidery", rating: 3, note: "There is no surface to hold the stitch, so keep designs very small" },
    ],
  },
  "stretch-lace": {
    sections: [
      {
        heading: "How the lace is built",
        body: "Stretch lace is a decorative openwork knit reinforced with 10% spandex, so the motifs have both the stretch and the recovery to sit against the body without gapping or bagging. At 100 to 140 gsm it is very light, and the soft yarn construction is designed so the edges do not scratch against skin. The elastic content is what allows a bodysuit or lingerie piece to be cut close to the body and still return to its original form after wear.",
      },
      {
        heading: "Sublimation on decorative openwork",
        body: "The polyester base accepts dispersed dye at the molecular level, so the print is fixed inside the fibre and survives washing without fading or cracking. What that means visually is that the colour lands on the lace itself, which is how custom patterns, colour-matched trims and branded panels are produced on this fabric. The openwork breaks the artwork into the shape of the motifs, so fine repeating patterns read better than large solid fields.",
      },
      {
        heading: "Cutting and sewing stretch lace",
        body: "Stretch lace is normally cut on the straight grain, which is not an option in a garment that has to stretch around the body. Panels are cut so the lace runs around the circumference, and the width of 150 cm usually means the garment is built from two or more panels. Seams need a stretch stitch and a bias binding, and the panels should be relaxed before sewing so the elastic recovery is not baked into the seam.",
      },
      {
        heading: "Care and colour behaviour",
        body: "Hand wash cold and lay flat to dry. Never wring the fabric; roll it in a towel and press the water out instead, because twisting a stretch knit hard enough to squeeze will distort the motifs permanently. Iron on low with a cloth barrier. Bleach and high heat both damage the elastane, and once the spandex is compromised the lace stops recovering and sags after the first wash. Sublimated colour does not fade with this, since it is fixed inside the fibre.",
      },
    ],
    sublimationSuitability:
      "Yes. 90% polyester makes stretch lace a reliable dye-sublimation substrate, with permanent colour that survives washing and does not crack with the stretch. DTF is the alternative for small placements or dark colourways needing white coverage. Screen print is not recommended, because the ink sits on the surface and blocks the openwork.",
    processCompatibility: [
      { process: "sublimation", rating: 5, note: "Default process, permanent colour that survives the stretch and washing of the lace" },
      { process: "dtf", rating: 4, note: "Works for small placements, though the printed film stiffens the openwork underneath" },
      { process: "screen-print", rating: 2, note: "Ink spans the openwork and closes the lace, so it is not recommended" },
      { process: "heat-transfer", rating: 3, note: "Fine for names on solid trim panels, not across the lace motifs" },
      { process: "dtg", rating: 2, note: "Water-based pigment bleeds into the gaps and dries unevenly across the motifs" },
      { process: "embroidery", rating: 3, note: "Lace gives no stitch support, so keep the design small and tightly packed" },
    ],
  },
};
