export const flooring = {
  seo: {
    title: "Flooring Estimating Services | Flooring Takeoff Services",
    description:
      "Flooring estimating services and flooring takeoff services for carpet, tile, wood, LVT, and base. Upload PDF finish plans for a free quote in 24 to 48 hours.",
    path: "/flooring-estimating-services/",
  },
  hero: {
    title: "Flooring Estimating Services for Carpet, Tile, Wood, and Vinyl",
    body: "Upload your architectural floor plans, room finish schedules, and specifications. We measure carpet, ceramic and porcelain tile, hardwood, LVT/LVP, resilient sheet goods, wall base, and transitions room by room, then deliver a quantity takeoff or priced estimate after you approve a free upfront quote.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround for most finish sets" },
      { value: "SF + SY + LF", label: "room area, yardage, boxes & trim" },
      { value: "50 states", label: "remote estimating with ZIP-code inputs" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Flooring Plans",
    secondaryCta: "Get a Free Flooring Quote",
    note: "Free quote before work starts. NDA on request. We estimate from drawings only and do not install, supply, test moisture, or refinish floors.",
  },
  finishSchedule: {
    title: "Start With the Finish Schedule: Room-by-Room Flooring Estimation",
    lead: "Accurate floor estimating starts by mapping room finish schedules, interior elevations, and stair details rather than applying one flat building square footage. Each finish code (CPT-1, CT-2, LVT-1, WD-1) carries distinct product dimensions, layout direction, waste factors, and wall-base or transition accessories.",
  },
  unitsAndMath: {
    title: "Square Feet, Square Yards, Boxes, and Linear Feet",
    intro:
      "We report every product in the exact procurement units used on vendor quotes (1 square yard = 9 square feet), keep net measured area separate from pattern or cut waste, and note whole-box rounding when manufacturer packaging coverage is provided.",
    columns: ["Unit", "Typical flooring use", "Notes on conversion & procurement"],
    rows: [
      ["SF (Square Feet)", "Tile, hardwood, engineered wood, LVT/LVP, VCT, sheet vinyl, underlayment", "Measured net per room before cut/pattern waste"],
      ["SY (Square Yards)", "Broadloom carpet and roll goods sold by the square yard", "SF divided by 9; roll width and seam notes documented"],
      ["LF (Linear Feet)", "Wall base (rubber, wood, tile), reducers, edge trims & transitions", "Measured along room perimeters and finish-change joints"],
      ["EA / Boxes / Planks", "Thresholds, stair treads/nosings, carpet tiles, boxed wood/tile", "Rounded to whole cartons only when box coverage is specified"],
    ],
    exampleTitle: "Illustrative Room-to-Yardage Example",
    exampleBody:
      "A rectangular room measuring 20 ft x 15 ft equals 300 SF net. Dividing by 9 converts that to 33.33 SY before waste. With an illustrative 10% allowance (+3.33 SY), the adjusted carpet quantity is 36.67 SY, while perimeter wall base stays on its own linear-foot line. Actual waste depends on roll width, pattern repeat, and room geometry.",
    prompt: "Need room-by-room finish quantities and base lengths before bid day?",
    cta: "Get a Flooring Takeoff Quote",
  },
  productAssemblies: {
    title: "How Different Flooring Systems Change Your Takeoff",
    intro: "We measure only the systems documented in your drawings and specs, separating soft, hard-surface, and trim assemblies.",
    groups: [
      {
        heading: "Broadloom Carpet & Carpet Tile (09 68 00)",
        body: "Broadloom yardage accounts for roll width, seam locations where drawn, pattern matching, and stairs; carpet tile converts room SF by tile size and directional layout, with cushion or tack strip listed separately.",
      },
      {
        heading: "Ceramic, Porcelain & Stone Tile (09 30 00)",
        body: "Quantifies tile dimensions, borders, diagonal or herringbone layout cuts, wall/cove tile base, and metal edge profiles; mortar and grout allowances are included only when the agreed scope calls for them.",
      },
      {
        heading: "Wood, Laminate & Resilient Flooring (09 64 00 / 09 65 00)",
        body: "Solid/engineered wood, laminate, LVT/LVP, sheet vinyl, VCT, rubber flooring, and specified epoxy/resinous coatings organized by product code, plank direction, underlayment, and reducer transitions.",
      },
      {
        heading: "Base, Transitions, Stairs & Prep Boundaries",
        body: "Rubber, wood, or tile wall base, saddles, stair nosings, treads, risers, and landings are measured separately from field SF. Surface patching, leveling, existing-floor removal, and moisture mitigation are included ONLY when documented in your specs or scope notes.",
      },
    ],
    csiColumns: ["CSI Division 09 section", "Flooring assemblies organized (per project spec)"],
    csiRows: [
      ["09 30 00 - Tiling", "Ceramic, porcelain, and natural stone tile, tile base, trims, and TCNA-referenced scope"],
      ["09 64 00 - Wood Flooring", "Solid hardwood, engineered wood strip/plank (09 64 29), and stair treads/risers"],
      ["09 65 00 - Resilient Flooring", "LVT/LVP, sheet vinyl, VCT, rubber flooring, and resilient wall base (09 65 13)"],
      ["09 68 00 - Carpeting", "Modular carpet tile (09 68 13) and broadloom sheet carpeting (09 68 16)"],
    ],
  },
  takeoffVsEstimateAndSoftware: {
    title: "Flooring Takeoff Services vs. Complete Estimates & Digital Workflow",
    columns: ["Feature", "Flooring Takeoff Services", "Complete Flooring Cost Estimate"],
    rows: [
      ["Room & finish quantities", "SF, SY, LF, EA, and boxes organized by room and finish code", "All takeoff quantities plus unit-cost extensions"],
      ["Material & labor pricing", "Excluded (ready for your supplier quotes and crew rates)", "ZIP-code benchmarks (RSMeans data / CostWorks) or your quotes"],
      ["Prep & waste transparency", "Waste, stairs, and specified prep shown on separate rows", "Complete material/labor splits + separate overhead and profit"],
    ],
    softwareNote:
      "What about flooring quote and estimate automation? We use Bluebeam Revu, PlanSwift, On-Screen Takeoff, and STACK to speed up digital measurement and unit conversion, then a second estimator verifies every finish schedule and detail by hand. Construction Estimations does not sell takeoff software or offer a self-service automated quote calculator.",
  },
  processAndDeliverables: {
    processTitle: "How Our Flooring Estimating Process Works",
    steps: [
      { title: "1. Submit plans & ZIP code", body: "Upload floor plans, finish schedules, specs, and due date for a free quote." },
      { title: "2. Room-by-room takeoff & pricing", body: "We measure each finish code, base, and stair detail and apply agreed pricing inputs." },
      { title: "3. Second-estimator check", body: "A senior estimator audits conversions and totals before delivering Excel, PDF, and markups." },
    ],
    sendTitle: "Documents Needed for a Flooring Estimate",
    sendItems: [
      "Architectural floor plans, flooring finish plans, and stair/threshold details (PDF or DWG)",
      "Room finish schedules, product specifications/dimensions, and addenda",
      "Project ZIP code, bid date, and any supplier quotes or labor rates to apply",
    ],
    receiveTitle: "What You Receive in Excel and PDF",
    receiveItems: [
      { title: "Itemized Excel & PDF estimate", body: "Room-by-room and product-by-product quantities with separate waste and overhead/profit lines." },
      { title: "Marked-up finish plans", body: "Color-coded PDF overlays confirming every room, transition, and linear base run measured." },
      { title: "Assumptions & exclusions log", body: "Written notes flagging missing finish codes, moisture/prep exclusions, and box-rounding assumptions." },
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "Flooring Pricing, Turnaround & 50-State Remote Coverage",
    columns: ["Quote factor", "Why it matters"],
    rows: [
      ["Total floor area & product count", "Multi-finish hospitality or healthcare floors take longer than single-finish shells"],
      ["Stairs, transitions & prep scope", "Detailed stair treads, borders, and leveling specs add line-item checks"],
      ["Schedule completeness", "Clear finish schedules prevent manual RFI assumptions"],
      ["Turnaround", "Most sets deliver in 24 to 48 hours; large or incomplete sets take longer"],
    ],
    coverageNote:
      "We serve flooring subcontractors, builders, and general contractors across all 50 states remotely using ZIP-code-based pricing.",
  },
  faq: {
    title: "Flooring Estimating FAQs",
    items: [
      {
        question: "What do flooring estimating services include?",
        answer:
          "You receive room-by-room quantities (SF, SY, LF, EA) by finish code, separate waste allowances, base and transition counts, marked-up PDF sheets, an editable Excel workbook, and written scope assumptions checked by a second estimator.",
      },
      {
        question: "What is the difference between flooring takeoff services and a complete flooring estimate?",
        answer:
          "Flooring takeoff services deliver measured quantities and unit conversions only so you can solicit vendor quotes. A complete flooring estimate adds ZIP-code material and crew labor pricing, stairs, prep lines when specified, and separate overhead and profit.",
      },
      {
        question: "How do you calculate flooring quantities in square feet and square yards?",
        answer:
          "We measure net room area in square feet and divide by 9 to report square yards where products like broadloom carpet are sold by the yard, keeping cut and pattern waste on a separate editable line.",
      },
      {
        question: "Do you include floor leveling, removal, and moisture mitigation?",
        answer:
          "Only when your plans, specifications, or scope notes explicitly call for them; otherwise we exclude unknown substrate prep and moisture mitigation rather than assuming slab condition from drawings alone.",
      },
      {
        question: "Can you estimate carpet tile, broadloom, tile, wood, and LVT separately?",
        answer:
          "Yes, every finish code in your room finish schedule is isolated into its own tab or section so carpet, porcelain tile, hardwood, LVT/LVP, sheet vinyl, and wall base never mix together.",
      },
      {
        question: "Do you install flooring or sell flooring quote automation software?",
        answer:
          "No, Construction Estimations estimates from project documents remotely and does not install, supply, refinish floors, test slab moisture, or sell automated estimating software.",
      },
      {
        question: "What drawings and specifications do you need for a flooring estimate?",
        answer:
          "Upload architectural floor plans, finish plans, room finish schedules, product dimensions, stair/threshold details, Division 09 specs, addenda, and your project ZIP code.",
      },
      {
        question: "How much does flooring estimation cost and how long does it take?",
        answer:
          "Every project receives a free upfront quote based on area, finish count, and schedule clarity (the completed estimate is paid). Most jobs deliver within 24 to 48 hours after quote approval.",
      },
    ],
  },
  finalCta: {
    title: "Upload Your Finish Plans for a Free Flooring Estimate Quote",
    body: "Send your floor plans, room finish schedules, and project ZIP code to Construction Estimations before bid day.",
    primaryCta: "Upload Flooring Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
