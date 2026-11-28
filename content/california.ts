import { stateBriefs } from "@/content/area-shared";

export const california = {
  seo: {
    title: "Construction Estimating Services California | Free Quote",
    description:
      "Construction estimating services California contractors use for takeoffs and bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    path: "/california-construction-estimating-services/",
  },
  hero: {
    title: "Construction Estimating Services California Contractors Use for Bid Day",
    body: "We measure your drawings and price labor and material to the California ZIP code on the bid. Los Angeles, Bay Area, San Diego, Sacramento, and Central Valley contractors upload plans, get a free quote first, and receive the estimate in 24 to 48 hours.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "ZIP rates", label: "priced to your California market" },
      { value: "All metros", label: "served remotely statewide" },
      { value: "$0", label: "quote before work starts" },
    ],
    primaryCta: "Upload California Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. Approve only if it fits. We estimate from plans. We do not pull permits, hold a CSLB license, or claim a California office.",
  },
  answer: {
    title: "Quick Answer: How Construction Estimating Services California Bids Get Priced",
    body: "Construction estimating services California contractors order start with a digital takeoff, then apply local rates for the project ZIP code. Title 24 energy notes, seismic details, and public wage schedules are used only when the documents show them. You get a free quote first, then Excel and PDF files.",
  },
  snapshot: {
    title: "California Estimating Snapshot: Title 24, Seismic, and Wages",
    intro: "California code, seismic design, and wage rules change what belongs on the estimate.",
    columns: ["Factor", "What applies in California", "Why it matters for estimates"],
    rows: [
      [
        "Energy code",
        "The California Energy Code is Title 24, Part 6. The 2025 edition applies to permits on or after January 1, 2026. Earlier permits may still follow the prior cycle.",
        "Insulation, HVAC, and envelope lines follow the edition on the permit set",
      ],
      [
        "Climate zones",
        "Title 24 uses California climate zones 1 through 16, which are not the same map as IECC zones.",
        "Energy assemblies are zone-specific. Confirm the zone on the energy forms",
      ],
      [
        "Building code and seismic",
        "The California Building Standards Code amends the IBC. Much of the coast and Bay Area falls in higher seismic design categories.",
        "Structural, anchorage, and bracing quantities follow the structural sheets",
      ],
      [
        "Wildfire and WUI",
        "Wildland-urban interface areas use ignition-resistant construction rules, often Chapter 7A of the California Building Code.",
        "Roof, vent, and exterior material lines change when WUI notes are on the set",
      ],
      [
        "Contractor licensing",
        "The Contractors State License Board licenses contractors who work above the statutory minor-work limit.",
        "We estimate from drawings. Licensing stays with the contractor",
      ],
      [
        "Prevailing wage",
        "California public works require prevailing wage under the Labor Code, with rates published through the Department of Industrial Relations.",
        "Send the wage determination when the bid is public",
      ],
      [
        "Permitting",
        "Cities and counties enforce the state building standards with local amendments. Coastal permits can add a separate review.",
        "Missing local amendments slow the takeoff",
      ],
      [
        "Common project types",
        "Multifamily, tech and life-science campuses, schools, healthcare, logistics, and wildfire rebuilds.",
        "Trade mix and rates shift by metro and project type",
      ],
    ],
  },
  localImpact: {
    title: "How California Conditions Change a Construction Estimate",
    intro: "The same drawing set does not price the same in every California ZIP code.",
    columns: ["Local factor", "What we adjust"],
    rows: [
      ["ZIP-code labor", "Crew rates follow the city and region, not a national average"],
      ["Title 24 assemblies", "Energy quantities follow the climate zone and code edition on the set"],
      ["Seismic details", "Anchorage, bracing, and special inspection notes are listed when shown"],
      ["WUI materials", "Ignition-resistant roof and exterior items stay on their own lines"],
      ["Public wage determinations", "DIR rates are used only when the bid documents require them"],
      ["Material quotes", "Supplier pricing for the metro when you send quotes"],
    ],
  },
  services: {
    title: "Construction Estimating Services Available for California Projects",
    intro: "Pick the service or trade page that matches the package you are bidding.",
    groups: [
      {
        label: "Project types",
        links: [
          { title: "Commercial Estimating", href: "/commercial-estimating-service/" },
          { title: "Residential Estimating", href: "/residential-estimating-services/" },
          { title: "Industrial Estimating", href: "/industrial-estimating-services/" },
          { title: "Renovation Estimating", href: "/renovation-estimating-services/" },
        ],
      },
      {
        label: "Takeoff and specialty",
        links: [
          { title: "Construction Takeoff", href: "/construction-takeoff-services/" },
          { title: "Blueprint Estimating", href: "/blueprint-estimating-services/" },
          { title: "MEP Estimating", href: "/mep-estimating-services/" },
          { title: "Xactimate Estimating", href: "/xactimate-estimating-services/" },
        ],
      },
      {
        label: "Trades often bid in California",
        links: [
          { title: "Concrete Estimating", href: "/concrete-estimating-services/" },
          { title: "Electrical Estimating", href: "/electrical-estimating-services/" },
          { title: "HVAC Estimating", href: "/hvac-estimating-services/" },
          { title: "Plumbing Estimating", href: "/plumbing-estimating-services/" },
          { title: "Roofing Estimating", href: "/roofing-estimating-services/" },
          { title: "Sitework Estimating", href: "/sitework-estimating-services/" },
        ],
      },
    ],
  },
  briefs: stateBriefs("California", [
    { title: "Electrical Estimating", href: "/electrical-estimating-services/", note: "Power, lighting, and gear" },
    { title: "Plumbing Estimating", href: "/plumbing-estimating-services/", note: "Fixtures, piping, and equipment" },
    { title: "Roofing Estimating", href: "/roofing-estimating-services/", note: "Roof area and accessories" },
    { title: "Commercial Estimating", href: "/commercial-estimating-service/", note: "Ground-up and core bids" },
    { title: "Drywall Estimating", href: "/drywall-estimating-services/", note: "Walls, ceilings, and finishing" },
    { title: "HVAC Estimating", href: "/hvac-estimating-services/", note: "Equipment and distribution" },
  ]),
  cities: {
    title: "California Cities and Regions We Price Remotely",
    intro: "Construction estimating services California metros use the same remote workflow. Open a linked city for local notes. Other cities stay on this page until a city page is published.",
    items: [
      { name: "Los Angeles", href: "/california/los-angeles-construction-estimating/" },
      { name: "San Diego", href: "/california/san-diego-construction-estimating/" },
      { name: "San Jose" },
      { name: "San Francisco", href: "/california/san-francisco-construction-estimating/" },
      { name: "Sacramento" },
      { name: "Oakland" },
      { name: "Fresno" },
      { name: "Long Beach" },
      { name: "Irvine" },
      { name: "Riverside" },
      { name: "Bakersfield" },
      { name: "Anaheim" },
    ],
  },
  projects: {
    title: "Project Types Common on California Bid Lists",
    intro: "California bid calendars stay full across housing, labs, and public work.",
    groups: [
      { title: "Multifamily housing", body: "podium, mid-rise, and infill apartments" },
      { title: "Life science and tech", body: "labs, offices, and tenant improvements" },
      { title: "Schools and healthcare", body: "DSA-reviewed schools and hospital work when noted" },
      { title: "Logistics", body: "Inland Empire and Central Valley distribution shells" },
      { title: "Wildfire rebuilds", body: "WUI assemblies where the notes require them" },
      { title: "Public works", body: "prevailing wage packages with DIR determinations" },
    ],
  },
  steps: {
    title: "How Remote Estimating Works for California Contractors",
    intro: "Three steps take a California plan set from upload to a bid-ready number.",
    items: [
      { title: "Upload and get your quote", body: "Send PDF or DWG plans with the project ZIP code and bid date. You get a free quote before work starts." },
      { title: "Takeoff and California pricing", body: "We measure the drawings and price material and labor with ZIP-code rates. Title 24 and wage notes are followed when the set includes them." },
      { title: "Check and deliver", body: "A second estimator checks quantities and totals. You receive Excel and PDF files ready for bid day." },
    ],
    prompt: "Ready for a California number? Upload your plans for a free quote.",
    cta: "Get My California Estimate",
  },
  start: {
    title: "What We Need to Start a California Estimate",
    intro: "Send what you have. The quote confirms what can be measured.",
    drawingsLabel: "Drawings and specs",
    drawings: ["Plan set for the trades you want priced (PDF or DWG)", "Title 24 energy forms, specs, and addenda", "Structural, seismic, or WUI notes when they affect scope"],
    detailsLabel: "Project details",
    details: ["California ZIP code and bid due date", "Private or public work, and any DIR wage determination", "Your material quotes or labor rates, if you want them used"],
  },
  pricing: {
    title: "California Pricing and Turnaround",
    intro: "You see the price first. Most estimates arrive in 24 to 48 hours.",
    columns: ["What affects your quote", "Why it matters"],
    items: [
      { title: "Sheet count and trades", body: "more scope means more measuring time" },
      { title: "Plan completeness", body: "energy forms and structural notes move faster when included" },
      { title: "Public wage determinations", body: "DIR tables add pricing checks when required" },
      { title: "Bid due date", body: "tell us when you upload" },
    ],
  },
  nearby: {
    title: "Nearby States Contractors Also Search",
    intro: "Working across state lines? These markets often share crews and suppliers with California.",
    items: ["Nevada", "Arizona", "Oregon", "Las Vegas corridor work", "Phoenix metro work", "Reno and Tahoe work"],
  },
  faq: {
    title: "California Construction Estimating FAQs",
    items: [
      { question: "Do you have a California office for construction estimating services?", answer: "No. Construction estimating services California contractors order are delivered online. ZIP-code pricing builds in local labor and material rates, so you do not need a local office." },
      { question: "How much do construction estimating services cost in California?", answer: "Cost depends on sheet count, trades, plan completeness, and your deadline. Construction Estimations gives you a free quote before any work starts. The quote is free. The estimate is priced." },
      { question: "How long does a California takeoff take?", answer: "Most California estimates are delivered in 24 to 48 hours. Large multi-trade sets or incomplete energy forms can take longer, so share your bid due date when you upload." },
      { question: "Do you price California prevailing wage?", answer: "Yes, when the bid documents require it. Send the Department of Industrial Relations determination, and those rates are used on the labor lines." },
      { question: "Can San Diego and Los Angeles contractors use the same workflow?", answer: "Yes. Upload the plan set with the project ZIP code. San Diego, Los Angeles, and the rest of the state use the same remote takeoff and pricing steps." },
      { question: "Do you hold a CSLB license or pull California permits?", answer: "No. We estimate from documents. We do not pull permits or hold a Contractors State License Board license for you." },
      { question: "Do you include Title 24 energy quantities?", answer: "Yes, when the energy forms and specifications are in the upload. We follow the climate zone and code edition shown on those documents." },
    ],
  },
  finalCta: {
    title: "Get Your California Bid Numbers Before the Deadline",
    body: "Upload your plans to Construction Estimations for construction estimating services California teams use with a free quote before work starts.",
    primaryCta: "Upload California Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
