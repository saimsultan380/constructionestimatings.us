export const california = {
  seo: {
    title: "California Construction Estimating Services | Free Quote",
    description:
      "California construction estimating services for digital takeoffs and cost estimates. Upload plans for ZIP-code pricing, a free quote, and 24 to 48h delivery.",
    path: "/california-construction-estimating-services/",
  },
  hero: {
    title: "California Construction Estimating Services for Contractors",
    body: "Send your plans, specifications, project ZIP code, and bid date. We measure your scope, apply the agreed local pricing inputs, and return an itemized estimate in 24 to 48 hours for most complete plan sets.",
    stats: [
      { value: "24 to 48 hrs", label: "most complete plan sets" },
      { value: "50 states", label: "remote estimating coverage" },
      { value: "ZIP-code pricing", label: "agreed local pricing inputs" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload California Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote before work starts. NDA on request. Remote service across California. We estimate from plans and do not pull permits or hold a CSLB license.",
  },
  includes: {
    title: "What California Construction Estimating Includes",
    answer:
      "California construction estimating services from Construction Estimations deliver digital material takeoffs, localized labor and material cost extensions, marked-up plan sheets, and written scope assumptions built from your drawings. You approve a free upfront quote first, and a second estimator checks every workbook before bid day.",
    highlights: [
      { label: "Digital takeoffs", detail: "Measured SF, LF, CY, EA, and tonnage in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK" },
      { label: "Cost estimates", detail: "Labor and material pricing matched to your California ZIP code and project inputs" },
      { label: "Excel & PDF files", detail: "Itemized spreadsheets with separate overhead and profit lines plus PDF summaries" },
      { label: "Marked-up sheets", detail: "Color-coded PDF overlays and documented exclusions for fast scope checks" },
    ],
  },
  requirements: {
    title: "California's Code, Energy, Seismic, and WUI Requirements",
    intro:
      "California projects operate under state standards and local amendments that change assemblies and labor scope. We include only the requirements documented in your submitted plans, energy forms, and specifications.",
    columns: ["California factor", "What we check in your documents", "How it affects estimate scope"],
    rows: [
      [
        "Title 24 Building Standards Code",
        "Permit application date and code edition on the cover sheet (the 2025 California Building Standards Code took effect January 1, 2026; earlier permits follow the prior cycle)",
        "Ensures wall, fire, and accessibility assemblies match the governing edition",
      ],
      [
        "Title 24, Part 6 Energy Code",
        "CEC 16 California climate zones and submitted energy compliance forms (CF1R/NRCC)",
        "Aligns insulation R-values, glazing U-factors, HVAC efficiency, and lighting controls",
      ],
      [
        "Seismic design and bracing",
        "Structural sheets, connection schedules, equipment anchorage, and special inspection notes",
        "Captures rebar, hold-downs, structural steel braces, and MEP seismic restraint lines",
      ],
      [
        "WUI / Chapter 7A wildfire rules",
        "Project jurisdictional notes and Chapter 7A ignition-resistant exterior specifications",
        "Separates rated roofing, ember-resistant vents, decking, and exterior cladding when specified",
      ],
      [
        "DIR prevailing wage",
        "Applicable Department of Industrial Relations wage determination and craft schedules",
        "Applies stated public-works wage rates only on covered public projects when supplied",
      ],
      [
        "CSLB licensing & local permits",
        "City or county permit notes and contractor scope boundaries",
        "We estimate documented scope only; contractor licensing and permits stay with you",
      ],
    ],
  },
  locationInputs: {
    title: "How California Project Location Changes Estimate Inputs",
    intro:
      "Rather than guessing with generic state multipliers, we tie your estimate to verifiable inputs on your bid package.",
    items: [
      {
        title: "Project ZIP Code",
        body: "Identifies the metro or county pricing basis using RSMeans data, CostWorks, or your local vendor quotes.",
      },
      {
        title: "Labor & Wage Basis",
        body: "Applies regional crew rates, your in-house labor rates, or the DIR determination supplied for public bids.",
      },
      {
        title: "Material Specifications",
        body: "Prices the exact architectural, Title 24, or Chapter 7A products called out in your specifications.",
      },
      {
        title: "Bid Alternates & Addenda",
        body: "Breaks out unit prices, deductive alternates, and addenda revisions to match your owner bid form.",
      },
    ],
  },
  regions: {
    title: "California Regions and Cities We Serve Remotely",
    intro:
      "We support California contractors statewide without a local office. Open a published metro page below for city-specific code and permitting notes, or submit plans from any regional ZIP code.",
    groups: [
      {
        region: "Southern California",
        note: "Coastal, basin, and high-density commercial, multifamily, and public bids",
        cities: [
          { name: "Los Angeles", href: "/california/los-angeles-construction-estimating/" },
          { name: "San Diego", href: "/california/san-diego-construction-estimating/" },
          { name: "Long Beach" },
          { name: "Anaheim" },
          { name: "Irvine" },
        ],
      },
      {
        region: "Bay Area",
        note: "Infill multifamily, seismic retrofit, tech, and life-science scopes",
        cities: [
          { name: "San Francisco", href: "/california/san-francisco-construction-estimating/" },
          { name: "Oakland" },
          { name: "San Jose" },
        ],
      },
      {
        region: "Inland Empire",
        note: "Large-footprint tilt-up logistics, warehouses, and industrial corridors",
        cities: [{ name: "Riverside" }, { name: "San Bernardino" }],
      },
      {
        region: "Central Valley & Capital Region",
        note: "Institutional, healthcare, agricultural industrial, and residential growth",
        cities: [{ name: "Sacramento" }, { name: "Fresno" }, { name: "Bakersfield" }],
      },
    ],
  },
  projectTypes: {
    title: "Construction Estimating for California Project Types",
    intro: "Click into the service category that matches your building type and estimating deliverable.",
    cards: [
      {
        title: "Commercial Construction Estimating",
        body: "Core-and-shell offices, retail centers, DSA-reviewed schools, healthcare clinics, and tech tenant improvements.",
        href: "/commercial-estimating-service/",
      },
      {
        title: "Residential Cost Estimating",
        body: "Custom hillside homes, ADUs, townhomes, and multi-story podium residential developments.",
        href: "/residential-estimating-services/",
      },
      {
        title: "Industrial & Logistics Estimating",
        body: "Tilt-up distribution shells, cold storage, manufacturing plants, and high-bay MEP packages.",
        href: "/industrial-estimating-services/",
      },
      {
        title: "Renovation & Tenant Improvements",
        body: "Selective interior demolition, seismic upgrades, facade updates, and occupied-building phasing.",
        href: "/renovation-estimating-services/",
      },
      {
        title: "Construction Takeoff Services",
        body: "Quantity-only material takeoffs across divisions so your purchasing team can solicit vendor quotes.",
        href: "/construction-takeoff-services/",
      },
      {
        title: "MEP & Blueprint Estimating",
        body: "Combined mechanical, electrical, HVAC, and plumbing bids directly from PDF or DWG drawings.",
        href: "/mep-estimating-services/",
      },
    ],
  },
  tradeCoverage: {
    title: "Trade Estimating and Takeoff Services Across California",
    intro: "Order a single trade takeoff or select multiple divisions for your California bid package.",
    groups: [
      {
        label: "Structure & Shell",
        links: [
          { title: "Concrete Estimating", href: "/concrete-estimating-services/" },
          { title: "Rebar Estimating", href: "/rebar-estimating-services/" },
          { title: "Masonry Estimating", href: "/masonry-estimating-services/" },
          { title: "Framing Estimating", href: "/framing-estimating-services/" },
          { title: "Structural Steel Estimating", href: "/structural-steel-estimating-services/" },
          { title: "Roofing Estimating", href: "/roofing-estimating-services/" },
        ],
      },
      {
        label: "Interior & Exterior Finishes",
        links: [
          { title: "Drywall Estimating", href: "/drywall-estimating-services/" },
          { title: "Flooring Estimating", href: "/flooring-estimating-services/" },
          { title: "Painting Estimating", href: "/painting-estimating-services/" },
          { title: "Insulation Estimating", href: "/insulation-estimating-services/" },
          { title: "Waterproofing Estimating", href: "/waterproofing-estimating-services/" },
          { title: "Fireproofing Estimating", href: "/fireproofing-estimating-services/" },
          { title: "Openings Estimating", href: "/openings-estimating-services/" },
        ],
      },
      {
        label: "MEP & Sitework",
        links: [
          { title: "Electrical Estimating", href: "/electrical-estimating-services/" },
          { title: "HVAC Estimating", href: "/hvac-estimating-services/" },
          { title: "Mechanical Estimating", href: "/mechanical-estimating-services/" },
          { title: "Duct Takeoff Services", href: "/duct-takeoff-services/" },
          { title: "Plumbing Estimating", href: "/plumbing-estimating-services/" },
          { title: "Sitework Estimating", href: "/sitework-estimating-services/" },
          { title: "Landscape Estimating", href: "/landscape-estimating-services/" },
        ],
      },
    ],
  },
  workflow: {
    title: "How We Prepare a California Construction Estimate",
    intro: "Four clear steps take your bid package from upload to checked Excel and PDF files.",
    steps: [
      {
        title: "1. Submit your bid package",
        body: "Upload PDF or DWG drawings, Title 24 forms, specifications, addenda, ZIP code, and bid date.",
      },
      {
        title: "2. Approve your free quote",
        body: "We check sheet completeness and confirm your fixed fee and delivery timeline before starting.",
      },
      {
        title: "3. Digital takeoff & local pricing",
        body: "We measure selected trades and apply agreed California ZIP-code pricing or supplied DIR rates.",
      },
      {
        title: "4. Second-estimator check",
        body: "A senior estimator verifies quantities, totals, and exclusions before sending Excel, PDF, and markups.",
      },
    ],
    prompt: "Have California plans waiting for takeoff or bid pricing?",
    cta: "Upload California Plans",
  },
  deliverablesAndInputs: {
    receiveTitle: "What California Contractors Receive",
    receiveItems: [
      { title: "Itemized Excel workbook", body: "Editable unit rates, quantities, labor hours, and separate overhead and profit lines." },
      { title: "Formatted PDF summary", body: "Clean division or trade breakdown ready for bid-day review." },
      { title: "Color-coded plan markups", body: "Visual PDF overlays confirming every wall, slab, fixture, and linear run measured." },
      { title: "Assumptions & exclusions log", body: "Written notes detailing code/energy basis, missing details, and allowances." },
    ],
    sendTitle: "What to Send With Your California Bid Package",
    sendDrawings: [
      "Architectural, structural, MEP, and civil plans (PDF or DWG)",
      "Division specs, finish schedules, and issued addenda",
      "Title 24 energy compliance forms and WUI or seismic notes, when relevant",
    ],
    sendDetails: [
      "California project ZIP code and bid due date",
      "Selected trades and takeoff-only vs. full estimate preference",
      "DIR prevailing-wage determination or vendor quotes, when applicable",
    ],
  },
  pricingAndNearby: {
    pricingTitle: "California Estimating Pricing and Turnaround",
    pricingIntro:
      "You see and approve your fixed quote before we start. Most complete single-trade and commercial packages deliver in 24 to 48 hours; large multi-building sets or incomplete energy/structural sheets take longer.",
    columns: ["Quote factor", "How it affects your quote"],
    rows: [
      ["Drawing count & trade scope", "Single-trade takeoffs cost less than full multi-division commercial bids"],
      ["Plan & Title 24 completeness", "Complete schedules and energy forms eliminate manual clarification delays"],
      ["DIR wage determinations", "Public-works wage schedules add craft-by-craft labor verification"],
      ["Requested delivery date", "Note urgent bid dates when uploading so we confirm capacity upfront"],
    ],
    pricingHref: "/pricing/",
    pricingLinkLabel: "View Pricing & Monthly Plans",
    nearbyTitle: "Remote Estimating Beyond California",
    nearbyIntro: "Bidding across state lines in the West? We price all 50 states remotely using your project ZIP code.",
    nearbyStates: ["Nevada", "Arizona", "Oregon", "Colorado", "Texas"],
  },
  faq: {
    title: "California Construction Estimating FAQs",
    items: [
      {
        question: "What do California construction estimating services include?",
        answer:
          "You receive digital quantity takeoffs, ZIP-code-based labor and material pricing, color-coded PDF plan markups, an editable Excel estimate, a PDF summary, and a written assumptions and exclusions log verified by a second estimator.",
      },
      {
        question: "Do you account for California Title 24 energy and climate-zone notes?",
        answer:
          "Yes, we follow the Title 24 edition, California climate zone (1 through 16), and energy compliance sheets included in your uploaded drawings and specifications. We price what your documents specify rather than certifying code compliance.",
      },
      {
        question: "Can you apply a California DIR prevailing-wage determination?",
        answer:
          "Yes, send the applicable Department of Industrial Relations wage determination with your public-works bid package and we apply those craft rates to the labor lines. You confirm which determination governs your project.",
      },
      {
        question: "Do you include seismic anchorage and WUI Chapter 7A items?",
        answer:
          "Yes, whenever your structural sheets, MEP details, or architectural specs call out seismic bracing, hold-downs, or Chapter 7A ignition-resistant roofing, vents, and siding, we measure and itemize those exact components.",
      },
      {
        question: "Do you hold a CSLB contractor license or pull California permits?",
        answer:
          "No, Construction Estimations estimates from plans remotely and does not hold a CSLB license, pull permits, or perform construction. Licensing and permitting remain the contractor's responsibility.",
      },
      {
        question: "Do you have a local office in Los Angeles, San Diego, or the Bay Area?",
        answer:
          "No, we operate 100% remotely across California and all 50 states without a physical California office. ZIP-code pricing builds in regional labor and material rates, so you do not need a local office.",
      },
      {
        question: "Is the initial California estimate quote free, and how long does delivery take?",
        answer:
          "Yes, your upfront scope quote is free, while the completed takeoff or estimate is a paid service. Most estimates deliver in 24 to 48 hours after quote approval, though large or incomplete sets can take longer.",
      },
      {
        question: "Can I request a single-trade takeoff or revise an estimate for addenda?",
        answer:
          "Yes, you can order a single-trade takeoff (such as concrete, drywall, framing, or electrical) or a full project estimate, and send addenda later for a scoped revision quote.",
      },
    ],
  },
  finalCta: {
    title: "Send Your California Plans for a Free Quote",
    body: "Upload your PDF or DWG drawings, specifications, and California ZIP code to Construction Estimations. Approve your free quote before work starts.",
    primaryCta: "Upload California Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
