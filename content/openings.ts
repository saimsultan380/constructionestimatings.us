export const openings = {
  seo: {
    title: "Openings Estimating Services | Doors, Windows & Hardware",
    description:
      "Openings estimating services and openings takeoff services for doors, windows, storefront, and hardware. Upload bid plans for a free quote in 24 to 48 hours.",
    path: "/openings-estimating-services/",
  },
  hero: {
    title: "Openings Estimating Services for Doors, Windows, and Hardware",
    body: "Send your architectural plans, door and window schedules, and hardware sets. We count every scheduled opening, measure storefront and glazing elevations, and deliver itemized Excel and PDF estimates or takeoff-only counts after you approve a free upfront quote.",
    stats: [
      { value: "24 to 48 hrs", label: "most complete schedule sets" },
      { value: "Div 08", label: "doors, frames, hardware, windows & glazing" },
      { value: "EA / SET / SF", label: "schedule-matched units & elevations" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Door and Window Schedules",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. We estimate from documents only and do not install, fabricate, or supply doors, windows, or hardware.",
  },
  overview: {
    title: "What Openings Estimating Services Cover on Bid Day",
    lead: "Openings estimating services from Construction Estimations quantify CSI Division 08 doors, frames, hardware sets, windows, aluminum storefront, curtain wall, and glazing directly from your contract schedules and elevations rather than rough allowances.",
  },
  takeoffVsEstimate: {
    title: "Openings Takeoff Services vs. Complete Openings Cost Estimating",
    intro:
      "Choose quantity-only openings takeoff services when you price with your own distributor quotes, or request a full cost estimate with ZIP-code material and crew labor extensions.",
    columns: ["Deliverable", "Openings Takeoff Services", "Complete Openings Cost Estimate"],
    rows: [
      [
        "Quantities & counts",
        "Door leaves, frames, windows, hardware sets, storefront SF/LF, and glass types organized by mark",
        "All takeoff quantities plus unit-cost extensions and division subtotals",
      ],
      [
        "Material & labor pricing",
        "Excluded (ready for your door, hardware, and glazing vendor quotes)",
        "Included: RSMeans data / CostWorks benchmarks or your supplied vendor and labor rates",
      ],
      [
        "Marked-up PDF sheets",
        "Color-coded floor plans and elevations showing every counted opening",
        "Color-coded PDF markups plus editable Excel workbook with separate overhead and profit",
      ],
      [
        "Best fit for",
        "Door, hardware, and glazing subcontractors quoting directly from supplier lists",
        "General contractors, builders, and subs needing complete Division 08 bid pricing",
      ],
    ],
  },
  technicalScope: {
    title: "Door, Frame, Window, Storefront, and Hardware Set Breakdowns",
    intro:
      "Every Division 08 package relies on different schedules and elevation details. We match each assembly to its exact scheduled attributes without guessing missing frame gauges, glass thicknesses, or hardware functions.",
    groups: [
      {
        heading: "Doors & Frames (08 10 00 / 08 30 00)",
        body: "Hollow metal doors and frames, solid-core flush wood doors, aluminum doors, fire-rated assemblies, sliding/folding doors, coiling/overhead doors, and access panels organized by mark, size, rating, hand/swing, and frame material when documented.",
      },
      {
        heading: "Windows, Storefront & Curtain Wall (08 40 00 / 08 50 00)",
        body: "Fixed and operable aluminum, vinyl, fiberglass, or wood windows counted by mark; aluminum storefront framing, glazed entrances, sidelites, transoms, and scheduled curtain wall measured from architectural elevations in SF and LF.",
      },
      {
        heading: "Hardware Sets & Glazing (08 70 00 / 08 80 00)",
        body: "Hinges, cylindrical and mortise locksets, closers, exit devices, panic hardware, thresholds, seals, and kickplates traced strictly to the hardware set schedule; tempered, laminated, insulated, low-e, and spandrel glass itemized per glazing notes.",
      },
    ],
    csiColumns: ["CSI Division 08 section", "Openings scope organized (when specified)"],
    csiRows: [
      ["08 10 00 - Doors and Frames", "Hollow metal, wood, aluminum, and flush doors and frames matched by mark"],
      ["08 30 00 - Specialty Doors and Frames", "Access doors/panels, coiling overhead doors, and fire-rated specialty openings"],
      ["08 40 00 - Entrances, Storefronts, and Curtain Wall", "Aluminum storefront framing, glazed entrances, sidelites, transoms, and curtain wall"],
      ["08 50 00 - Windows", "Fixed and operable commercial or residential windows by mark, size, and frame"],
      ["08 70 00 - Hardware", "Scheduled hardware sets (hinges, locks, closers, exit devices, stops, thresholds)"],
      ["08 80 00 / 08 90 00 - Glazing, Louvers & Vents", "IGUs, tempered/laminated glass, borrowed lites, and architectural louvers/vents"],
    ],
  },
  unitsAndGaps: {
    title: "What We Measure, Units Used, and How We Flag Schedule Conflicts",
    intro:
      "We report openings in the exact purchasing units used on supplier quotes and resolve mismatches between floor plans, schedules, and elevations before bid day.",
    columns: ["Openings element", "Measurement basis", "Unit"],
    rows: [
      ["Door leaves & frames", "Counted by mark, size, rating, and frame profile", "EA"],
      ["Windows", "Counted by mark, operation, and glazing note", "EA"],
      ["Hardware sets", "Matched by hardware group number (or broken out per piece)", "SET / EA"],
      ["Storefront & curtain wall", "Measured from elevations by framing run and glass area", "SF / LF"],
      ["Borrowed lites & glazing", "Glass area or frame count per elevation and detail", "SF / EA"],
      ["Thresholds, seals & sweeps", "Taken from hardware set notes or door bottom details", "EA / LF"],
    ],
    exampleTitle: "Illustrative Schedule Example",
    exampleBody:
      "Suppose an interior fit-out schedules 40 doors under Hardware Set 01 (3 hinges, 1 lockset, 1 closer per door): 40 leaves + 40 frames = 120 hinges, 40 locksets, and 40 closers (actual counts always follow each door's assigned hardware set). A 60 ft x 10 ft aluminum storefront elevation yields 600 SF of framing and glass before separate waste.",
    gapNote:
      "When a door mark on a floor plan is missing from the door schedule, or a hardware set omits a closer on a rated door, we log the conflict clearly as an assumption/RFI rather than guessing.",
    prompt: "Have door, window, or glazing schedules ready to price?",
    cta: "Upload Openings Schedules",
  },
  projectTypes: {
    title: "Openings Estimating by Building Sector",
    intro:
      "We prepare Division 08 takeoffs and cost estimates across commercial, residential, institutional, and renovation bid packages.",
    items: [
      { title: "Commercial Offices, Retail & Fit-Outs", detail: "Interior hollow metal/wood doors, borrowed lites, acoustic glazing, and aluminum storefront entries." },
      { title: "Multifamily & Single-Family Residential", detail: "Repeatable unit entry doors, rated corridor openings, patio sliders, and window schedules." },
      { title: "Healthcare, Schools & Hospitality", detail: "High-cycle hardware sets, fire-rated doors, exit devices, and security/specialty glazing." },
      { title: "Renovations & Replacement Packages", detail: "Documented opening replacements, frame retrofits, and phased removal notes." },
    ],
  },
  processAndDeliverables: {
    processTitle: "How Our 3-Step Openings Estimating Process Works",
    steps: [
      { title: "1. Upload schedules & ZIP code", body: "Send PDF/DWG floor plans, schedules, elevations, specs, and bid date for a free quote." },
      { title: "2. Cross-checked takeoff & pricing", body: "We count every mark in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK and price to your ZIP code." },
      { title: "3. Second-estimator review & delivery", body: "A senior estimator audits counts and hardware sets before sending Excel, PDF, and marked-up sheets." },
    ],
    uploadTitle: "What to Upload for an Openings Estimate",
    uploadItems: [
      "Architectural floor plans, building/interior elevations, and opening details (PDF or DWG)",
      "Door schedule, window schedule, and hardware set schedule",
      "Division 08 specifications, addenda, project ZIP code, and bid due date",
    ],
    receiveTitle: "What Your Openings Estimate Includes",
    receiveItems: [
      { title: "Itemized Excel & PDF estimate", body: "Grouped by mark, type, and CSI Division 08 with separate overhead and profit lines." },
      { title: "Marked-up plan sheets", body: "Color-coded overlays highlighting every door, window, and storefront run counted." },
      { title: "Assumptions & exclusions log", body: "Clear documentation of missing marks, schedule conflicts, and separate trade boundaries." },
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "Openings Pricing, Turnaround, and Nationwide Remote Coverage",
    columns: ["Quote factor", "Why it matters"],
    rows: [
      ["Door, window & storefront volume", "More unique marks and elevation details add measuring time"],
      ["Schedule & spec completeness", "Matching door, hardware, and elevation sheets move faster"],
      ["Takeoff-only vs. priced estimate", "Quantities alone cost less than full material and crew labor pricing"],
      ["Turnaround", "Most sets deliver in 24 to 48 hours; large or incomplete sets take longer"],
    ],
    coverageNote:
      "We serve door, window, and glazing contractors across all 50 states remotely with ZIP-code-based pricing and NDA protection on request.",
  },
  faq: {
    title: "Openings Estimating FAQs",
    items: [
      {
        question: "What do openings estimating services include?",
        answer:
          "You receive mark-by-mark counts of doors, frames, windows, hardware sets, storefront, and glazing, plus marked-up PDF sheets, an editable Excel workbook, and written scope assumptions checked by a second estimator.",
      },
      {
        question: "What is the difference between openings takeoff services and a complete openings estimate?",
        answer:
          "Openings takeoff services deliver measured quantities only (EA, SET, SF, LF) so you can solicit vendor quotes. A complete openings estimate adds ZIP-code material and crew labor pricing, waste allowances, and separate overhead and profit lines.",
      },
      {
        question: "Which drawings and schedules do you need for an openings takeoff?",
        answer:
          "Send architectural floor plans, elevations, opening details, door and window schedules, hardware set schedules, Division 08 specifications, addenda, and your project ZIP code. Missing schedules are flagged in our upfront quote.",
      },
      {
        question: "How do you quantify door hardware sets?",
        answer:
          "We trace every door mark to its assigned hardware set in the hardware schedule and list hinges, locks, closers, exit devices, thresholds, and seals accordingly. We never guess a universal hardware set.",
      },
      {
        question: "Do openings estimates include windows, storefronts, and curtain wall?",
        answer:
          "Yes, when included in your drawings and elevations, we count scheduled windows by mark and measure aluminum storefront framing, glazed entrances, sidelites, and curtain wall in SF and LF.",
      },
      {
        question: "Is millwork cabinetry included in Division 08 openings estimates?",
        answer:
          "No, architectural casework and millwork belong to Division 06 / 12 and are excluded unless specifically scheduled as part of an opening package.",
      },
      {
        question: "Do you install, fabricate, or supply doors, windows, or hardware?",
        answer:
          "No, Construction Estimations estimates from project documents remotely and does not fabricate, supply, install openings, or provide engineering or code certification.",
      },
      {
        question: "How much do openings estimating services cost and how long do they take?",
        answer:
          "Cost depends on mark count, storefront scope, and schedule completeness, confirmed upfront via a free quote (the completed estimate is paid). Most jobs deliver in 24 to 48 hours; large or incomplete sets take longer.",
      },
    ],
  },
  finalCta: {
    title: "Get Your Door, Window, and Hardware Counts Ready for Bid Day",
    body: "Upload your architectural plans and openings schedules to Construction Estimations for a free quote before work starts.",
    primaryCta: "Upload Door and Window Schedules",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
