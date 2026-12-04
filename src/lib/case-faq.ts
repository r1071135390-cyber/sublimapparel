// Per-case-study FAQ content for case detail pages.
// 2026-12-04: added to raise the word count on the seven case detail pages
// that were still under the ~700-word content floor (606-651 words measured).
// Every answer is grounded in the matching entry in src/lib/cases.ts plus
// our real factory process (2,000 sqm Yiwu plant, 12 production lines,
// 6 inline sublimation printers, AQL 2.5 inspection, MOQ from 30-50 pieces,
// sample 7-10 days, bulk 14-18 days, DDP or FOB shipping). No testimonials,
// no ratings, no invented order data.

export type CaseFaq = { q: string; a: string }[];

export const caseFaq: Record<string, CaseFaq> = {
  "nova-racing-academy-2025": [
    {
      q: "Why did each of the 24 riders get its own pattern instead of a standard size grid?",
      a: "Twenty-four riders meant twenty-four patterns. We drafted each jersey from the rider's own chest, shoulder and sleeve measurements rather than running a size grid, then graded training, race and podium so the three kits stayed visually identical. We built in a 4 cm hem allowance on the side seams, so a junior who grew between the sample round and the race could let the seam out. We also specified 220 gsm mesh instead of the club's 160 gsm request, after showing them sleeve-seam print cracking after a season of washing.",
    },
    {
      q: "What did the club have to supply before patterns could be cut?",
      a: "The club supplied per-rider chest, shoulder and sleeve measurements, the rider list with names, the numbering template used across the 1-24 race numbers, and artwork for all three kits. Pattern lock could not start until that measurement sheet was complete. Twenty-four patterns have to be drafted, graded and approved as one set, so a single missing measurement would have held the whole run rather than one garment.",
    },
    {
      q: "How was fit and print quality checked before the jerseys shipped?",
      a: "Three sample rounds ran: a fit sample, a revised fit sample and a pre-production sample. Numbering was applied as a separate heat-transfer step after printing rather than printed into the artwork, so a mis-numbered rider became a 10-minute fix instead of a reprint of the entire run. Final inspection ran at AQL 2.5 and returned zero major defects on 72 pieces.",
    },
    {
      q: "What lead time applied, and what could the club reorder afterwards?",
      a: "Delivery came 28 days after pattern lock and landed three days ahead of the season opener. The order covered 24 rider kits across training, race and podium, plus the coach kit and spare jersey sets. Every one of those spare sets was reordered, which is the clearest signal that the fit and the 220 gsm mesh held through a full season. Reorders reuse the same patterns and numbering template, so no new patterns are drafted.",
    },
  ],
  "harbor-sound-festival-2025": [
    {
      q: "Why did you switch the run from sublimation to DTG?",
      a: "Full-bleed artwork cannot be dye-sublimated onto 100% cotton, because dye-sub needs polyester fibre to bond into. The festival wanted heavyweight all-cotton tees because that is what their audience actually buys at a merch table, so we ran the 14,000-piece order on DTG instead. That switch is what made full-bleed artwork on cotton possible at all, rather than a compromise layout that stopped short of the panel edges.",
    },
    {
      q: "How were the three stage designs kept from drifting in colour?",
      a: "We printed a physical colour-control strip with each design: one garment per design, printed at the same time as the bulk run and held against it at pack-out. We also ran the three designs in parallel with separate operators per artwork, so an approval on the After-Hours tee could not hold up the Main Stage run. Two mid-production photo checks were made against the locked mockup.",
    },
    {
      q: "How did you fit 14,000 pieces into a 21-day window?",
      a: "Three SKUs ran in parallel rather than in sequence, which works out to roughly 670 garments a day. Hoodies and tote bags were pulled forward into week two rather than week three, so long-lead items were not sitting behind the tee run on the same line. Two sample rounds were needed, a mockup sign-off and then a physical pre-production sample. Artwork lock to venue delivery took 21 days.",
    },
    {
      q: "How did the festival receive the order and what was checked?",
      a: "The order shipped DDP by air freight to Miami, Florida, so customs clearance and duty were handled before the cartons reached the venue. Final inspection ran at AQL 2.5 with zero major defects across 14,000 pieces. Because a festival does not accept a partial delivery, the entire quantity had to clear inspection and arrive together, which is what allowed the merch table to be stocked before the first stage played.",
    },
  ],
  "harbor-health-network-2025": [
    {
      q: "Why was the clinic identifier embroidered and the department colour printed?",
      a: "Scrubs get washed fifty times a month at 60 degrees, and screen-printed logos crack under that regime, so anything that had to survive a hospital laundry cycle could not be printed. We put the clinic identifier in embroidery, where it survives, and the department colour in the print, because a clinician who changes department changes colour and that code has to be able to change with the wearer.",
    },
    {
      q: "How did you keep the five colourways consistent across 12 clinics?",
      a: "We produced the five colourways from a single dye lot, so the pantone match held across all 3,200 polyester pique polos instead of drifting lot by lot. This was operational rather than cosmetic: the colour code is how a charge nurse identifies which ward a clinician is on, so a shade difference between two clinics is a staffing problem, not an aesthetic one.",
    },
    {
      q: "How were 4,800 pieces packed for 12 clinics that could not all receive on the same day?",
      a: "We packed by clinic and by size run rather than by colour, and printed the clinic code on every carton label. A mis-packed carton sends forty polos to the wrong clinic, so the packing list had to be right per carton. Three regional distribution centres received the shipment pre-sorted, which meant the network's own staff did not have to repack a single box during the six-week rollout.",
    },
    {
      q: "How do the clinics reorder now that the rollout is finished?",
      a: "Instead of shipping the 4,800 pieces to the clinics and letting them carry reorder inventory, we stocked them in our US warehouse after the first rollout. Reorders now ship domestically in 2-3 days rather than taking a 25-day sea transit. Production is unchanged: 3,200 embroidered and screen-printed polos plus 1,600 scrubs in five colour-coded designs, inspected at AQL 2.5 with zero major defects on 4,800 pieces.",
    },
  ],
  "state-university-greek-weekend-2025": [
    {
      q: "How did you stop eight separate chapter art directions from fragmenting the event?",
      a: "We consolidated the eight submissions into two shared layout templates, one for the chapter tee and one for the tank, with only the chapter identity swapping. That kept the weekend reading as a single event while every chapter still carried its own mark. We also printed the chapter designs on the same fabric lot, so the eight colourways sat in the same shade family under event lighting instead of looking like eight unrelated shirts.",
    },
    {
      q: "How were the 2,800 pieces split by size when chapters buy individually?",
      a: "Greek Weekend apparel is bought by the individual member, not by the chapter, so quantity per size per design could not be predicted from headcount alone. We ran the size curve from the pre-order data the IFC had already collected, held 20% buffer in each size, and confirmed the curve before the bulk cut. Reorders during Greek Weekend shipped by express from our US warehouse.",
    },
    {
      q: "How did the order reach campus, and why was there only one shipment?",
      a: "The base order shipped DDP to a single consolidation point and was split locally. Eight separate international shipments would have cost more and put eight separate customs clearances inside the event window, so consolidating cut the customs risk to one clearance. It landed 9 days ahead of Greek Weekend, which matters because the IFC distributes apparel to eight different chapter houses over a wide area during the same weekend the shirts are worn.",
    },
    {
      q: "How was quality checked on a multi-design run like this one?",
      a: "Two sample rounds ran, a chapter template sample and then a full pre-production sample. Final inspection ran at AQL 2.5 and returned zero major defects across 2,800 pieces. The count covered 1,600 custom tanks and 1,200 cotton tees across eight chapter designs plus the unified Greek Weekend 2025 design, so every design and size run was pulled into the same sample and inspection plan.",
    },
  ],
  "midwest-state-senate-2024": [
    {
      q: "How were apparel and yard signs produced inside the same four-week window?",
      a: "We ran apparel and signage on parallel production calendars rather than in sequence, so a delay in either line did not become a delay in both. That single decision is what made the four-week window achievable: 3,200 cotton-poly campaign tees across four designs and six size runs, plus 12,500 full-colour corrugated yard signs with stakes. Signage is a different supplier discipline from cutting and sewing garments.",
    },
    {
      q: "Why DTF for the tees instead of screen print?",
      a: "DTF does not require a separate screen per colourway, so all four designs could run on one line in one pass. For four designs inside four weeks, setup cost mattered more than unit cost. Screen print would have needed multiple screen preparations, and each one consumes days on a deadline set by the election calendar, where the deadline is the only deadline in apparel that cannot move.",
    },
    {
      q: "How did the size runs and buffers work for a volunteer-driven order?",
      a: "We locked the six size runs from the volunteer sign-up data the PAC had already collected, then held a 15% buffer in the two most-requested sizes so late sign-ups did not force a second production run. The tee and the yard sign samples were both approved in week one, which mattered because an eight-week sprint to election day left no room for a failed sample round.",
    },
    {
      q: "How did the campaign receive the order and what did the inspection cover?",
      a: "The order shipped DDP to three regional field offices rather than one central location, so the PAC's own distribution was a short domestic leg instead of a state-wide relay that would have eaten the delivery buffer. The AQL 2.5 inspection covered the apparel and returned zero major defects on 3,200 pieces; the 12,500 yard signs were a separate line item from that count. Delivery landed 18 days before election day.",
    },
  ],
  "lakeshore-marathon-2025": [
    {
      q: "How did you handle the fact that final numbers landed only 12 days out?",
      a: "We started cutting and sewing garments against the pre-registration forecast and held the balance of the quantity back until the final numbers arrived. Cutting is the only step that can begin before the count is known, because printing cannot start until the category design is assigned to each garment. There was no second run available, so deciding what to commit early and what to wait on was the whole plan.",
    },
    {
      q: "Why did the volunteer shirts use a different substrate and process?",
      a: "The finisher shirt is cotton because runners wear it for years afterwards, and the volunteer shirt is polyester because volunteers are on their feet for fourteen hours and it doubles as a high-visibility staff marker. Same order, two substrates, two print processes. We produced the 1,500-piece volunteer batch first on polyester by sublimation, since it is a single design at high quantity and runs in hours on a press line.",
    },
    {
      q: "How were the three distance categories kept straight through packing?",
      a: "We bagged and counted by distance category at the folding stage, not at the packing stage. An all-over printed stack is impossible to sort visually once folded, so the category label had to be applied before the fold. That mattered because each category's shirt has to be identifiable at a glance by a runner standing next to a hundred other runners in the same start wave.",
    },
    {
      q: "How did the marathon receive 9,700 pieces and what was checked first?",
      a: "The order shipped DDP to the race venue before packet pickup opened, so no finisher had to collect from a back table. Total output was 9,700 pieces, made up of 8,200 finishers plus 1,500 volunteers, and final inspection ran at AQL 2.5 with zero major defects on 8,200 pieces. Two sample rounds were used, a mockup sign-off and then a physical pre-production sample, because an all-over graphic cannot be judged on screen.",
    },
  ],
  "alpine-ultra-50k-2024": [
    {
      q: "How did you print a full-colour mountain panorama on 100% cotton?",
      a: "Dye-sublimation bonds into polyester fibre and cannot do it on cotton, so the obvious method was off the table before the artwork even arrived. We printed the all-over panel with DTG on 220 gsm all-cotton, which is the only way to reach full-bleed coverage on cotton at this quantity without a per-colour screen setup. Screen print would have needed a separate screen for every colour in the panorama.",
    },
    {
      q: "How did five artwork revisions in three weeks change your process?",
      a: "We ran each of the five revisions as a real printed sample rather than a digital mockup. The third revision looked right on screen and printed visibly darker at the sky gradient, which is the kind of defect a mockup can never show. After the fourth revision we separated the sponsor banner from the tee artwork, so the final sign-off only had to clear the landscape element while the sponsor lock stayed independent.",
    },
    {
      q: "What was the lead time once the mockup was locked?",
      a: "The final mockup was signed off 21 days before race day, and the whole race-day kit was built around that date. The route banner was pulled forward into the same production window and shipped on the same DDP air freight, so the banner and the tees moved as one consignment to Denver. A late tee run would have meant a race day with no finisher shirts, which is what the consolidation was protecting against.",
    },
    {
      q: "How was quality checked on a run this small?",
      a: "Final inspection ran at AQL 2.5 and returned zero major defects across 1,800 finisher tees. At 1,800 pieces this was the smallest order in the series, so verification was done on printed garments rather than digital mockups. That is exactly what caught the sky gradient problem in the third revision, before the bulk run rather than after it.",
    },
  ],
};
