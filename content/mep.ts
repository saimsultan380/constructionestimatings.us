export const mep = {
  seo: {
    title: "MEP Estimating Services | Mechanical, Electrical & Plumbing",
    description:
      "MEP estimating services and takeoffs for mechanical, electrical, HVAC, and plumbing systems. Upload plans for a free quote and 24 to 48 hour remote delivery.",
    path: "/mep-estimating-services/",
  },
  hero: {
    title: "MEP Estimating Services for Mechanical, Electrical & Plumbing",
    body: "Mechanical, electrical, and plumbing systems are measured from your drawing set into strictly separated trade workbooks covering HVAC equipment, ductwork, hydronic and domestic piping, power distribution, lighting, and fixtures. General contractors and MEP trade subcontractors can order a single discipline or a combined MEP package, review a free fixed quote first, and receive Excel and PDF deliverables with color-coded markups in 24 to 48 hours.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "Div 21 to 28", label: "separated by CSI discipline" },
      { value: "50 states", label: "remote ZIP-code pricing" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload MEP Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. Construction Estimations provides estimating and quantity takeoffs from supplied documents; we do not design, engineer, run load calculations, model BIM clashes, install, or commission MEP systems.",
  },
  overview: {
    title: "What MEP Estimating Covers Across Building Systems",
    paragraphs: [
      "In construction preconstruction, MEP stands for Mechanical, Electrical, and Plumbing: the core building systems that govern indoor climate, power, lighting, water supply, and drainage. Because these three disciplines share mechanical rooms, ceiling plenums, utility trenches, and equipment connections, general contractors frequently review them together while trade contractors bid each scope independently.",
      "Our MEP estimating services review your mechanical, electrical, and plumbing sheets against the same architectural backgrounds while keeping every quantity and cost line segregated by trade. You never receive a blended lump sum where hydronic piping is mixed into domestic water or electrical disconnects are buried inside HVAC equipment totals.",
    ],
    columns: ["MEP discipline", "Core systems measured", "Typical takeoff items & units", "Dedicated trade page"],
    rows: [
      [
        "Mechanical (HVAC & Piping)",
        "Heating, cooling, ventilation, sheet-metal duct, hydronic & refrigerant piping",
        "AHUs/RTUs (EA), duct runs (LF, SF, LB), fittings (EA), hydronic pipe (LF), insulation",
        { label: "Mechanical Estimating", href: "/mechanical-estimating-services/" },
      ],
      [
        "Electrical (Power & Lighting)",
        "Service gear, panelboards, feeders, branch raceways, lighting, devices",
        "Switchgear & panels (EA), conduit & wire (LF), fixtures (EA), receptacles & switches (EA)",
        { label: "Electrical Estimating", href: "/electrical-estimating-services/" },
      ],
      [
        "Plumbing (Water & Drainage)",
        "Domestic hot/cold water, sanitary waste & vent, roof storm leaders, fixtures",
        "Piping by material/size (LF), fittings & valves (EA), fixtures & carriers (EA), heaters (EA)",
        { label: "Plumbing Estimating", href: "/plumbing-estimating-services/" },
      ],
    ],
  },
  mechanical: {
    title: "Mechanical Estimating for HVAC, Ductwork, and Piping",
    intro:
      "Mechanical scope spans central heating and cooling equipment, air distribution networks, and closed-loop or condensate piping shown on the M-series drawings and schedules.",
    subsections: [
      {
        heading: "1. HVAC Equipment and Air Terminal Units",
        body: "We count scheduled air handling units (AHUs), rooftop units (RTUs), packaged and split systems, heat pumps, chillers, boilers, cooling towers, furnaces, VRF/VRV condensers and fan coils, VAV boxes, fan-powered terminals, exhaust/supply fans, unit heaters, humidifiers, louvers, dampers, registers, grilles, diffusers, and thermostats directly from mechanical schedules and floor plans.",
      },
      {
        heading: "2. Sheet-Metal and Flexible Ductwork Takeoffs",
        body: "Supply, return, exhaust, and outside-air runs are measured by size and pressure class across rectangular, round, spiral, and flexible ductwork. Elbows, transitions, reducers, tees, offsets, volume/fire dampers, access doors, acoustic duct liner, external thermal wrap, and hangers are itemized in linear feet, surface square feet, or sheet-metal poundage following SMACNA gauge conventions.",
      },
      {
        heading: "3. Mechanical and Hydronic Piping Systems",
        body: "Chilled-water, heating-water, condenser-water, refrigerant, and equipment condensate piping are measured by pipe diameter, material, and fitting count, including flanges, valves, strainers, expansion joints, air separators, expansion tanks, pumps, vibration isolators, and pipe insulation. Mechanical hydronic piping is always kept separate from domestic plumbing water lines.",
      },
    ],
    links: [
      { label: "Explore HVAC Estimating Services", href: "/hvac-estimating-services/" },
      { label: "Explore Duct Takeoff Services", href: "/duct-takeoff-services/" },
      { label: "Explore Mechanical Estimating Services", href: "/mechanical-estimating-services/" },
    ],
  },
  electrical: {
    title: "Electrical Estimating for Power, Lighting, and Low Voltage",
    intro:
      "Electrical takeoffs reconcile one-line riser diagrams and panel schedules with floor-plan power, lighting, and technology sheets so gear, raceways, and branch devices align.",
    subsections: [
      {
        heading: "1. Power Distribution and Service Gear",
        body: "Main switchgear, switchboards, distribution panels, branch panelboards, dry-type transformers, circuit breakers, safety disconnects, motor control centers (MCCs), starters, automatic transfer switches, busways, metering gear, and grounding/bonding assemblies are itemized from one-line diagrams and electrical equipment schedules.",
      },
      {
        heading: "2. Conduit, Raceways, and Conductors",
        body: "Feeder and branch runs are measured in linear feet across EMT, rigid metal (RMC), PVC, and flexible conduit, wireways, cable trays, junction/pull boxes, fittings, and hangers, paired with conductor sizes and wire counts. Where branch home-run routing is schematic rather than drawn to scale, pathway lengths are derived using documented routing assumptions rather than undocumented guesses.",
      },
      {
        heading: "3. Interior, Exterior, and Life-Safety Lighting",
        body: "Recessed troffers, downlights, linear pendants, surface-mounted industrial fixtures, exterior site poles, wall packs, emergency battery units, and exit signs are counted by fixture type tag alongside occupancy sensors, daylight harvesting photo-controls, dimmers, and lighting control panels.",
      },
      {
        heading: "4. Wiring Devices, Low-Voltage, and Fire Alarm",
        body: "Duplex receptacles, GFCI/weather-resistant outlets, floor boxes, dedicated appliance circuits, and mechanical motor power connections are counted per sheet. Structured data/communications cabling, security/CCTV, access control, audio-visual rough-ins, and fire alarm control panels, smoke/heat detectors, pull stations, and horn/strobes are included when drawn on the supplied sheets and specified in your approved quote.",
      },
    ],
    linkLabel: "Explore dedicated Electrical Estimating Services",
    linkHref: "/electrical-estimating-services/",
  },
  plumbing: {
    title: "Plumbing Estimating for Water, Drainage, and Fixtures",
    intro:
      "Plumbing takeoffs trace horizontal floor-plan runs and vertical isometric riser diagrams to capture above-slab and under-slab piping, fittings, valves, and terminal fixtures.",
    subsections: [
      {
        heading: "1. Domestic Water Supply and Recirculation",
        body: "Cold-water, hot-water, and hot-water return piping are measured by pipe material (copper, PEX, CPVC, ductile iron) and diameter, including water service entry assemblies, meters, backflow preventers, pressure-reducing valves (PRVs), isolation shutoffs, fittings, domestic pipe insulation, and clevis or trapeze hangers.",
      },
      {
        heading: "2. Sanitary Waste, Vent, and Building Storm Drainage",
        body: "Underground and above-grade soil, waste, and vent piping, sanitary stacks, floor drains, trench drains, cleanouts, P-traps, and duplex sewage/sump ejectors are measured separately from internal roof drains, overflow drains, and storm leaders. Building storm plumbing inside the footprint is kept distinct from exterior civil stormwater utilities.",
      },
      {
        heading: "3. Plumbing Fixtures, Heaters, and Specialty Piping",
        body: "Water closets, urinals, lavatories, sinks, faucets, flush valves, wall carriers, showers, drinking fountains, commercial water heaters, storage tanks, recirculation pumps, and grease or oil interceptors are counted against fixture schedules. Natural gas, medical gas, compressed air, and lab/process piping are quantified when detailed on the plumbing drawings and included in scope.",
      },
    ],
    linkLabel: "Explore dedicated Plumbing Estimating Services",
    linkHref: "/plumbing-estimating-services/",
  },
  relatedSystems: {
    title: "Fire Protection, Controls, and Other Related Building Systems",
    intro:
      "Adjacent building systems often overlap with MEP drawings. Separating and qualifying them upfront prevents double-counting or missed subcontractor packages.",
    cards: [
      {
        title: "Fire Sprinkler vs. Fire Alarm",
        body: "Wet and dry fire sprinkler heads, branch lines, risers, and fire department connections (Division 21) are hydraulic piping scopes estimated when fire-protection sheets are provided. Fire alarm panels, detectors, and strobes (Division 28) are electrical life-safety systems, never blended together.",
      },
      {
        title: "Building Automation & Controls",
        body: "Thermostats, sensors, actuators, control panels, and BAS/BMS interface wiring shown on mechanical or Div 25 control sheets are quantified to the extent detailed on the drawings, with proprietary programming noted in assumptions.",
      },
      {
        title: "Mechanical Insulation vs. Fireproofing",
        body: "Duct wrap, acoustic duct liner, and chilled/hot pipe insulation belong to mechanical/plumbing scopes. Architectural wall batt insulation and structural spray-applied fireproofing are separate building trades.",
        linkLabel: "See Fireproofing Estimating",
        href: "/fireproofing-estimating-services/",
      },
      {
        title: "Five Distinct Piping Categories",
        body: "We separate mechanical hydronic piping, domestic water piping, sanitary waste/vent, internal roof storm piping, and specialty gas/process piping into independent tabs so material specs and labor crafts never collide.",
      },
    ],
    prompt: "Need one MEP trade or all three priced from your plan set? Request a free quote first.",
    cta: "Get My MEP Quote",
  },
  takeoffVsEstimate: {
    title: "MEP Quantity Takeoffs vs. Complete MEP Cost Estimates",
    intro:
      "Measured quantities and priced cost estimates are two distinct deliverables. Your quote specifies exactly which level of detail you want.",
    columns: ["Deliverable option", "What is included", "Who typically orders it"],
    rows: [
      [
        "Quantity-Only / Material Takeoff",
        "Itemized equipment counts, fixture schedules, pipe/duct/conduit lengths, fittings, and marked-up plans without dollar pricing",
        "MEP subcontractors who apply their own vendor discounts and internal crew labor factors",
      ],
      [
        "Single-Trade Cost Estimate",
        "Complete takeoff plus ZIP-code material costs, labor hours, equipment rentals, and separate O&P for Mechanical, Electrical, or Plumbing alone",
        "Specialty contractors bidding their specific CSI division on commercial or industrial tenders",
      ],
      [
        "Combined Multi-Trade MEP Estimate",
        "Coordinated workbook containing separated Mechanical, Electrical, and Plumbing quantity and cost tabs from one drawing set",
        "General contractors, design-build teams, and developers validating sub bids and MEP budgets",
      ],
    ],
    takeoffLinkLabel: "Learn more on our Construction Takeoff Services page",
    takeoffHref: "/construction-takeoff-services/",
  },
  measurementAndCoordination: {
    title: "How MEP Quantities Are Measured and Coordinated Across Drawings",
    intro:
      "Accurate MEP estimating requires cross-checking floor plans against schedules, riser diagrams, and inter-trade connections.",
    measurementRows: [
      ["Mechanical units", "Equipment & terminals in EA; duct runs in LF, surface SF, and sheet-metal LB; hydronic piping in LF with fitting counts in EA"],
      ["Electrical units", "Switchgear, panels, lighting, and devices in EA; conduit, cable tray, feeders, and branch conductors in LF"],
      ["Plumbing units", "Fixtures, carriers, valves, interceptors, and heaters in EA; water, sanitary, vent, storm, and gas piping in LF by size"],
    ],
    coordinationPoints: [
      "Equipment cross-checks: Mechanical chillers, RTUs, pumps, and electric water heaters are checked against electrical power plans to verify disconnects and feeder connections are captured.",
      "Schedule vs. plan reconciliation: When a fixture or panel appears on the floor plan without a matching schedule row (or vice versa), we flag the discrepancy in your assumptions log.",
      "Riser and one-line verification: Vertical shaft drops between floors are measured from plumbing isometrics, mechanical risers, and electrical one-line diagrams rather than flat plan views alone.",
      "Scope boundary honesty: Our document review flags quantity gaps and overlaps visible in the supplied plans for estimating accuracy; it does not replace licensed MEP engineering or 3D BIM clash detection.",
    ],
  },
  projectTypes: {
    title: "MEP Estimating for Residential, Commercial, and Industrial Projects",
    intro:
      "System density and specification requirements shift dramatically depending on occupancy and building function.",
    groups: [
      {
        title: "Multifamily, Apartments & Custom Residential",
        body: "Repeating unit HVAC splits or heat pumps, stacked sanitary/water risers, multi-meter electrical banks, and corridor ventilation broken out per unit type and building level.",
        linkLabel: "Residential Cost Estimating",
        href: "/residential-estimating-services/",
      },
      {
        title: "Offices, Retail, Restaurants & Hospitality",
        body: "Packaged rooftop units, VAV zoning, commercial kitchen grease interceptors and hood make-up air, architectural lighting controls, and three-phase power panels.",
        linkLabel: "Commercial Estimating Services",
        href: "/commercial-estimating-service/",
      },
      {
        title: "Healthcare, Labs & Educational Facilities",
        body: "High-air-change AHU systems, hydronic four-pipe loops, emergency generator transfer switches, hospital-grade receptacles, and specialized medical or lab piping where drawn.",
        linkLabel: "Industrial Estimating Services",
        href: "/industrial-estimating-services/",
      },
      {
        title: "Tenant Improvements, Remodels & Core-and-Shell",
        body: "Relocating diffusers and sprinkler heads, tying new restroom groups into existing base-building wet columns, and extending branch circuits from existing landlord panels.",
        linkLabel: "Renovation Estimating Services",
        href: "/renovation-estimating-services/",
      },
    ],
  },
  csiAndCodes: {
    title: "CSI MasterFormat Divisions and Reference Codes for MEP",
    intro:
      "Estimates follow CSI MasterFormat numbering and follow the code editions cited in your project specifications.",
    columns: ["CSI MasterFormat division", "Typical scope organized under division", "Authoritative codes & standards referenced on plans"],
    rows: [
      ["Division 21: Fire Suppression", "Wet/dry sprinkler heads, mains, branch lines, risers, valves (when drawn)", "NFPA 13 / NFPA 13R sprinkler installation standards"],
      ["Division 22: Plumbing", "Domestic water, sanitary waste/vent, internal storm drains, fixtures, heaters", "International Plumbing Code (IPC) & Uniform Plumbing Code (UPC)"],
      ["Division 23: HVAC", "Heating, cooling, ventilation equipment, ductwork, hydronic piping, insulation", "International Mechanical Code (IMC), SMACNA, & ASHRAE guidance"],
      ["Division 25: Integrated Automation", "Building automation controls, sensors, actuators (when specified in scope)", "Project BAS sequences of operation and control schedules"],
      ["Division 26: Electrical", "Service distribution, switchgear, conduit, wire, interior/site lighting, devices", "National Electrical Code (NEC / NFPA 70)"],
      ["Divisions 27 & 28: Comms & Safety", "Structured cabling, data rough-ins, security, and fire alarm systems (when drawn)", "NFPA 72 (National Fire Alarm and Signaling Code) & TIA specs"],
    ],
    note: "Estimates reflect the drawings and specifications supplied. System design, load sizing, and code compliance certification remain the responsibility of the licensed engineer of record and authority having jurisdiction (AHJ).",
  },
  processAndTools: {
    processTitle: "Our MEP Estimating Process From Plans to Final Deliverables",
    steps: [
      { step: "01", title: "Drawing & Spec Review", body: "We inspect M, E, P, FP, and architectural sheets, schedules, and addenda to confirm included trades and send a free fixed quote." },
      { step: "02", title: "Calibrated Trade Takeoffs", body: "Dedicated estimators measure Mechanical, Electrical, and Plumbing on separated layers using Bluebeam Revu, PlanSwift, On-Screen Takeoff, and STACK." },
      { step: "03", title: "ZIP-Code Costing & Quotes", body: "When pricing is requested, quantities are extended using RSMeans data, CostWorks, regional labor rates, and any vendor equipment quotes you supply." },
      { step: "04", title: "Second-Estimator Check", body: "A senior estimator audits fixture/panel counts against schedules, verifies riser drops, reviews written assumptions, and delivers Excel + PDF files." },
    ],
  },
  deliverablesAndInputs: {
    deliverablesTitle: "What You Receive With an MEP Estimate",
    deliverables: [
      { title: "Segregated Excel workbook", body: "separate Mechanical, Electrical, and Plumbing tabs with live formulas" },
      { title: "PDF summary & bid reports", body: "clean division totals ready for internal review or bid submission" },
      { title: "Color-coded marked-up plans", body: "visual PDF overlays showing counted fixtures, gear, duct, pipe, and conduit" },
      { title: "Material & labor splits", body: "unit material prices and installation crew hours when pricing is in scope" },
      { title: "Assumptions & exclusions log", body: "transparent notes on unscheduled gear, routing assumptions, and addenda" },
      { title: "Separate overhead & profit", body: "isolated markup lines so you control final margin adjustments" },
    ],
    inputsTitle: "Drawings and Information Needed for MEP Estimating",
    inputGroups: [
      { label: "Mechanical sheets", items: "HVAC floor plans, ductwork & hydronic piping layouts, equipment schedules, control diagrams" },
      { label: "Electrical sheets", items: "Power & lighting floor plans, one-line riser diagrams, panelboards, fixture & gear schedules" },
      { label: "Plumbing sheets", items: "Under-slab & above-grade plumbing plans, water/sanitary isometric risers, fixture schedules" },
      { label: "Project details", items: "Architectural backgrounds, specifications, addenda, ZIP code, bid deadline, and required trades" },
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "MEP Estimating Pricing and Turnaround",
    pricingIntro:
      "Every upload begins with a free quote before work starts. Most single-trade and standard MEP packages are completed in 24 to 48 hours, while large hospital, industrial, or multi-tower sets are scheduled upfront based on your deadline.",
    factors: [
      ["Trades included", "Ordering one discipline (e.g., Electrical only) costs less than a full Div 21-28 package"],
      ["Sheet count & system density", "High-density healthcare, laboratory, or plant drawings require more takeoff hours than open retail shells"],
      ["Quantity-only vs. priced estimate", "Material/quantity takeoffs finish faster than full labor-and-material cost estimates"],
      ["Schedule & riser completeness", "Complete equipment schedules and one-line diagrams streamline verification"],
    ],
    pricingLinkLabel: "Review our Estimating Pricing & Plans",
    pricingHref: "/pricing/",
    coverageTitle: "Nationwide MEP Estimating Services Across the United States",
    coverageBody:
      "Construction Estimations works remotely with MEP subcontractors, mechanical and electrical contractors, plumbing firms, and general contractors in all 50 U.S. states. When cost estimating is part of your scope, ZIP-code pricing adjusts material and labor rates to the project location without requiring a local office or site visit.",
  },
  faq: {
    title: "Frequently Asked Questions About MEP Estimating Services",
    items: [
      {
        question: "What are MEP estimating services?",
        answer:
          "MEP estimating services measure and price a building's Mechanical (HVAC, ductwork, hydronic piping), Electrical (power distribution, conduit, wiring, lighting), and Plumbing (domestic water, sanitary waste/vent, storm, fixtures) systems from construction drawings into separated trade workbooks.",
      },
      {
        question: "Can I request mechanical, electrical, or plumbing estimates separately?",
        answer:
          "Yes, you can order a single trade, such as HVAC only, electrical only, or plumbing only, or request a combined multi-trade MEP estimate from the full drawing set. Your free quote confirms the exact disciplines included before work starts.",
      },
      {
        question: "What is the difference between an MEP takeoff and an MEP estimate?",
        answer:
          "An MEP takeoff delivers measured item counts and linear/surface quantities (EA, LF, SF, LB) plus color-coded plan markups without dollar pricing. An MEP cost estimate extends those quantities with local ZIP-code material prices, installation labor hours, equipment costs, and separate overhead and profit lines.",
      },
      {
        question: "Does MEP estimating include HVAC, ductwork, and mechanical piping?",
        answer:
          "Yes, HVAC equipment, sheet-metal and flexible ductwork, air terminals, and mechanical hydronic or refrigerant piping make up the core mechanical portion (CSI Division 23) of an MEP estimate, kept distinct from domestic plumbing piping.",
      },
      {
        question: "Are fire sprinkler and fire alarm systems included in an MEP estimate?",
        answer:
          "When fire-protection drawings or life-safety electrical sheets are supplied and included in your approved quote, we quantify both, keeping hydraulic fire sprinkler piping and heads (Division 21) strictly separated from electrical fire alarm panels, detectors, and notification devices (Division 28).",
      },
      {
        question: "Are low-voltage, data, and building automation controls automatically included?",
        answer:
          "Low-voltage structured cabling, security, audio-visual rough-ins, and BAS controls are included when they are detailed on the supplied drawings and confirmed in your quote scope, rather than assumed automatically on every base MEP bid.",
      },
      {
        question: "Do you perform MEP system design, electrical load calculations, or BIM clash detection?",
        answer:
          "No, Construction Estimations provides quantity takeoff and cost estimating services only. We measure and price specified systems from your supplied plans and schedules; we do not engineer systems, perform load sizing, run 3D BIM clash detection, install work, or certify code compliance.",
      },
      {
        question: "How much do MEP estimating services cost and how fast is turnaround?",
        answer:
          "Fees depend on the number of trades selected, drawing sheet count, system complexity, and whether you choose takeoff-only or full pricing. You receive a free fixed quote upfront, and most MEP takeoffs and estimates are delivered in 24 to 48 hours.",
      },
      {
        question: "What happens if the MEP drawings are schematic or missing schedules?",
        answer:
          "When plans are preliminary or lack complete schedules and routing sizes, we label the deliverable preliminary and document every assumption, exclusion, and clarification item in writing so your team knows exactly where allowances apply.",
      },
      {
        question: "What drawings do I need to upload for an MEP estimate?",
        answer:
          "Upload your Mechanical, Electrical, and Plumbing floor plans (PDF or DWG), equipment and fixture schedules, electrical one-line diagrams, plumbing riser diagrams, project specifications, any issued addenda, your project ZIP code, and your bid due date.",
      },
    ],
  },
  finalCta: {
    title: "Request a Free Quote for Your MEP Project",
    body: "Upload your M, E, and P plans along with schedules and specifications. Let us know whether you need one trade or a full MEP package, and receive a free fixed quote before work begins.",
    primaryCta: "Upload MEP Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Segregated Excel & PDF trade deliverables in 24 to 48 hours.",
  },
} as const;
