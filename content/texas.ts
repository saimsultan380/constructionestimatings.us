import { stateBriefs } from "@/content/area-shared";

export const texas = {
  seo: {
    title: "Construction Estimating Services Texas | Free Quote",
    description:
      "Construction estimating services Texas contractors use for takeoffs and bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    path: "/texas-construction-estimating-services/",
  },
  hero: {
    title: "Construction Estimating Services Texas Contractors Use for Bid Day",
    body: "We measure your drawings and price labor and material to the Texas ZIP code on the bid. Houston, Dallas, Fort Worth, Austin, and San Antonio contractors upload plans, get a free quote first, and receive the estimate in 24 to 48 hours.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "ZIP rates", label: "priced to your Texas market" },
      { value: "All metros", label: "served remotely statewide" },
      { value: "$0", label: "quote before work starts" },
    ],
    primaryCta: "Upload Texas Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. Approve only if it fits. We estimate from plans. We do not pull permits, license trades, or claim a Texas office.",
  },
  answer: {
    title: "Quick Answer: How Construction Estimating Services Texas Bids Get Priced",
    body: "We start construction estimating services Texas contractors order with a digital takeoff, then we apply rates for the project ZIP code. You approve a free quote first. We then send Excel and PDF files you can bid from.",
  },
  snapshot: {
    title: "Texas Estimating Snapshot: Codes, Climate, and Labor Rules",
    intro: "Local code, climate, and wage rules change what belongs on a Texas estimate.",
    columns: ["Factor", "What applies in Texas", "Why it matters for estimates"],
    rows: [
      [
        "Energy and climate zones",
        "Counties span IECC zones 1A to 4B. Houston and Dallas counties are commonly zone 2A. Panhandle counties reach zone 4B.",
        "Insulation, HVAC, and envelope quantities follow the zone on the permit set",
      ],
      [
        "Building and energy codes",
        "Cities adopt IBC, IRC, and IECC editions locally. Major metros often use 2021 editions with amendments. Statewide commercial energy reference includes the 2015 IECC path.",
        "Confirm the city edition before locking energy and assembly assumptions",
      ],
      [
        "Wind and coastal design",
        "Gulf and coastal counties follow ASCE 7 wind speeds. Texas Windstorm Insurance Association (TWIA) certification applies in designated catastrophe areas.",
        "Roof, openings, and structural lines must match wind design notes",
      ],
      [
        "Seismic and frost",
        "Houston design data commonly lists Seismic Design Category A, negligible weathering, and a shallow frost line around 6 inches.",
        "Foundation and frost detailing differ from northern states",
      ],
      [
        "Contractor licensing",
        "Texas has no single statewide general contractor license. TDLR licenses electrical and HVAC trades. Plumbing is under the Texas State Board of Plumbing Examiners. Cities may still require registration.",
        "Estimate scope stays on drawings. Licensing is the contractor's responsibility",
      ],
      [
        "Prevailing wage",
        "Texas Government Code Chapter 2258 requires prevailing wage on applicable public works. Rates come from a local survey or U.S. DOL determinations.",
        "Public bids need the wage schedule named in the bid docs",
      ],
      [
        "Permitting",
        "Municipal building departments review and issue permits. Unincorporated areas vary by county.",
        "Incomplete local amendments slow takeoff when sheets omit them",
      ],
      [
        "Common project types",
        "Multifamily, industrial, logistics, healthcare, schools, retail, and single-family growth corridors across the major metros.",
        "Trade mix and unit rates shift with project type and metro",
      ],
    ],
  },
  localImpact: {
    title: "How Texas Conditions Change a Construction Estimate",
    intro: "The same drawing set does not price the same in every Texas ZIP code.",
    columns: ["Local factor", "What we adjust"],
    rows: [
      ["ZIP-code labor", "Crew rates follow the city and region on your form, not a national average"],
      ["Material quotes", "Supplier pricing for the metro when you send quotes, or local references when you do not"],
      ["Wind and coastal notes", "Roof, openings, and structural extras listed when the drawings call for them"],
      ["Energy zone assemblies", "Insulation and HVAC quantities follow the climate zone and energy notes"],
      ["Public wage schedules", "Prevailing wage lines used only when the bid documents require them"],
      ["Expansive soils and foundations", "Foundation quantities follow the geotech and structural sheets you upload"],
    ],
  },
  services: {
    title: "Construction Estimating Services Available for Texas Projects",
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
        label: "Trades often bid in Texas",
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
  briefs: stateBriefs("Texas", [
    { title: "Commercial Estimating", href: "/commercial-estimating-service/", note: "Shells, cores, and ground-up bids" },
    { title: "Electrical Estimating", href: "/electrical-estimating-services/", note: "Power, lighting, and gear counts" },
    { title: "Roofing Estimating", href: "/roofing-estimating-services/", note: "Roof area, flashing, and accessories" },
    { title: "Plumbing Estimating", href: "/plumbing-estimating-services/", note: "Fixtures, piping, and equipment" },
    { title: "HVAC Estimating", href: "/hvac-estimating-services/", note: "Equipment, piping, and controls" },
    { title: "MEP Estimating", href: "/mep-estimating-services/", note: "Combined mechanical, electrical, plumbing" },
  ]),
  cities: {
    title: "Texas Cities and Regions We Price Remotely",
    intro: "Open a city page for local code notes. Construction estimating services Texas metros use the same remote workflow.",
    items: [
      { name: "Houston", href: "/texas/houston-construction-estimating/" },
      { name: "Dallas", href: "/texas/dallas-construction-estimating/" },
      { name: "Fort Worth", href: "/texas/fort-worth-construction-estimating/" },
      { name: "Austin", href: "/texas/austin-construction-estimating/" },
      { name: "San Antonio", href: "/texas/san-antonio-construction-estimating/" },
      { name: "El Paso" },
      { name: "Plano" },
      { name: "Corpus Christi" },
      { name: "Arlington" },
      { name: "Lubbock" },
      { name: "Irving" },
      { name: "Amarillo" },
    ],
  },
  projects: {
    title: "Project Types Common on Texas Bid Lists",
    intro: "Texas growth corridors keep these packages on the calendar year round.",
    groups: [
      { title: "Multifamily and mixed-use", body: "garden, mid-rise, and podium work in the major metros" },
      { title: "Industrial and logistics", body: "warehouses, manufacturing, and distribution shells" },
      { title: "Healthcare and education", body: "clinics, hospitals, schools, and campus renovations" },
      { title: "Retail and offices", body: "shells, TI packages, and restaurant build-outs" },
      { title: "Single-family and production housing", body: "tract and custom homes on growth edges" },
      { title: "Civil and site packages", body: "paving, utilities, and earthwork tied to new pads" },
    ],
  },
  steps: {
    title: "How Remote Estimating Works for Texas Contractors",
    intro: "Three steps take a Texas plan set from upload to a bid-ready number.",
    items: [
      {
        title: "Upload and get your quote",
        body: "Send PDF or DWG plans with the project ZIP code and bid date. You get a free quote before work starts.",
      },
      {
        title: "Takeoff and Texas pricing",
        body: "We measure the drawings and price material and labor with ZIP-code rates. Public wage schedules are used only when your documents require them.",
      },
      {
        title: "Check and deliver",
        body: "A second estimator checks quantities and totals. You receive Excel and PDF files ready for bid day.",
      },
    ],
    prompt: "Ready for a Texas number? Upload your plans for a free quote.",
    cta: "Get My Texas Estimate",
  },
  start: {
    title: "What We Need to Start a Texas Estimate",
    intro: "Send what you have. The quote confirms what can be measured.",
    drawingsLabel: "Drawings and specs",
    drawings: [
      "Plan set for the trades you want priced (PDF or DWG)",
      "Specifications, schedules, and addenda",
      "Geotech or wind design notes when they affect scope",
    ],
    detailsLabel: "Project details",
    details: [
      "Texas ZIP code and bid due date",
      "Private or public work, and any wage schedule",
      "Your material quotes or labor rates, if you want them used",
    ],
  },
  pricing: {
    title: "Texas Pricing and Turnaround",
    intro: "You see the price first. Most estimates arrive in 24 to 48 hours.",
    columns: ["What affects your quote", "Why it matters"],
    items: [
      { title: "Sheet count and trades", body: "more scope means more measuring time" },
      { title: "Plan completeness", body: "clear schedules and local notes move faster" },
      { title: "Public wage requirements", body: "wage tables add pricing checks when required" },
      { title: "Bid due date", body: "tell us when you upload" },
    ],
  },
  nearby: {
    title: "Nearby States Contractors Also Search",
    intro: "Working across state lines? These markets often share crews and suppliers with Texas.",
    items: ["Oklahoma", "Louisiana", "New Mexico", "Arkansas", "Oklahoma City metro work", "Shreveport corridor work"],
  },
  faq: {
    title: "Texas Construction Estimating FAQs",
    items: [
      {
        question: "Do you have a Texas office for construction estimating services?",
        answer:
          "No. Construction estimating services Texas contractors order are delivered online. ZIP-code pricing builds in local labor and material rates, so you do not need a local office.",
      },
      {
        question: "How much do construction estimating services cost in Texas?",
        answer:
          "Cost depends on sheet count, trades, plan completeness, and your deadline. Construction Estimations gives you a free quote before any work starts. The quote is free. The estimate is priced.",
      },
      {
        question: "How long does a Texas takeoff take?",
        answer:
          "Most Texas estimates are delivered in 24 to 48 hours. Large multi-trade sets or incomplete drawings can take longer, so share your bid due date when you upload.",
      },
      {
        question: "Do you price prevailing wage for Texas public work?",
        answer:
          "Yes, when the bid documents require it. Send the wage schedule or note that the job is public, and those rates are used on the labor lines.",
      },
      {
        question: "Where can I find construction estimating services near me in Texas?",
        answer:
          "We work online in every Texas ZIP code. Search construction estimating services near me, upload the plans, and we price labor and material to that ZIP code. You do not need a local office.",
      },
      {
        question: "Can I hire construction estimators for one Texas bid?",
        answer:
          "Yes. Hire construction estimators for one bid or keep the service on call. Each job still starts with a free quote.",
      },
      {
        question: "Do you pull permits or hold Texas trade licenses?",
        answer:
          "No. We estimate from documents. We do not pull permits, register with cities, or hold TDLR or plumbing licenses for you.",
      },
      {
        question: "What file types can Texas contractors upload?",
        answer:
          "PDF is most common. DWG and image plans are accepted when they are readable. Include specs and addenda when you have them.",
      },
    ],
  },
  finalCta: {
    title: "Get Your Texas Bid Numbers Before the Deadline",
    body: "Upload your plans to Construction Estimations for construction estimating services Texas teams use with a free quote before work starts.",
    primaryCta: "Upload Texas Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
