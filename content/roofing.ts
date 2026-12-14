export const roofing = {
  seo: {
    title: "Roofing Estimating Services | Commercial & Roof Takeoffs",
    description:
      "Roofing estimating services and takeoffs for commercial membranes, shingles, metal roofs, and coatings. Upload roof plans for a free quote in 24 to 48 hours.",
    path: "/roofing-estimating-services/",
  },
  hero: {
    title: "Roofing Estimating Services for Residential and Commercial Projects",
    body:
      "Construction Estimations provides remote roofing estimating services and digital roof takeoffs for roofing subcontractors, commercial roofing estimators, general contractors, builders, and material suppliers across all 50 US states. Upload your PDF roof plans, elevations, details, and Division 07 specifications to receive itemized roofing squares, flashing linear footage, insulation boards, and ZIP-code labor and material pricing.",
    primaryCta: "Upload Roof Plans for a Free Quote",
    secondaryCta: "Review Roofing Deliverables",
    note: "Free upfront scope quote before work begins. No roof installation, physical site inspections, drone flights, or public adjusting.",
    stats: [
      { value: "24 - 48 hrs", label: "Typical turnaround for most single-trade roofing scopes" },
      { value: "Div 07", label: "Steep-slope, single-ply membrane, metal, coating & flashing assemblies" },
      { value: "SQ / SF / LF", label: "Pitch-adjusted surface area, tapered polyiso & sheet metal trim" },
      { value: "All 50 States", label: "Remote plan-based estimating with ZIP-code cost benchmarks" },
    ],
  },
  overview: {
    title: "Digital Roof Measuring and Estimating Built From Your Plan Set",
    paragraphs: [
      "Accurate roofing bids depend on separating flat horizontal footprints from pitched roof facets, capturing multi-layer insulation and cover board thicknesses, and measuring every linear foot of parapet coping, valley metal, and curb flashing. Whether you need a quantity-only roofing takeoff for supplier quotes or a complete commercial roofing estimate with crew labor hours and local material rates, our estimators build clean, auditable spreadsheets directly from your construction documents.",
      "Our roof measuring services are performed 100% remotely from scaled PDF architectural drawings, structural roof framing plans, and manufacturer or project specifications. We never guess concealed moisture damage or unscheduled deck rot, and every takeoff clearly separates net measured roof area from system-specific lap, seam, starter, and cut waste allowances so your estimator stays in full control of bid margin.",
    ],
    links: [
      { label: "Gutter & Downspout Estimating", href: "/gutter-estimating-services/" },
      { label: "Waterproofing Estimating Services", href: "/waterproofing-estimating-services/" },
      { label: "Insulation Estimating Services", href: "/insulation-estimating-services/" },
    ],
  },
  systems: {
    title: "Roofing Systems and Assemblies We Quantify",
    intro:
      "We organize roofing takeoffs by building, roof level, slope condition, and assembly type so steep-slope, low-slope membrane, metal, and restoration scopes never blur together on your bid sheet.",
    groups: [
      {
        heading: "Steep-Slope Shingle, Tile & Slate Systems",
        body:
          "3-tab, architectural laminated, and designer asphalt shingles, synthetic or felt underlayments, self-adhered ice-and-water membrane at eaves and valleys, starter courses, hip and ridge cap shingles, woven or open metal valleys, drip edge, rake metal, ridge and off-ridge vents, pipe flashings, and clay tile, concrete tile, slate, or wood shake courses when detailed on plans.",
      },
      {
        heading: "Commercial Single-Ply, Mod-Bit & BUR",
        body:
          "TPO, PVC, and EPDM single-ply membranes (mechanically attached, induction-welded, fully adhered, or ballasted), SBS and APP modified bitumen base and cap sheets, and multi-ply built-up roofing (BUR). Takeoffs itemize membrane roll coverage, side and end lap allowances where specified, bonding adhesives, fastening plates and screws, termination bars, walk pads, and slip sheets.",
      },
      {
        heading: "Standing-Seam & Architectural Metal Roofing",
        body:
          "Architectural and structural standing-seam metal roof panels, exposed-fastener R-panel and corrugated metal roofs, high-temperature underlayments, concealed clips, bearing plates, Z-closures, foam eave and ridge closures, gable trim, ridge caps, snow retention rails where drawn, and custom brake-metal transitions.",
      },
      {
        heading: "Roof Insulation, Tapered Crickets & Cover Boards",
        body:
          "Flat base layers of polyisocyanurate (polyiso), XPS, EPS, or mineral wool roof board insulation, tapered polyiso slope systems and drainage saddles/crickets as detailed on roof drainage plans, high-density polyiso or gypsum-fiber cover boards, vapor retarders, wood nailers, and perimeter cant strips.",
      },
      {
        heading: "Sheet Metal Flashing, Parapets & Drainage",
        body:
          "Snap-on or cleat-mounted parapet wall copings, base flashings, counterflashings, reglets, gravel stops, scuppers, collector heads, primary and overflow roof drains, HVAC curb flashings, pitch pockets, pipe boots, expansion joint covers, roof hatches, smoke vents, and unit skylights.",
      },
      {
        heading: "Roof Coatings & Commercial Re-Roofing",
        body:
          "Silicone, acrylic, polyurethane, and elastomeric restoration systems for roof coating contractor estimates, measured by net surface SF, seam and penetration reinforcing fabric, primer coats, and specified gallon spread rates per 100 SF. For commercial re-roof estimates, tear-off squares and disposal allowances are itemized separately from recover boards, new membrane layers, and provisional deck repair allowances.",
      },
    ],
  },
  geometry: {
    title: "How Roof Pitch, Sloped Surface Area, and Roofing Squares Are Calculated",
    intro:
      "Architectural roof plans show horizontal plan dimensions, not true sloped surface area. Applying flat plan square footage directly to a pitched roof undercounts shingles, underlayment, and metal panels. Every steep-slope takeoff converts each facet by its drawn rise-over-run pitch multiplier before converting square feet into roofing squares (1 SQ = 100 SF of actual roof surface).",
    columns: ["Roof pitch (rise / 12\" run)", "Slope multiplier", "Plan footprint (SF)", "True sloped surface (SF / SQ)"],
    rows: [
      ["Flat / Low-slope (1/4\" per ft)", "1.000", "10,000 SF", "10,000 SF (100.00 SQ) net"],
      ["4 / 12 pitch", "1.054", "1,200 SF", "1,265 SF (12.65 SQ) net"],
      ["6 / 12 pitch", "1.118", "1,200 SF", "1,342 SF (13.42 SQ) net"],
      ["8 / 12 pitch", "1.202", "1,200 SF", "1,442 SF (14.42 SQ) net"],
      ["12 / 12 pitch", "1.414", "1,200 SF", "1,697 SF (16.97 SQ) net"],
    ],
    exampleTitle: "Worked Roofing Square Calculation (Illustrative)",
    exampleBody:
      "Pitch Factor = sqrt(12^2 + Rise^2) / 12. For a 6/12 roof facet measuring 1,200 SF in horizontal plan view, sqrt(144 + 36) / 12 = 13.4164 / 12 = 1.1180. Multiplying 1,200 SF x 1.1180 yields 1,341.6 SF (rounded to 1,342 SF), or 13.42 net roofing squares. Hip caps, ridge caps, starter strips, valley flashings, and cut or lap waste are listed on separate spreadsheet lines rather than hidden inside a single universal waste percentage, because a simple gable roof and a cut-up hip-and-valley roof require different waste factors.",
    prompt: "Bidding a commercial membrane roof, re-roof tear-off, or multi-pitched shingle package?",
    cta: "Get Your Free Roofing Quote",
  },
  comparison: {
    title: "Roofing Takeoff vs. Full Commercial or Residential Roofing Cost Estimate",
    intro:
      "Choose a quantity-only roofing takeoff when you want to apply your own distributor pricing and crew production rates, or request a complete cost estimate when you need material, labor, tear-off, and equipment benchmarks ready for bid review.",
    columns: ["Feature", "Roofing Takeoff Service", "Full Roofing Cost Estimate"],
    rows: [
      [
        "Primary purpose",
        "Verify net roof squares, insulation layers, flashings, and accessories for supplier quotes",
        "Establish complete material, crew labor, tear-off, hoisting, and bid pricing",
      ],
      [
        "Quantities included",
        "SQ, SF, LF, EA, board counts, and coating gallons (when spread rates are specified)",
        "All takeoff quantities plus unit cost extensions and assembly subtotals",
      ],
      [
        "Labor & equipment",
        "Excluded (quantities only)",
        "Included: tear-off and installation crew hours, local wage rates, crane/hoist & disposal allowances",
      ],
      [
        "Material pricing",
        "Excluded (ready for your roofing distributor quote)",
        "Included: ZIP-code benchmarked pricing via RSMeans data, CostWorks, or your vendor price list",
      ],
      [
        "Best fit for",
        "Roofing subcontractors with in-house pricing sheets and material suppliers",
        "Commercial roofing estimators, general contractors, developers, and budget reviews",
      ],
    ],
    links: [
      { label: "Construction Takeoff Services", href: "/construction-takeoff-services/" },
      { label: "Commercial Estimating Services", href: "/commercial-estimating-service/" },
      { label: "Residential Estimating Services", href: "/residential-estimating-services/" },
    ],
  },
  csiAndProjects: {
    csiTitle: "CSI MasterFormat Division 07 Roofing Scope Organization",
    csiIntro:
      "For commercial, institutional, and industrial bid packages, we structure line items by CSI MasterFormat Division 07 sections so your proposal aligns cleanly with general contractor bid forms and schedule-of-values breakdowns.",
    csiColumns: ["CSI Division 07 section", "Roofing assemblies & components itemized"],
    csiRows: [
      ["07 22 16 - Roof Board Insulation", "Flat and tapered polyiso, XPS/EPS boards, drainage crickets, high-density cover boards, vapor retarders"],
      ["07 31 13 / 07 32 00 - Shingles & Roof Tiles", "Architectural and 3-tab asphalt shingles, clay and concrete roof tiles, slate, underlayments, ice-and-water barrier"],
      ["07 41 13 - Metal Roof Panels", "Architectural and structural standing-seam panels, exposed-fastener metal panels, clips, closures, trims"],
      ["07 51 00 / 07 52 16 - BUR & Modified Bitumen", "Built-up bituminous plies, SBS and APP modified bitumen base and cap sheets, interply adhesives, surfacing"],
      ["07 53 23 / 07 54 19 / 07 54 23 - Single-Ply", "EPDM, PVC, and TPO membranes, mechanical plates/fasteners, bonding adhesives, seam tape, walk pads"],
      ["07 56 00 / 07 57 00 - Fluid-Applied & Coatings", "Silicone, acrylic, polyurethane, and elastomeric roof restoration coatings, primers, reinforcing fabric"],
      ["07 61 00 / 07 62 00 - Sheet Metal Flashing & Trim", "Parapet copings, counterflashings, reglets, gravel stops, valleys, drip edge, scuppers, collector heads"],
      ["07 71 00 / 07 72 00 - Roof Specialties & Accessories", "Manufactured roof expansion joints, equipment curbs, roof hatches, smoke vents, pipe portals, walkways"],
    ],
    projectsTitle: "Project Sectors and Insurance Xactimate Support",
    projectGroups: [
      {
        title: "Commercial, Retail, Healthcare & Multi-Family",
        body:
          "Office buildings, shopping centers, schools, hospitals, apartments, and mixed-use podium roofs requiring multi-level membrane, tapered polyiso, parapet coping, and RTU curb breakdowns.",
        href: "/commercial-estimating-service/",
        linkLabel: "Commercial Estimating Services",
      },
      {
        title: "Warehouses, Distribution & Industrial Facilities",
        body:
          "Large-footprint TPO, PVC, EPDM, standing-seam metal, commercial re-roof tear-offs, and fluid-applied roof coating estimates separated by roof bay, expansion joint, and crane staging zone.",
        href: "/industrial-estimating-services/",
        linkLabel: "Industrial Estimating Services",
      },
      {
        title: "Custom Homes, Subdivisions & Townhomes",
        body:
          "Single-family custom residences, production homebuilder plans, and multi-building townhome roofs with pitch-verified shingle, metal accent, underlayment, and ventilation counts.",
        href: "/residential-estimating-services/",
        linkLabel: "Residential Estimating Services",
      },
      {
        title: "Xactimate Formatting for Restoration Contractors",
        body:
          "When restoration or roofing contractors supply field measurements, photos, and scope notes, we can format repair or replacement estimates in Xactimate. We prepare contractor estimates only and do not perform physical storm inspections, legal advice, or licensed public claims adjusting.",
        href: "/xactimate-estimating-services/",
        linkLabel: "Xactimate Estimating Services",
      },
    ],
  },
  deliverablesAndProcess: {
    deliverablesTitle: "What You Receive and What to Send Us",
    deliverables: [
      {
        title: "Editable Excel Takeoff & Cost Workbook",
        body: "Itemized by building, roof area, and CSI Division 07 section with separate net quantities, waste/lap columns, unit costs, labor hours, and unlocked markup cells.",
      },
      {
        title: "Color-Coded PDF Roof Markup Drawings",
        body: "Visual takeoff overlays showing measured roof facets, pitch zones, tapered cricket areas, linear flashing runs, drains, scuppers, and curb counts for quick cross-checking.",
      },
      {
        title: "Basis of Estimate, Assumptions & Exclusions",
        body: "Clear written notes documenting specification references, fastener or lap assumptions, tear-off disposal allowances, and any incomplete details flagged for RFI.",
      },
      {
        title: "Drawings & Details to Upload",
        body: "Send scaled PDF roof plans, building elevations, wall/parapet/curb section details, Division 07 specs, addenda, project ZIP code, and your bid deadline. An NDA is available on request.",
      },
    ],
    processTitle: "Our 5-Step Roofing Takeoff & QA Workflow",
    steps: [
      "01. Plan, Detail & Spec Review: We check roof plans, elevations, drainage slopes, parapet details, Division 07 specs, and addenda to confirm full scope and upfront fee.",
      "02. Scale Calibration & Pitch Mapping: Using PlanSwift, Bluebeam Revu, On-Screen Takeoff, or STACK, we calibrate sheet scales and assign verified slope multipliers to every roof facet.",
      "03. Multi-Layer Assembly & Flashing Takeoff: Membrane/shingle squares, insulation layers, cover boards, copings, flashings, drains, curbs, and coatings are measured separately.",
      "04. ZIP-Code Pricing & Tear-Off Labor (Full Estimates): Material, crew production hours, tear-off/disposal, and hoisting lines are benchmarked with RSMeans data, CostWorks, or your vendor quotes.",
      "05. Second-Estimator Check & Incomplete-Plan Flags: A senior estimator audits pitch conversions, perimeter LF totals, and addenda. Where existing deck condition or tapered thickness is unconfirmed, we isolate a labeled allowance rather than guessing.",
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "Roofing Estimate Pricing and Turnaround",
    pricingIntro:
      "Every project starts with a free quote after we review your uploaded roof drawings. Estimate fees scale transparently with roof complexity and deliverable depth rather than a hidden percentage of your construction bid.",
    factors: [
      ["Single-trade turnaround", "Most residential and single-building commercial roofing takeoffs deliver within 24 to 48 hours."],
      ["Multi-building & campus sets", "Large industrial complexes, hospitals, or multi-phase re-roof packages receive a confirmed schedule upfront."],
      ["Scope & assembly complexity", "Simple gable shingle roofs price lower than multi-level tapered polyiso, parapet metal, and tear-off assemblies."],
      ["Takeoff-only vs. priced estimate", "Order a material quantity takeoff alone or add ZIP-code labor, equipment, and material cost pricing."],
    ],
    pricingHref: "/pricing/",
    pricingLinkLabel: "View Estimating Pricing & Monthly Packages",
    coverageTitle: "Remote Roofing Estimators Serving All 50 States",
    coverageBody:
      "Our remote roofing estimators support contractors and builders nationwide, adjusting labor rates, regional material benchmarks, and specified wind-uplift, snow, or hail assembly requirements to your project ZIP code and contract drawings.",
  },
  faq: {
    title: "Roofing Estimating Services FAQs",
    items: [
      {
        question: "What is included in your roofing estimating services?",
        answer:
          "Our roofing estimating services include digital plan review, pitch-adjusted roof area takeoffs in squares and square feet, insulation and cover board counts, linear footage for flashings and parapet copings, drain and curb penetration counts, color-coded PDF markups, an editable Excel workbook, and written scope assumptions. Full cost estimates also include ZIP-code material pricing, crew labor hours, tear-off and disposal lines, and equipment allowances.",
      },
      {
        question: "What is the difference between a roofing takeoff and a commercial roofing estimate?",
        answer:
          "A roofing takeoff provides measured material quantities only (roofing squares, board counts, linear feet of flashing, drains, curbs, and coating gallons) so you can apply your own supplier quotes and labor rates. A commercial roofing estimate adds localized unit material costs, tear-off and installation labor hours, hoisting or disposal equipment allowances, and editable overhead and profit columns.",
      },
      {
        question: "Which commercial and steep-slope roofing systems do you estimate?",
        answer:
          "We estimate TPO, PVC, and EPDM single-ply membranes, SBS and APP modified bitumen, built-up roofing (BUR), architectural and structural standing-seam metal, exposed-fastener metal panels, 3-tab and architectural asphalt shingles, clay and concrete tile, slate, wood shakes, tapered polyiso insulation, fluid-applied roof coatings, and Division 07 sheet metal flashings.",
      },
      {
        question: "Do you handle roof coating contractor estimates and commercial re-roof estimates?",
        answer:
          "Yes. For roof coating contractor estimates, we measure net roof surface area, seam and penetration reinforcing fabric, primer coats, and theoretical gallons based on the spread rate in the specification or product data sheet. For commercial re-roof estimates, we separate existing roof tear-off and disposal from recover boards, new insulation and membrane assemblies, curb modifications, and clearly labeled provisional deck repair allowances.",
      },
      {
        question: "How do your roof measuring services calculate sloped roof areas without a site visit or drone?",
        answer:
          "We measure horizontal plan footprints from scaled PDF roof plans and verify roof slopes from architectural elevations and structural sections. Each facet is multiplied by its exact geometric pitch factor (sqrt(12^2 + Rise^2) / 12) and divided by 100 to convert square feet into roofing squares. We perform remote plan-based takeoffs only and do not conduct physical roof climbs, moisture scans, or drone flights.",
      },
      {
        question: "How do you handle waste percentages, membrane laps, and hidden deck damage?",
        answer:
          "We keep net measured roof surface area separate from cut waste, starter courses, hip/ridge caps, and specified membrane side/end laps so every allowance is transparent and editable in Excel. Because drawings cannot reveal concealed wet insulation or rotten decking on an existing building, we never guess hidden damage and instead list deck or nailer replacement only when specified or as a clearly labeled unit-price allowance.",
      },
      {
        question: "What drawings and details are needed to start a roofing takeoff?",
        answer:
          "Send scaled PDF roof plans, exterior elevations showing pitch, roof and parapet section details, Division 07 specifications, any issued addenda, the project ZIP code, and your bid due date. For re-roofing or coating bids without full architectural drawings, dimensioned roof sketches, core/assembly notes, and specification sheets can also be reviewed for a custom quote.",
      },
      {
        question: "How fast is turnaround, and can you provide a same day roof estimate?",
        answer:
          "Most single-trade residential and commercial roofing takeoffs and estimates are delivered within 24 to 48 hours after quote approval. While we do not promise blanket same-day delivery for complex commercial plan sets, you can note urgent bid deadlines when uploading your plans and we will confirm upfront before you pay whether an expedited schedule is feasible.",
      },
      {
        question: "How much does a roofing takeoff or commercial roof estimate cost?",
        answer:
          "Pricing depends on total roof footprint, number of buildings or roof levels, steep-slope facet complexity, multi-layer tapered insulation or tear-off detailing, and whether you request a quantity-only takeoff or a full priced cost estimate. Every project receives a free, fixed upfront quote before work begins.",
      },
      {
        question: "Can you format roofing estimates in Xactimate for restoration contractors?",
        answer:
          "Yes, when a roofing or restoration contractor provides field measurements, photographs, and scope documentation, we can prepare an Xactimate-formatted estimate alongside standard Excel deliverables. We work strictly as a third-party estimating service for contractors and do not act as licensed public adjusters, insurance examiners, or legal representatives.",
      },
    ],
  },
  finalCta: {
    title: "Upload Your Roof Plans for a Free Quote",
    body:
      "Send your PDF roof drawings, section details, Division 07 specs, and bid deadline. We will review the scope, confirm your fixed fee and turnaround, and deliver bid-ready roofing quantities or cost estimates.",
    primaryCta: "Get My Free Roofing Quote",
    secondaryCta: "Upload Plans Now",
    note: "Confidential plan handling. NDA available on request.",
  },
} as const;
