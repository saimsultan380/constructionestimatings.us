import { stateBriefs } from "@/content/area-shared";

export const maryland = {
  seo: {
    title: "Construction Estimating Services Maryland | Free Quote",
    description:
      "Construction estimating services Maryland contractors use for takeoffs and bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    path: "/maryland-construction-estimating-services/",
  },
  hero: {
    title: "Construction Estimating Services Maryland Contractors Use for Bid Day",
    body: "We measure your drawings and price labor and material to the Maryland ZIP code on the bid. Contractors across Baltimore, the Washington suburbs, Annapolis, and the Eastern Shore upload plans, get a free quote first, and receive an itemized estimate in 24 to 48 hours.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "ZIP rates", label: "priced to your Maryland market" },
      { value: "All metros", label: "served remotely statewide" },
      { value: "$0", label: "quote before work starts" },
    ],
    primaryCta: "Upload Maryland Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. Approve only if it fits. We estimate from plans. We do not pull permits, hold a Maryland construction license, or claim a Maryland office.",
  },
  answer: {
    title: "Quick Answer: How Construction Estimating Services Maryland Bids Get Priced",
    body: "Construction estimating services Maryland contractors order start with a digital takeoff, then apply local rates for the project ZIP code. State code editions and public wage notes are followed when the documents show them. You get a free quote first, then Excel and PDF files.",
  },
  snapshot: {
    title: "Maryland Estimating Snapshot: State Codes, Shore Wind, and Wages",
    intro: "Maryland code, coastal exposure, and wage rules change what belongs on the estimate.",
    columns: ["Factor", "What applies in Maryland", "Why it matters for estimates"],
    rows: [
      [
        "Building and energy codes",
        "Maryland Building Performance Standards adopt the 2021 IBC, IRC, and IECC for most buildings, with local administration.",
        "Confirm the adopted edition and any local amendment before locking assemblies",
      ],
      [
        "Climate",
        "Most of Maryland falls in IECC climate zone 4A. Higher western counties move toward zone 5A.",
        "Insulation and HVAC quantities follow the zone on the energy notes",
      ],
      [
        "Wind, flood, and the Bay",
        "Chesapeake and Atlantic coastal sites carry higher wind and flood design than inland counties.",
        "Roof, openings, and foundation lines follow the flood and wind notes",
      ],
      [
        "Frost",
        "Frost depth is deeper than Gulf Coast states and is set by the local design data on the structural sheets.",
        "Foundation details change footing depth and insulation",
      ],
      [
        "Licensing",
        "Maryland requires a construction license to do construction business in the state. Home improvement, electrical, plumbing, and HVAC trades have separate rules.",
        "We estimate from drawings. Licensing stays with the contractor",
      ],
      [
        "Prevailing wage",
        "Maryland public works can require prevailing wage. The bid documents name the schedule when it applies.",
        "Send the wage schedule with public bids",
      ],
      [
        "Permitting",
        "Counties and Baltimore City administer permits under the state performance standards.",
        "Missing county amendments slow the takeoff",
      ],
      [
        "Common project types",
        "Federal and state facilities, labs, healthcare, schools, multifamily, and waterfront renovations.",
        "Wage rules and security specs show up often on public sets",
      ],
    ],
  },
  localImpact: {
    title: "How Maryland Conditions Change a Construction Estimate",
    intro: "The same drawing set does not price the same in every Maryland ZIP code.",
    columns: ["Local factor", "What we adjust"],
    rows: [
      ["ZIP-code labor", "Crew rates follow the city and region, not a national average"],
      ["Energy zone assemblies", "Insulation and HVAC quantities follow zone 4A or 5A as shown"],
      ["Flood and wind notes", "Openings, roof, and foundation extras stay on their own lines"],
      ["Frost depth", "Footing and foundation insulation follow the structural notes"],
      ["Public wage schedules", "Used only when the bid documents require them"],
      ["Material quotes", "Supplier pricing for the metro when you send quotes"],
    ],
  },
  services: {
    title: "Construction Estimating Services Available for Maryland Projects",
    intro: "Pick the service or trade page that matches the package you are bidding.",
    groups: [
      { label: "Project types", links: [{ title: "Commercial Estimating", href: "/commercial-estimating-service/" }, { title: "Residential Estimating", href: "/residential-estimating-services/" }, { title: "Industrial Estimating", href: "/industrial-estimating-services/" }, { title: "Renovation Estimating", href: "/renovation-estimating-services/" }] },
      { label: "Takeoff and specialty", links: [{ title: "Construction Takeoff", href: "/construction-takeoff-services/" }, { title: "Blueprint Estimating", href: "/blueprint-estimating-services/" }, { title: "MEP Estimating", href: "/mep-estimating-services/" }, { title: "Xactimate Estimating", href: "/xactimate-estimating-services/" }] },
      { label: "Trades often bid in Maryland", links: [{ title: "Concrete Estimating", href: "/concrete-estimating-services/" }, { title: "Electrical Estimating", href: "/electrical-estimating-services/" }, { title: "HVAC Estimating", href: "/hvac-estimating-services/" }, { title: "Plumbing Estimating", href: "/plumbing-estimating-services/" }, { title: "Roofing Estimating", href: "/roofing-estimating-services/" }, { title: "Sitework Estimating", href: "/sitework-estimating-services/" }] },
    ],
  },
  briefs: stateBriefs("Maryland", [
    { title: "Commercial Estimating", href: "/commercial-estimating-service/", note: "Offices, labs, and public work" },
    { title: "MEP Estimating", href: "/mep-estimating-services/", note: "Combined building systems" },
    { title: "Electrical Estimating", href: "/electrical-estimating-services/", note: "Power and lighting counts" },
    { title: "Construction Takeoff", href: "/construction-takeoff-services/", note: "Quantities without pricing" },
  ]),
  cities: {
    title: "Maryland Cities and Regions We Price Remotely",
    intro: "Construction estimating services Maryland metros use the same remote workflow. City pages will link here as they publish.",
    items: ["Baltimore", "Columbia", "Germantown", "Silver Spring", "Frederick", "Rockville", "Annapolis", "Bethesda", "Gaithersburg", "Bowie", "Hagerstown", "Salisbury"],
  },
  projects: {
    title: "Project Types Common on Maryland Bid Lists",
    intro: "Baltimore, the I-270 corridor, and the Shore keep different packages on the calendar.",
    groups: [
      { title: "Federal and state facilities", body: "offices, labs, and secure renovations" },
      { title: "Life science", body: "lab and office fit-outs along the I-270 corridor" },
      { title: "Healthcare and education", body: "hospitals, clinics, and school additions" },
      { title: "Multifamily", body: "infill and suburban apartment packages" },
      { title: "Waterfront and Shore work", body: "flood and wind details where the notes require them" },
      { title: "Industrial and port", body: "warehouses and waterfront industrial shells" },
    ],
  },
  steps: {
    title: "How Remote Estimating Works for Maryland Contractors",
    intro: "Three steps take a Maryland plan set from upload to a bid-ready number.",
    items: [
      { title: "Upload and get your quote", body: "Send PDF or DWG plans with the project ZIP code and bid date. You get a free quote before work starts." },
      { title: "Takeoff and Maryland pricing", body: "We measure the drawings and price material and labor with ZIP-code rates. Wage schedules are used only when your documents require them." },
      { title: "Check and deliver", body: "A second estimator checks quantities and totals. You receive Excel and PDF files ready for bid day." },
    ],
    prompt: "Ready for a Maryland number? Upload your plans for a free quote.",
    cta: "Get My Maryland Estimate",
  },
  start: {
    title: "What We Need to Start a Maryland Estimate",
    intro: "Send what you have. The quote confirms what can be measured.",
    drawingsLabel: "Drawings and specs",
    drawings: ["Plan set for the trades you want priced (PDF or DWG)", "Specifications, schedules, and addenda", "Flood, wind, or geotech notes when they affect scope"],
    detailsLabel: "Project details",
    details: ["Maryland ZIP code and bid due date", "Private or public work, and any wage schedule", "Your material quotes or labor rates, if you want them used"],
  },
  pricing: {
    title: "Maryland Pricing and Turnaround",
    intro: "You see the price first. Most estimates arrive in 24 to 48 hours.",
    columns: ["What affects your quote", "Why it matters"],
    items: [
      { title: "Sheet count and trades", body: "more scope means more measuring time" },
      { title: "Plan completeness", body: "county amendments and flood notes move faster when included" },
      { title: "Public wage requirements", body: "wage tables add pricing checks when required" },
      { title: "Bid due date", body: "tell us when you upload" },
    ],
  },
  nearby: {
    title: "Nearby States Contractors Also Search",
    intro: "Working across state lines? These markets often share crews and suppliers with Maryland.",
    items: ["Virginia", "Pennsylvania", "Delaware", "District of Columbia work", "Northern Virginia work", "Philadelphia corridor work"],
  },
  faq: {
    title: "Maryland Construction Estimating FAQs",
    items: [
      { question: "Do you have a Maryland office for construction estimating services?", answer: "No. Construction estimating services Maryland contractors order are delivered online. ZIP-code pricing builds in local labor and material rates, so you do not need a local office." },
      { question: "How much do construction estimating services cost in Maryland?", answer: "Cost depends on sheet count, trades, plan completeness, and your deadline. Construction Estimations gives you a free quote before any work starts. The quote is free. The estimate is priced." },
      { question: "How long does a Maryland takeoff take?", answer: "Most Maryland estimates are delivered in 24 to 48 hours. Large multi-trade sets or incomplete drawings can take longer, so share your bid due date when you upload." },
      { question: "Do you price prevailing wage for Maryland public work?", answer: "Yes, when the bid documents require it. Send the wage schedule, and those rates are used on the labor lines." },
      { question: "Can Baltimore and Montgomery County contractors use the same workflow?", answer: "Yes. Upload the plan set with the project ZIP code. Baltimore, the Washington suburbs, and the Shore use the same remote steps." },
      { question: "Do you hold a Maryland construction license or pull permits?", answer: "No. We estimate from documents. We do not pull permits or hold a Maryland construction license for you." },
      { question: "What file types can Maryland contractors upload?", answer: "PDF is most common. DWG and image plans are accepted when they are readable. Include specs and addenda when you have them." },
    ],
  },
  finalCta: {
    title: "Get Your Maryland Bid Numbers Before the Deadline",
    body: "Upload your plans to Construction Estimations for construction estimating services Maryland teams use with a free quote before work starts.",
    primaryCta: "Upload Maryland Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
