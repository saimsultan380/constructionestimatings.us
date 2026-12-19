export const hvac = {
  seo: {
    title: "HVAC Estimating Services | HVAC Takeoff Services",
    description:
      "HVAC estimating services and HVAC takeoff services for equipment, ductwork, piping, and controls. Upload mechanical plans for a free quote in 24 to 48 hours.",
    path: "/hvac-estimating-services/",
  },
  hero: {
    title: "HVAC Estimating Services for Equipment, Duct, and Piping",
    body: "Upload your mechanical plans, equipment schedules, duct layouts, and specifications. We quantify rooftop units, air handlers, ductwork, hydronic and refrigerant piping, air devices, and insulation, then deliver a takeoff or priced HVAC bid estimate after you approve a free upfront quote.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround for most mechanical sets" },
      { value: "EA + LF + SF", label: "equipment, duct area, piping & air devices" },
      { value: "50 states", label: "remote estimating with ZIP-code pricing" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload HVAC Plans",
    secondaryCta: "Get a Free HVAC Quote",
    note: "Free quote before work starts. NDA on request. We estimate from drawings only and do not design, install, start up, or balance HVAC systems.",
  },
  overview: {
    title: "What Our HVAC Estimating Services Cover From Mechanical Plans",
    lead: "HVAC estimating services from Construction Estimations turn mechanical floor plans, riser diagrams, and equipment schedules into organized takeoff quantities and itemized material and labor budgets. Whether you need HVAC takeoff services for one bid or an HVAC estimator on call, every scope stays clearly separated.",
  },
  ductAndMath: {
    title: "Duct Estimating, Sheet Metal Surface Area, and System Units",
    intro:
      "Measuring straight duct linear footage alone leaves out the fittings and surface area that drive shop fabrication and field labor. We separate straight rectangular and round duct from elbows, transitions, taps, dampers, and duct liner or wrap.",
    columns: ["HVAC element", "How we measure it", "Unit"],
    rows: [
      ["Packaged RTUs, AHUs, splits & fans", "Counted by equipment tag, tonnage/CFM, and voltage from schedules", "EA"],
      ["VAV & fan-powered terminal units", "Counted from plans and terminal schedules", "EA"],
      ["Rectangular & round ductwork", "Measured by size/gauge; straight perimeter x length for sheet-metal SF/LB", "LF, SF, LB"],
      ["Duct fittings, dampers & taps", "Elbows, transitions, reducers, volume/fire/smoke dampers counted by size", "EA"],
      ["Diffusers, grilles, registers & louvers", "Counted by neck/face size and model tag from RCPs and schedules", "EA"],
      ["HVAC piping & specialties", "Chilled/hot/condenser water, refrigerant, and condensate lines + valves", "LF, EA"],
      ["Duct & pipe insulation", "Material type and thickness from specs and details", "SF, LF"],
      ["Mechanical-plan controls", "Thermostats and sensors shown on mechanical sheets (excludes BAS programming)", "EA"],
    ],
    exampleTitle: "Illustrative Rectangular Duct Area Example",
    exampleBody:
      "Consider a 12 in x 8 in rectangular duct run measuring 30 ft long: perimeter = 2 x (12 + 8) = 40 in = 3.33 ft. Sheet-metal surface area = 3.33 ft x 30 ft = 100 SF net before fittings. Adding an illustrative 10% cut/offal allowance yields 110 SF, while elbows, transitions, and branch taps are counted separately.",
    prompt: "Mechanical bid due soon? Send your duct layouts and equipment schedules.",
    cta: "Get a Free HVAC Quote",
  },
  systemBreakdowns: {
    title: "Equipment Schedules, HVAC Piping, Air Distribution, and Controls",
    groups: [
      {
        heading: "Equipment Takeoff & Schedule Review (23 73 00 / 23 74 00)",
        body: "Rooftop units, air-handling units, condensing units, furnaces, supply/exhaust fans, and pumps extracted directly from equipment schedules by tag, capacity, and electrical/curb notes without inventing unscheduled specs.",
      },
      {
        heading: "HVAC Piping vs. Domestic Plumbing (23 21 00)",
        body: "For contractors searching HVAC plumbing estimating, we measure chilled-water, hot-water, condenser-water, refrigerant, and condensate lines plus valves and strainers, keeping domestic water, sanitary, and storm piping strictly separate.",
      },
      {
        heading: "Air Distribution, Insulation & Controls (23 07 00 / 23 09 00 / 23 37 00)",
        body: "Supply diffusers, return/exhaust grilles, louvers, fire/smoke dampers, and specified duct/pipe insulation thicknesses; control devices shown on mechanical sheets are counted without assuming BAS programming, wiring, or commissioning.",
      },
    ],
    csiColumns: ["CSI Division 23 section", "HVAC scope & reference standards (per project spec)"],
    csiRows: [
      ["23 07 00 - HVAC Insulation", "Duct wrap, board, liner, and hydronic/refrigerant pipe insulation thickness"],
      ["23 09 00 - Instrumentation & Control", "Scheduled thermostats, sensors, and control dampers shown on mechanical plans"],
      ["23 21 00 - Hydronic Piping and Pumps", "Heating/chilled/condenser water pipe, valves, strainers, and pumps"],
      ["23 31 00 / 23 34 00 / 23 37 00", "HVAC ducts/casings (SMACNA), HVAC fans, and air outlets/inlets (IMC/ASHRAE)"],
      ["23 73 00 / 23 74 00 - AHUs & Outdoor Equipment", "Central-station air handlers, packaged rooftop units, split systems & terminals"],
    ],
  },
  takeoffVsCostAndChallenges: {
    title: "HVAC Takeoff Services vs. Cost Estimating & Common Bid Checks",
    columns: ["Bid check / comparison", "How Construction Estimations handles it"],
    rows: [
      [
        "HVAC takeoff vs. HVAC cost estimating",
        "Takeoff-only stops at EA, LF, SF, and LB quantities; cost estimating adds ZIP-code material, labor hours, and your equipment quotes",
      ],
      [
        "Missing fittings & mixed duct sizes",
        "Elbows, transitions, and taps are separated from straight duct per size so fabrication and labor stay visible",
      ],
      [
        "Equipment buyout & vendor quotes",
        "Major RTUs, AHUs, and VAVs sit on distinct lines so you can plug in exact manufacturer distributor quotes",
      ],
      [
        "Control & electrical boundaries",
        "Line-voltage power wiring and BAS programming are flagged as exclusions unless specified in your scope",
      ],
      [
        "Height, access & addenda revisions",
        "High-bay rigging/access notes and addenda revisions are logged clearly in the assumptions sheet",
      ],
    ],
  },
  processAndDeliverables: {
    processTitle: "How to Estimate HVAC Jobs in 3 Clear Steps",
    steps: [
      { title: "1. Upload mechanical plans & ZIP code", body: "Send PDF/DWG mechanical plans, equipment schedules, specs, and bid date for a free quote." },
      { title: "2. Digital takeoff & ZIP-code pricing", body: "We measure equipment, duct, piping, and insulation in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK and apply RSMeans data, CostWorks, or your quotes." },
      { title: "3. Second-estimator check & delivery", body: "A senior estimator audits schedules, duct sizes, and totals before sending Excel, PDF, and marked-up sheets." },
    ],
    sendTitle: "Documents Required for an HVAC Estimate",
    sendItems: [
      "Mechanical floor plans, duct layouts, piping plans, riser diagrams, and RCPs (PDF or DWG)",
      "Equipment schedules, control diagrams, Division 23 specs, and issued addenda",
      "Project ZIP code, bid date, and any equipment vendor quotes or labor rates to apply",
    ],
    receiveTitle: "What Contractors Receive in Excel and PDF",
    receiveItems: [
      { title: "Itemized Excel & PDF estimate", body: "Equipment tags, duct sizes/weights, piping LF, insulation, and labor hours with separate overhead and profit." },
      { title: "Marked-up mechanical plans", body: "Color-coded PDF overlays confirming every duct run, terminal, diffuser, and pipe measured." },
      { title: "Assumptions & exclusions log", body: "Written notes on control wiring, TAB/commissioning exclusions, and schedule conflicts." },
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "HVAC Pricing, Turnaround & 50-State Remote Coverage",
    columns: ["Quote factor", "Why it matters"],
    rows: [
      ["Plan volume & system count", "Central chiller/boiler plants and multi-zone VAVs take longer than simple RTU shells"],
      ["Duct, piping, equipment, or full scope", "Order only the systems you are bidding or the complete mechanical package"],
      ["Schedule & spec completeness", "Clear equipment schedules and riser diagrams speed up verification"],
      ["Turnaround", "Most sets deliver in 24 to 48 hours; large or incomplete sets take longer"],
    ],
    coverageNote:
      "We serve mechanical and HVAC contractors remotely across all 50 states using ZIP-code-based pricing and NDA protection on request.",
  },
  faq: {
    title: "HVAC Estimating FAQs",
    items: [
      {
        question: "What do HVAC estimating services include?",
        answer:
          "You receive itemized counts and measurements for HVAC equipment, rectangular and round ductwork, fittings, diffusers/grilles, hydronic and refrigerant piping, insulation, and mechanical-plan controls, plus marked-up PDF sheets, an editable Excel workbook, and written assumptions checked by a second estimator.",
      },
      {
        question: "How much do HVAC estimating services cost and how long does estimation take?",
        answer:
          "Fees depend on sheet volume, system complexity, and whether you need a takeoff only or priced estimate. Every job starts with a free upfront quote (the completed estimate is paid), with most deliverables arriving in 24 to 48 hours.",
      },
      {
        question: "How do you estimate HVAC jobs from mechanical plans?",
        answer:
          "We cross-check equipment schedules against mechanical floor plans, measure duct runs and fittings by size, take off hydronic/refrigerant piping and valves by line size, add specified insulation, and apply your labor rates or ZIP-code cost benchmarks.",
      },
      {
        question: "What is the difference between HVAC takeoff services and HVAC cost estimating?",
        answer:
          "HVAC takeoff services provide measured quantities only (EA, LF, SF, LB) for vendor buyout quotes and internal pricing. HVAC cost estimating adds localized material pricing, crew installation hours, waste allowances, and separate overhead and profit.",
      },
      {
        question: "Do you include domestic plumbing in HVAC plumbing estimating?",
        answer:
          "No, HVAC piping covers hydronic heating/chilled water, condenser water, refrigerant lines, and condensate drains on mechanical sheets; domestic water, sanitary waste, and storm drainage belong to a separate plumbing scope.",
      },
      {
        question: "Do you design, install, start up, or test and balance HVAC systems?",
        answer:
          "No, Construction Estimations estimates from project documents remotely and does not perform mechanical engineering, load calculations, equipment supply, installation, startup, or testing and balancing (TAB).",
      },
      {
        question: "Can you use our equipment distributor quotes and crew labor rates?",
        answer:
          "Yes, attach your vendor equipment quotes or in-house labor rates when uploading your plans so our estimator plugs those exact numbers into your bid workbook.",
      },
      {
        question: "Can I order a duct-only takeoff or request revisions for addenda?",
        answer:
          "Yes, you can request a duct-only, equipment-only, or full HVAC estimate for a single bid or ongoing work, and submit addenda later for a scoped revision quote.",
      },
    ],
  },
  finalCta: {
    title: "Upload Your HVAC Plans and Request a Free Estimate Quote",
    body: "Send your mechanical drawings, equipment schedules, specs, and project ZIP code to Construction Estimations before bid day.",
    primaryCta: "Upload HVAC Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
