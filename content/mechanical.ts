export const mechanical = {
  seo: {
    title: "Mechanical Estimating Services | Piping & Plant Takeoffs",
    description:
      "Mechanical estimating services and mechanical takeoff quotes for chillers, boilers, pumps, and piping. Upload plans for a free quote in 24 to 48 hours today.",
    path: "/mechanical-estimating-services/",
  },
  hero: {
    title: "Mechanical Estimating Services for Plant Equipment and Piping",
    body: "Chillers, boilers, pumps, cooling towers, and hydronic or steam piping are counted and measured directly from your mechanical drawings and equipment schedules, then priced with local ZIP-code labor and material rates. Mechanical contractors upload plans, review a free quote first, and receive an itemized mechanical estimate in 24 to 48 hours for typical bids.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "EA + LF + LBS", label: "equipment, pipe runs, and specialties" },
      { value: "50 states", label: "remote pricing by ZIP code" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Mechanical Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote before work begins. Completed estimates are paid. NDA available on request. We estimate mechanical scopes only; we do not design systems, pull permits, fabricate, or install equipment.",
  },
  distinction: {
    title: "How Mechanical Estimating Differs From HVAC, Plumbing, and Full MEP",
    intro:
      "Contractors and general estimators often split mechanical bids across separate trade packages. Here is how our mechanical estimating services map to your scope without overlapping other trades.",
    items: [
      {
        title: "Mechanical Estimating Services",
        body: "Covers central plant equipment (chillers, boilers, pumps, cooling towers, heat exchangers), hydronic chilled and heating water piping, steam and condensate lines, refrigeration piping, process piping, valves, specialties, and mechanical rigging allowances.",
        linkHref: "/hvac-estimating-services/",
        linkText: "Compare with HVAC estimating services",
      },
      {
        title: "Mechanical Takeoff Services",
        body: "Delivers pure material quantities (equipment counts, linear feet of pipe by size and material, fittings, valves, hangers, and accessories) when your own estimating team applies labor and markup in-house.",
        linkHref: "/construction-takeoff-services/",
        linkText: "Explore quantity-only construction takeoff services",
      },
      {
        title: "HVAC, Plumbing, and Insulation",
        body: "Sheet-metal ductwork and air distribution belong on our HVAC estimating page, domestic water and sanitary DWV belong in plumbing estimating, and dedicated thermal jacketing belongs in insulation estimating.",
        linkHref: "/plumbing-estimating-services/",
        linkText: "View plumbing estimating services",
      },
      {
        title: "Coordinated Multi-Trade MEP",
        body: "When you are bidding mechanical, electrical, and plumbing together under one general or prime subcontract, our MEP team consolidates all three divisions in a single coordinated workbook.",
        linkHref: "/mep-estimating-services/",
        linkText: "See full MEP estimating services",
      },
    ],
  },
  method: {
    title: "How a Mechanical Estimator Turns Plans Into Pipe, Fitting, and Equipment Lines",
    intro:
      "Every mechanical estimate separates major equipment counts from pipe runs, valves, fittings, and hangers so your field and purchasing teams can verify every number before bid day.",
    note: "Pipe lengths are measured by system, diameter, schedule, and joining method. Fittings, flanges, and valves are tracked separately or by assembly rule so shop fabrication and field installation labor stay transparent.",
    columns: ["Scope Component", "How It Is Measured", "How It Appears in Your Estimate"],
    rows: [
      [
        "Central plant equipment",
        "Counted from mechanical schedules, P&IDs, and plan callouts",
        "Each unit listed by tag, capacity, and rigging or pad notes",
      ],
      [
        "Hydronic, steam, and process piping",
        "Scaled in linear feet by pipe size, material, and schedule",
        "Linear feet grouped by system and diameter",
      ],
      [
        "Valves, strainers, and specialties",
        "Counted from schematics, details, and riser diagrams",
        "Each item counted by size, end connection, and valve type",
      ],
      [
        "Fittings, hangers, and supports",
        "Counted where shown or calculated from spacing rules",
        "Listed on dedicated lines with joining and support assumptions",
      ],
    ],
    example:
      "Illustrative example: a chilled-water plant loop with 120 linear feet of 4-inch welded carbon steel pipe, 80 linear feet of 2-inch copper pipe, 2 base-mounted pumps, and 1 packaged chiller equals 200 linear feet of piping separated by diameter and joining method, plus 3 major equipment tags. Valves, elbows, tees, and hangers are itemized on their own lines rather than buried inside a lump-sum allowance.",
    prompt: "Mechanical bid due soon? Upload your drawings and get a free quote before we start.",
    cta: "Get Mechanical Quote",
  },
  scopes: {
    title: "Mechanical Systems and Takeoff Scopes We Cover",
    intro:
      "Whether you need an independent mechanical takeoff or a complete mechanical cost estimate with labor hours and equipment pricing, we organize every deliverable by system and CSI MasterFormat Division 23.",
    groups: [
      {
        label: "Central Plant & Hydronic Equipment (CSI 23 50 00 - 23 65 00)",
        items: [
          {
            title: "Chillers & Cooling Towers",
            body: "Air-cooled and water-cooled chillers, packaged cooling towers, fluid coolers, expansion tanks, air separators, and chemical shot feeders counted by tag from equipment schedules.",
          },
          {
            title: "Boilers, Burners & Heat Exchangers",
            body: "Condensing and cast-iron boilers, deaerators, plate-and-frame heat exchangers, and flue venting runs measured with breeching sizes and support requirements.",
          },
          {
            title: "Pumps & Hydronic Accessories",
            body: "Base-mounted, inline, and vertical turbine pumps, triple-duty valves, suction diffusers, flexible connectors, and pressure gauges itemized by tag.",
          },
        ],
      },
      {
        label: "Piping, Valves & Specialties (CSI 23 21 00 - 23 23 00)",
        items: [
          {
            title: "Chilled & Heating Water Piping",
            body: "Schedule 40/80 carbon steel, Type L/K copper, and grooved-end piping measured in linear feet by size, with welded, brazed, or grooved fittings separated.",
          },
          {
            title: "Steam, Condensate & Boiler Feed Piping",
            body: "High- and low-pressure steam headers, drip legs, steam traps, pressure-reducing stations, and condensate return pumps measured from schematics and plan views.",
          },
          {
            title: "Refrigeration & Process Piping",
            body: "ACR copper suction, liquid, and hot-gas lines, VRF branch selectors, compressed air, and industrial process loops measured by diameter and insulation class.",
          },
        ],
      },
      {
        label: "Terminal Equipment & Controls Support (CSI 23 05 00 - 23 82 00)",
        items: [
          {
            title: "Air Handlers, Rooftops & Terminal Units",
            body: "AHUs, RTUs, fan-coil units, unit heaters, and hydronic coils counted with piping hookup assemblies when part of the mechanical contract.",
          },
          {
            title: "Pipe Insulation & Hanger Allowances",
            body: "Pipe insulation square footage or linear footage flagged by thickness and jacket type, with links to dedicated insulation takeoff workflows when needed.",
          },
          {
            title: "Test, Balance & Startup Allowances",
            body: "TAB, hydrotesting, flushing, and crane/rigging line items listed clearly as allowances or exclusions based on your project specifications.",
          },
        ],
      },
    ],
  },
  deliverables: {
    title: "What Your Mechanical Estimate Deliverable Includes",
    intro:
      "Every completed mechanical estimate goes through a second-estimator review before delivery and arrives in ready-to-use Excel and PDF formats.",
    columns: ["Deliverable Component", "What It Contains", "How Estimators Use It"],
    rows: [
      [
        "Itemized Excel Takeoff & Cost Sheet",
        "Line-by-line quantities, units, material pricing, labor hours, and subtotals by system or CSI section",
        "Adjust labor rates, add vendor quotes, and roll directly into your bid form",
      ],
      [
        "Color-Coded Marked-Up Plans (PDF)",
        "Highlighted piping runs, equipment counts, and valve tags matched to workbook line IDs",
        "Spot-check scope coverage and hand off clear visuals to field foremen",
      ],
      [
        "Assumptions, Clarifications & Exclusions Log",
        "Explicit notes on missing schedules, unshown hangers, TAB allowances, and scope boundaries",
        "Protect your bid margin and write tighter proposal exclusions",
      ],
      [
        "Optional Overhead & Profit Summary",
        "Separate summary lines for supervision, rigging, overhead, and profit when requested",
        "Keep direct field cost cleanly separated from company markup",
      ],
    ],
  },
  checklist: {
    title: "What to Send for a Faster, Cleaner Mechanical Estimate",
    intro:
      "Upload PDFs, DWG drawings, or a cloud folder link. Including these items upfront helps our mechanical estimators quote accurately and avoid unnecessary RFIs:",
    items: [
      "Mechanical floor plans, roof plans, and mechanical room enlargements (M-sheets)",
      "Mechanical equipment schedules (chillers, boilers, pumps, AHUs, heat exchangers)",
      "Piping schematics, riser diagrams, and P&IDs showing valve and specialty details",
      "Division 23 project specifications and any issued bid addenda",
      "Project ZIP code and target bid date for localized labor and pricing context",
      "Preferred labor rates, union/prevailing-wage rules, or custom Excel templates",
    ],
  },
  process: {
    title: "How Our 3-Step Mechanical Estimating Workflow Works",
    steps: [
      {
        step: "01",
        title: "Upload Plans & Get a Free Quote",
        body: "Send your mechanical drawings, specifications, and bid date through the form below. We review scope complexity and send a flat-fee quote and turnaround time before any work starts.",
      },
      {
        step: "02",
        title: "Takeoff & Cost Build",
        body: "A dedicated mechanical estimator measures piping, fittings, valves, and plant equipment in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK and prices labor and materials using RSMeans data, CostWorks, or your rate sheet.",
      },
      {
        step: "03",
        title: "Second-Estimator Check & Delivery",
        body: "A second estimator audits the quantities, schedules, and exclusions before we deliver your Excel workbook, PDF summary, and marked-up plans within 24 to 48 hours for typical projects.",
      },
    ],
  },
  software: {
    title: "Verified Estimating Software and Pricing Data We Use",
    intro:
      "We do not invent proprietary claims or unverified tools. Our mechanical estimators work with industry-standard digital takeoff and cost platforms so your deliverables reconcile cleanly with standard workflows:",
    tools: [
      {
        name: "Bluebeam Revu",
        role: "PDF plan markup, piping measurement verification, and visual audit trails.",
      },
      {
        name: "PlanSwift & On-Screen Takeoff (OST)",
        role: "Linear pipe scaling, assembly counting, and multi-system takeoff organization.",
      },
      {
        name: "STACK",
        role: "Cloud-based quantity takeoffs and collaborative plan review for multi-bidder teams.",
      },
      {
        name: "RSMeans Data & CostWorks",
        role: "ZIP-code-adjusted unit labor and material cost benchmarks when client rates are not supplied.",
      },
    ],
  },
  customers: {
    title: "Who Uses Our Mechanical Estimating Services",
    intro:
      "Our remote mechanical estimators support bid teams across all 50 US states when schedules tighten or in-house capacity is stretched thin.",
    cards: [
      {
        title: "Mechanical & Pipefitting Contractors",
        body: "Subcontractors bidding chilled-water plants, boiler retrofits, and process piping packages who need fast, double-checked pipe and valve quantities before bid day.",
      },
      {
        title: "General Contractors & CM Firms",
        body: "Preconstruction teams budgeting central plant upgrades, comparing subcontractor bids, or validating CSI Division 23 scope on commercial and institutional builds.",
        linkHref: "/commercial-estimating-service/",
        linkText: "Explore commercial estimating services",
      },
      {
        title: "Industrial & Healthcare Facilities",
        body: "Owners and industrial contractors pricing boiler replacements, compressed air headers, steam loops, and utility upgrades with clear equipment and rigging allowances.",
        linkHref: "/industrial-estimating-services/",
        linkText: "See industrial estimating services",
      },
      {
        title: "Renovation & Retrofit Teams",
        body: "Contractors phasing plant cutovers inside occupied buildings who need clear tie-in counts, isolation valves, and temporary bypass allowances separated from new piping.",
        linkHref: "/renovation-estimating-services/",
        linkText: "View renovation estimating services",
      },
    ],
  },
  faq: {
    title: "Mechanical Estimating Services FAQs",
    items: [
      {
        question: "What is included in your mechanical estimating services?",
        answer:
          "Our mechanical estimating services include itemized equipment counts (chillers, boilers, pumps, cooling towers, heat exchangers, and air handlers), linear pipe takeoffs by size and material, valve and specialty counts, hanger and fitting allowances, labor and material pricing, and an assumptions and exclusions log.",
      },
      {
        question: "How is mechanical estimating different from HVAC or plumbing estimating?",
        answer:
          "Mechanical estimating focuses on central plant equipment, hydronic chilled and heating water piping, steam and condensate loops, and process or refrigeration piping. Sheet-metal ductwork and air distribution are handled under HVAC estimating, while domestic water, sanitary DWV, and plumbing fixtures are covered under plumbing estimating.",
      },
      {
        question: "Can I order a mechanical takeoff only without labor pricing?",
        answer:
          "Yes. If your estimating team prefers to apply its own shop rates, labor factors, and vendor quotes, you can request a quantity-only mechanical takeoff in Excel with marked-up PDF plans.",
      },
      {
        question: "How do you estimate pipe fittings, valves, and hangers?",
        answer:
          "Valves, strainers, expansion joints, and major specialties are counted directly from schematics, riser diagrams, and mechanical room enlargements. Standard elbows, tees, and pipe hangers are either counted where detailed or calculated using documented spacing and fitting-per-foot rules noted in your assumptions log.",
      },
      {
        question: "Do you provide mechanical engineering, load calculations, or system design?",
        answer:
          "No. Construction Estimations is a construction estimating and quantity takeoff service. We measure and price the mechanical scope shown on your drawings and specifications; we do not perform engineering design, stamped calculations, equipment sizing, commissioning, or field installation.",
      },
      {
        question: "How long does a mechanical estimate take?",
        answer:
          "Typical commercial or retrofit mechanical estimates are delivered in 24 to 48 hours after quote approval. Large central plants, multi-building campuses, or incomplete drawing sets requiring clarifications may take longer, and we confirm the exact delivery date in your free quote.",
      },
      {
        question: "Is the mechanical estimate free?",
        answer:
          "No. Reviewing your plans and providing a price quote for our estimating service is free, with no obligation. Once you approve the quote, the completed takeoff and cost estimate is a paid service.",
      },
      {
        question: "How much do mechanical estimating services cost?",
        answer:
          "Pricing depends on plan count, system complexity (for example, simple rooftop replacement versus multi-chiller central plant), and whether you need a quantity-only takeoff or full cost estimate. Visit our pricing page or upload your plans for an exact flat-fee quote.",
      },
      {
        question: "What file formats can I upload, and will you sign an NDA?",
        answer:
          "You can upload PDF plans, DWG files, specifications, addenda, or share a cloud folder link. Yes, we sign client NDAs on request and keep all project documents confidential.",
      },
    ],
  },
  finalCta: {
    title: "Ready to Price Your Next Mechanical Bid?",
    body: "Upload your mechanical plans, schedules, and specifications below. You will receive a free quote and confirmed turnaround time before any estimating work begins.",
    primaryCta: "Upload Mechanical Plans",
    secondaryCta: "View Pricing Options",
  },
} as const;
