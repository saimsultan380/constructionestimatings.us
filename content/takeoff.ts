export const takeoff = {
  seo: {
    title: "Construction Takeoff Services | Quantity Takeoff Service",
    description:
      "Construction takeoff services for material and quantity takeoffs by trade or CSI division. Upload plans, get a free quote, and 24 to 48 hour remote delivery.",
    path: "/construction-takeoff-services/",
  },
  hero: {
    title: "Construction Takeoff Services for Accurate Project Quantities",
    body: "Architectural, structural, civil, and MEP drawings are calibrated and measured into itemized counts, linear feet, areas, and volumes organized by trade or CSI MasterFormat. General contractors, trade subcontractors, builders, and developers upload plans, review a free fixed quote first, and receive Excel quantity sheets with color-coded plan markups in 24 to 48 hours.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "EA + LF + SF + CY", label: "measured in purchasing units" },
      { value: "50 states", label: "remote nationwide service" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Plans for Takeoff",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. We measure quantities remotely from supplied plans, specs, and addenda; we do not perform physical site surveys, installation, or construction.",
  },
  overview: {
    title: "Professional Construction Takeoff Services for Every Project Scope",
    paragraphs: [
      "A reliable bid starts with verified quantities pulled directly from the construction documents. Our construction takeoff services convert PDF, DWG, and image plan sets into clean, traceable spreadsheets so your estimating team or purchasing manager can request supplier quotes, compare subcontractor bids, or plug numbers straight into your internal cost codes.",
      "Every assignment is scoped to match what you actually need. You can request a material-only list for a single specialty trade, a multi-trade quantity takeoff organized by CSI division, preliminary quantities from design-development drawings, or a combined takeoff and cost estimate when labor and material pricing are part of your scope.",
    ],
    scopeOptionsLabel: "Ways to structure your takeoff",
    scopeOptions: [
      "Material-only takeoff (MTO) for supplier RFQs",
      "Quantity takeoff (QTO) by assembly and unit",
      "Single-trade takeoff for specialty subcontractors",
      "Multi-trade takeoff grouped by CSI MasterFormat",
      "Preliminary takeoff from early design sets",
      "Takeoff plus ZIP-code material and labor pricing",
    ],
  },
  distinctions: {
    title: "Material Takeoff vs. Quantity Takeoff vs. Construction Estimating",
    intro:
      "Contractors often hear these deliverables used interchangeably, yet each answers a different preconstruction question and includes a distinct level of detail.",
    columns: ["Deliverable", "What it contains", "Primary question it answers", "When to order it"],
    rows: [
      [
        "Material Takeoff (MTO)",
        "Physical materials, product specs, grades, dimensions, piece counts, and separate waste lines",
        "How much material do we need to buy from suppliers?",
        "Sending bills of material to lumber yards, supply houses, or fabricators",
      ],
      [
        "Quantity Takeoff (QTO)",
        "All measured work items from drawings (excavation CY, formwork SF, concrete CY, finishes SF)",
        "What is the total measurable volume and area of work on the plans?",
        "Feeding quantities into your own crew production rates and estimating sheets",
      ],
      [
        "Bill of Quantities (BOQ)",
        "Standardized tender schedule itemizing descriptions, units, and quantities for uniform bidding",
        "How do owners and general contractors compare competing bids apples-to-apples?",
        "Structured tender packages (see our Quantity Surveyor Services for BOQ support)",
      ],
      [
        "Construction Cost Estimate",
        "Measured QTO multiplied by ZIP-code material, labor, and equipment unit rates",
        "What is the projected direct and indirect cost to build this scope?",
        "Budgeting, design-stage cost checks, and validating subcontractor pricing",
      ],
      [
        "Bid Estimate",
        "Complete priced estimate plus general conditions, allowances, contingency, and overhead & profit",
        "What final bid number can we submit and defend on bid day?",
        "Turnkey tender submissions when your estimating calendar is full",
      ],
    ],
    boqLinkLabel: "Explore Quantity Surveyor Services for structured BOQ packages",
    boqHref: "/quantity-surveyor-services/",
  },
  measurement: {
    title: "What We Measure in a Construction Takeoff",
    intro:
      "Every drawing dimension is calibrated against stated sheet scales and converted into the exact unit of measure used by field crews and material distributors. Net measured quantities stay separate from waste allowances so you retain full control over overage percentages.",
    columns: ["Measurement type", "Standard units", "How quantities are derived from plans", "Typical trade examples"],
    rows: [
      [
        "Count-based items",
        "EA (Each), Sets",
        "Tagged symbol-by-symbol against architectural, finish, and MEP schedules",
        "Doors, hardware sets, plumbing fixtures, light fixtures, VAV boxes, anchor bolts",
      ],
      [
        "Linear runs",
        "LF (Linear Feet)",
        "Traced along continuous centerlines or wall perimeters with vertical drops added from sections",
        "Wall framing plates, curb and gutter, piping, conduit, ductwork, base trim, rebar",
      ],
      [
        "Surface areas",
        "SF (Square Feet), SY (Square Yards)",
        "Polygon measurements across floor plans and elevations, deducting scheduled openings where standard",
        "Drywall partitions, roofing membranes, paint, tile, paving, exterior cladding, formwork",
      ],
      [
        "Volumes",
        "CF (Cubic Feet), CY (Cubic Yards)",
        "Measured surface areas multiplied by section depth or cut-and-fill contour depths, converted to CY",
        "Concrete slabs and footings, trench excavation, structural fill, aggregate base, demolition debris",
      ],
      [
        "Weight & board footage",
        "LB (Pounds), TON (Tons), BF (Board Feet)",
        "Linear lengths multiplied by standard AISC member weights or nominal lumber cross-sections",
        "Wide-flange steel beams, reinforcing steel tonnage, asphalt paving, dimensional framing lumber",
      ],
    ],
    examplesTitle: "Worked Takeoff Calculation Examples (Illustrative)",
    examples: [
      {
        heading: "1. Concrete Slab Volume (Net CY vs. Waste Allowance)",
        body: "A warehouse slab section measures 60 ft long by 45 ft wide at 6 inches (0.5 ft) thick. Surface area is 60 x 45 = 2,700 SF. Net volume is 2,700 SF x 0.5 ft = 1,350 CF. Dividing by 27 CF per cubic yard yields 50.0 CY net concrete. A separate 5% placement waste allowance adds 2.5 CY, resulting in a 52.5 CY order quantity.",
      },
      {
        heading: "2. Interior Drywall Partition Area (Sheet Conversion)",
        body: "An office layout shows 120 LF of 10-foot-high interior partitions receiving 5/8-inch Type X gypsum board on both sides. Net surface area is 120 LF x 10 ft x 2 sides = 2,400 SF. Dividing by 32 SF per 4x8 board equals 75 sheets net, with an adjustable 8% cut-waste line (6 sheets) shown separately for an 81-sheet material order.",
      },
    ],
    prompt: "Need verified quantities from your drawing set? Request a free takeoff quote first.",
    cta: "Request Takeoff Quote",
  },
  tradesCsi: {
    title: "Construction Takeoff Services by Trade and CSI Division",
    intro:
      "We organize multi-trade quantity takeoffs according to CSI MasterFormat divisions so your spreadsheet aligns directly with project specifications and subcontractor bid packages.",
    groups: [
      {
        heading: "Structure (CSI Divisions 03 to 06)",
        items: [
          {
            division: "Division 03: Concrete",
            scope: "Footings, grade beams, slabs-on-grade, elevated decks, foundation walls, columns, formwork SF, and reinforcing bar weights.",
            linkLabel: "Concrete Estimating",
            href: "/concrete-estimating-services/",
          },
          {
            division: "Division 04: Masonry",
            scope: "CMU block counts by size, brick veneer SF and piece totals, mortar, grout fill volumes, bond beams, lintels, and wall ties.",
            linkLabel: "Masonry Estimating",
            href: "/masonry-estimating-services/",
          },
          {
            division: "Division 05: Metals & Structural Steel",
            scope: "Wide-flange beams, columns, HSS members, open-web joists, metal decking SF, base plates, misc metals, and tonnage summaries.",
            linkLabel: "Structural Steel Estimating",
            href: "/structural-steel-estimating-services/",
          },
          {
            division: "Division 06: Wood, Plastics & Composites",
            scope: "Dimensional studs, plates, joists, rafters, trusses, LVL/glulam beams, wall/roof sheathing sheets, board feet, and framing connectors.",
            linkLabel: "Lumber Takeoff Services",
            href: "/lumber-takeoff-services/",
          },
        ],
      },
      {
        heading: "Building Envelope and Finishes (CSI Divisions 07 to 10)",
        items: [
          {
            division: "Division 07: Thermal & Moisture Protection",
            scope: "TPO/EPDM membranes, architectural shingles, standing-seam metal, rigid roof/wall insulation, air barriers, flashing LF, and sealants.",
            linkLabel: "Roofing Estimating",
            href: "/roofing-estimating-services/",
          },
          {
            division: "Division 08: Openings",
            scope: "Hollow-metal and wood doors, aluminum storefront systems, curtainwall SF, windows, glazing types, and scheduled hardware groups.",
            linkLabel: "Openings Estimating",
            href: "/openings-estimating-services/",
          },
          {
            division: "Division 09: Interior Finishes",
            scope: "Metal stud framing, gypsum drywall assemblies, acoustical ceilings, tile, carpet, LVT/hardwood flooring, and multi-coat painting SF.",
            linkLabel: "Drywall Estimating",
            href: "/drywall-estimating-services/",
          },
          {
            division: "Division 10: Specialties (When Scheduled)",
            scope: "Toilet partitions, washroom accessories, fire extinguisher cabinets, lockers, signage, and wall protection counted from interior schedules.",
            linkLabel: "Commercial Estimating",
            href: "/commercial-estimating-service/",
          },
        ],
      },
      {
        heading: "Building Systems / MEP (CSI Divisions 21, 22, 23, 26, 27, 28)",
        items: [
          {
            division: "Division 21: Fire Suppression (When Drawn)",
            scope: "Wet and dry sprinkler heads, branch piping LF, main risers, control valves, and fire department connections shown on fire-protection sheets.",
            linkLabel: "MEP Estimating Services",
            href: "/mep-estimating-services/",
          },
          {
            division: "Division 22: Plumbing",
            scope: "Domestic hot/cold water piping, sanitary waste and vent runs, roof storm leaders, cleanouts, valves, water heaters, and fixture counts.",
            linkLabel: "Plumbing Estimating",
            href: "/plumbing-estimating-services/",
          },
          {
            division: "Division 23: Heating, Ventilating & Air Conditioning",
            scope: "RTUs, AHUs, split systems, VAV boxes, rectangular and spiral ductwork (LF, SF, LB), hydronic piping, diffusers, dampers, and insulation.",
            linkLabel: "HVAC Estimating",
            href: "/hvac-estimating-services/",
          },
          {
            division: "Divisions 26 to 28: Electrical, Comms & Safety",
            scope: "Switchgear, panelboards, feeders, EMT/PVC conduit LF, branch wiring, lighting fixtures, receptacles, plus low-voltage/fire alarm when in scope.",
            linkLabel: "Electrical Estimating",
            href: "/electrical-estimating-services/",
          },
        ],
      },
      {
        heading: "Site, Civil, and Selective Demolition (CSI Divisions 02, 31 to 33)",
        items: [
          {
            division: "Division 02: Existing Conditions & Demolition",
            scope: "Selective partition/ceiling tear-out, slab saw-cutting, fixture removals, and debris haul-off volumes measured from demolition plans.",
            linkLabel: "Demolition Estimating",
            href: "/demolition-estimating-services/",
          },
          {
            division: "Division 31: Earthwork & Grading",
            scope: "Topsoil stripping, cut-and-fill earthwork volumes, structural backfill, building pad grading, and utility trench excavation from civil contours.",
            linkLabel: "Sitework Estimating",
            href: "/sitework-estimating-services/",
          },
          {
            division: "Divisions 32 & 33: Exterior Improvements & Utilities",
            scope: "Asphalt and concrete paving, subbase aggregate, curbs, sidewalks, fencing, planting/irrigation, and storm, sanitary, and water main runs.",
            linkLabel: "Landscape Estimating",
            href: "/landscape-estimating-services/",
          },
        ],
      },
    ],
  },
  projectTypes: {
    title: "Takeoffs for Residential, Commercial, Industrial, and Civil Projects",
    intro:
      "Drawing conventions and quantity breakdowns change significantly across sectors. We structure your workbook around how each project type is bid and built.",
    groups: [
      {
        title: "Single-Family, Custom Homes & Multifamily",
        body: "Framing cut lists, exterior cladding, roofing, and unit-by-unit finish schedules organized by floor level or building type for homebuilders and multifamily developers.",
        linkLabel: "Residential Cost Estimating",
        href: "/residential-estimating-services/",
      },
      {
        title: "Commercial Offices, Retail, Medical & Hospitality",
        body: "Core-and-shell structures, interior partitions, rated assemblies, storefront glazing, and coordinated MEP schedules broken down by CSI division.",
        linkLabel: "Commercial Estimating Services",
        href: "/commercial-estimating-service/",
      },
      {
        title: "Remodels, Additions & Tenant Improvements",
        body: "Phase-separated quantities distinguishing selective demolition and structural repairs from new build-back and existing-system tie-ins.",
        linkLabel: "Renovation Estimating Services",
        href: "/renovation-estimating-services/",
      },
      {
        title: "Warehouses & Industrial Facilities",
        body: "Large-footprint tilt-up or structural steel shells, thick reinforced slabs, dock equipment, high-bay lighting, and heavy mechanical/power runs.",
        linkLabel: "Industrial Estimating Services",
        href: "/industrial-estimating-services/",
      },
      {
        title: "Subdivisions, Roadwork & Civil Site Packages",
        body: "Lot grading, roadway pavement sections, curb lines, retention basins, and wet/dry utility runs measured strictly from supplied civil engineering sheets.",
        linkLabel: "Blueprint Estimating Services",
        href: "/blueprint-estimating-services/",
      },
    ],
  },
  workflow: {
    title: "How We Complete a Construction Quantity Takeoff",
    intro:
      "Every plan set goes through a structured measurement and verification workflow so quantities remain traceable back to specific drawing sheets.",
    steps: [
      {
        step: "01",
        title: "Document, Spec, and Addenda Intake",
        body: "We review architectural, structural, civil, and MEP sheets alongside project specifications, material schedules, and issued addenda to confirm scope and deliver your free fixed quote.",
      },
      {
        step: "02",
        title: "Scale Calibration and Layer Setup",
        body: "Each PDF or CAD sheet is calibrated against verified dimension strings before any takeoff begins, preventing scale drift on resized or scanned drawings.",
      },
      {
        step: "03",
        title: "Digital Measurement by Trade & Assembly",
        body: "Estimators measure counts, linear runs, areas, and volumes on color-coded layers grouped by trade, floor level, building phase, or your custom cost-code template.",
      },
      {
        step: "04",
        title: "Handling Incomplete or Conflicting Drawings",
        body: "When early design sets lack detail or schedules conflict with floor plans, we do not guess silently. Unclear items are flagged in a written assumptions, exclusions, and RFI clarification log.",
      },
      {
        step: "05",
        title: "Second-Estimator Check and Final Delivery",
        body: "A second estimator audits scale accuracy, unit conversions, schedule cross-checks, and formula totals before releasing your unlocked Excel workbook and marked-up PDF plans.",
      },
    ],
  },
  software: {
    title: "Digital Takeoff Methods and Estimating Software",
    intro:
      "Digital measurement replaces manual scale rulers with auditable, color-coded overlays that let your team see exactly what was counted on every plan sheet.",
    rows: [
      {
        label: "Digital takeoff platforms",
        value: "Bluebeam Revu, PlanSwift, On-Screen Takeoff (OST), and STACK for calibrated linear, area, volume, and symbol-count layers.",
      },
      {
        label: "Markup traceability",
        value: "Every measured assembly is highlighted and labeled on exported PDF plan sheets so estimators and project managers can verify scope visually.",
      },
      {
        label: "Cost reference databases",
        value: "RSMeans data and CostWorks are applied alongside your supplier quotes only when material and labor pricing are included in the agreed scope.",
      },
      {
        label: "Spreadsheet delivery",
        value: "Unlocked Microsoft Excel workbooks with live formulas and clean PDF summaries formatted by CSI MasterFormat or your company template.",
      },
    ],
    note: "Software accelerates measurement, while experienced estimators verify details, sections, and specifications by hand.",
  },
  deliverablesAndInputs: {
    deliverablesTitle: "What You Receive With Our Construction Takeoff Services",
    deliverablesIntro: "Deliverables are tailored to your approved scope and formatted for immediate preconstruction use.",
    deliverables: [
      { title: "Itemized Excel quantity sheets", body: "unlocked formulas grouped by trade, CSI division, floor, or phase" },
      { title: "Color-coded marked-up plans", body: "PDF overlays showing measured areas, linear runs, and counted symbols" },
      { title: "Material quantity lists", body: "purchasing units (EA, LF, SF, SY, CY, BF, TON) ready for supplier RFQs" },
      { title: "Separate waste allowances", body: "net measured quantities isolated from adjustable waste percentages" },
      { title: "Assumptions & exclusions log", body: "written documentation of missing details, addenda notes, and scope limits" },
      { title: "Optional cost pricing", body: "ZIP-code material, labor, equipment, and O&P lines when requested" },
    ],
    inputsTitle: "What We Need to Prepare Your Takeoff",
    inputsIntro: "Send your current document set; we confirm scope before work begins.",
    inputs: [
      "Architectural, structural, civil, or MEP drawings (PDF, DWG, image files, or portal/Dropbox link)",
      "Project specifications, finish/equipment schedules, and any addenda or revision clouds",
      "Project ZIP code, bid due date, and exact list of trades or CSI divisions to measure",
      "Preference for quantity-only takeoff versus takeoff plus material and labor pricing",
      "Your custom Excel template or cost-code structure, if you want quantities mapped to it",
    ],
  },
  bidPrep: {
    title: "How Construction Takeoff Services Support Better Bid Preparation",
    intro:
      "Outsourcing time-consuming quantity measurement frees your preconstruction team to focus on vendor negotiations, crew logistics, and margin strategy.",
    cards: [
      {
        title: "Faster Supplier RFQs",
        body: "Send clean material takeoff lists directly to lumber yards, concrete plants, and supply houses days ahead of bid deadlines.",
      },
      {
        title: "Subcontractor Quote Verification",
        body: "Check incoming sub bids against independent quantity benchmarks to spot missing scope or inflated allowances before award.",
      },
      {
        title: "Early Scope-Gap Detection",
        body: "Cross-checking schedules against plan views uncovers unscheduled fixtures, missing transitions, or addenda changes early.",
      },
      {
        title: "Overflow Bid Capacity",
        body: "Scale your bidding volume during peak tender weeks without carrying extra full-time estimating overhead during slower months.",
      },
    ],
  },
  pricing: {
    title: "Construction Takeoff Pricing and Turnaround",
    intro:
      "Every project starts with a free quote before work begins. Most single-trade and standard commercial or residential takeoffs are delivered within 24 to 48 hours, depending on size and drawing completeness.",
    columns: ["Quote factor", "How it affects your fee and schedule"],
    rows: [
      ["Drawing sheet count & scale density", "High-density multi-story sets require more calibration and measurement time than simple footprints"],
      ["Number of trades / CSI divisions", "Ordering a single trade costs less than a full-building multi-division takeoff"],
      ["Quantity-only vs. priced estimate", "Stopping at measured quantities is faster and lower cost than adding full labor and material pricing"],
      ["Document completeness & addenda", "Complete permit/bid sets move faster than conceptual sketches requiring preliminary assumptions"],
      ["Bid deadline & custom templates", "Share your due date and Excel template upfront so estimator capacity is scheduled accordingly"],
    ],
    pricingLinkLabel: "View our full Estimating Pricing & Plans guide",
    pricingHref: "/pricing/",
  },
  coverage: {
    title: "Nationwide Construction Takeoff Services Across the United States",
    body: "Construction Estimations provides fully remote digital takeoff services to contractors, builders, developers, and architects across all 50 U.S. states.",
    note: "When your agreed scope includes cost estimating, ZIP-code pricing incorporates regional labor and material rates without requiring a local office or jobsite visit.",
  },
  faq: {
    title: "Frequently Asked Questions About Construction Takeoff Services",
    items: [
      {
        question: "What are construction takeoff services?",
        answer:
          "Construction takeoff services measure construction drawings to produce an itemized list of physical quantities, such as counts, linear feet, square feet, and cubic yards, organized by trade or CSI MasterFormat division for supplier ordering and bid estimating.",
      },
      {
        question: "What is the difference between a material takeoff and a quantity takeoff?",
        answer:
          "A material takeoff (MTO) lists the specific physical products and materials needed for purchasing (such as studs, drywall sheets, or pipe lengths), whereas a quantity takeoff (QTO) measures all construction work items on the plans, including non-material tasks like excavation volume, grading area, or formwork surface area.",
      },
      {
        question: "What is the difference between a takeoff and a construction estimate?",
        answer:
          "A takeoff provides measured quantities and units only. A construction estimate multiplies those quantities by local material rates, crew labor hours, equipment costs, and overhead and profit to calculate a total project cost. You can order either deliverable from Construction Estimations.",
      },
      {
        question: "How much do construction takeoff services cost?",
        answer:
          "Pricing depends on drawing sheet count, the number of trades requested, document completeness, your deadline, and whether you need quantities only or full cost pricing. We review your plans and send a free fixed quote before starting any work.",
      },
      {
        question: "How long does a construction quantity takeoff take?",
        answer:
          "Most single-trade and standard residential or commercial takeoffs are delivered within 24 to 48 hours after quote approval. Larger multi-building developments, heavy industrial sets, or incomplete drawings may require additional time, which is confirmed upfront in your quote.",
      },
      {
        question: "Can I order a quantity takeoff for one trade without labor or material pricing?",
        answer:
          "Yes, many subcontractors and builders order quantity-only takeoffs for a single trade, such as concrete, framing, drywall, roofing, or electrical, so they can send material lists to suppliers and apply their own internal crew labor rates.",
      },
      {
        question: "What drawings are needed to start a construction takeoff?",
        answer:
          "Send your architectural, structural, civil, or MEP plans in PDF, DWG, or high-resolution image format (or via a Dropbox/portal link), along with specifications, schedules, addenda, your project ZIP code, and your bid due date.",
      },
      {
        question: "Can you prepare preliminary takeoffs from incomplete drawings?",
        answer:
          "Yes, we prepare preliminary quantity takeoffs from schematic or design-development sets. Missing dimensions or unscheduled assemblies are clearly labeled in a written assumptions and exclusions log rather than guessed without documentation.",
      },
      {
        question: "Do you provide color-coded marked-up plans with every takeoff?",
        answer:
          "Yes, our takeoff deliverables include color-coded PDF plan markups alongside your unlocked Excel workbook so your team can visually trace every measured wall, slab, fixture, and linear run back to the source sheet.",
      },
      {
        question: "Do you perform physical site surveys or civil land surveying?",
        answer:
          "No, we work strictly remotely from supplied architectural and engineering drawings. For civil, subdivision, and roadwork scopes, earthwork and paving quantities are measured from the civil grading and profile sheets you upload.",
      },
    ],
  },
  finalCta: {
    title: "Request a Free Construction Takeoff Quote",
    body: "Upload your PDF or DWG drawings, note the trades you want measured and whether you need quantities only or full pricing, and receive a free fixed quote before work begins.",
    primaryCta: "Upload Plans for Takeoff",
    secondaryCta: "Request My Free Quote",
    note: "NDA available on request. Most takeoffs delivered in 24 to 48 hours.",
  },
} as const;
