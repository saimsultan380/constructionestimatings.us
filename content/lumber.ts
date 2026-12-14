export const lumber = {
  seo: {
    title: "Lumber Takeoff Services | Wood Framing Material Counts",
    description:
      "Lumber takeoff services for wood framing piece counts, board feet, engineered wood, and sheathing panels. Upload plans to get a free quote in 24 to 48 hours.",
    path: "/lumber-takeoff-services/",
  },
  hero: {
    title: "Lumber Takeoff Services for Accurate Wood Framing Material Counts",
    body: "Dimensional studs, plates, headers, floor joists, rafters, trusses, engineered wood beams, sheathing panels, and specified connectors are quantified from your architectural and structural plans into piece counts, linear feet, board feet, and panel totals. Framing contractors, home builders, general contractors, developers, and material suppliers upload drawings, approve a free quote first, and receive itemized Excel and PDF deliverables with marked-up plans in 24 to 48 hours.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "EA + LF + BF + SF", label: "pieces, linear ft, board ft, panels" },
      { value: "50 states", label: "remote nationwide coverage" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Framing Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote first. NDA on request. We quantify wood materials from supplied plans and schedules; we do not supply lumber, engineer structural spans, design trusses, or guarantee zero jobsite waste.",
  },
  overview: {
    title: "What Our Lumber Takeoff Services Include",
    paragraphs: [
      "A dedicated lumber takeoff turns architectural floor plans, building sections, and structural framing sheets into an organized material list sorted by assembly, nominal member size, stock length, wood grade, and treatment. Instead of combing through sheets late at night, builders and framing crews get clear piece counts, linear footage, board-foot summaries, and panel totals they can review and share when requesting lumberyard quotes.",
      "Every takeoff keeps net measured plan quantities distinct from separately noted waste or cutting allowances so you see the exact baseline behind every number. When you also need material pricing or full framing labor and installation cost estimation, our broader Framing Estimating Services handle complete bid pricing.",
    ],
    framingLinkLabel: "Need full framing labor and bid pricing? Visit Framing Estimating Services",
    framingHref: "/framing-estimating-services/",
  },
  assemblies: {
    title: "Lumber Takeoffs by Framing Assembly",
    intro:
      "Material counts are broken down by building assembly and floor level rather than merged into one ungrouped list, making phase deliveries and field verification straightforward.",
    groups: [
      {
        heading: "1. Dimensional Lumber and Wall Framing",
        body: "Common wall studs, king studs, jack/trimmer studs, cripple studs, pressure-treated sill plates, bottom plates, single or double top plates, multi-stud corners, partition-intersection backing, solid-sawn headers, blocking, and wood posts, organized by nominal size (2x4, 2x6, 2x8), wall height/length, species/grade, and treatment where specified.",
      },
      {
        heading: "2. Floor Framing Systems",
        body: "Dimensional 2x10 and 2x12 floor joists, engineered wood I-joists, rim/band boards, built-up girder beams, mid-span solid blocking or cross-bridging, and subfloor panels, separating individual linear/piece framing members from square-foot panel coverage.",
      },
      {
        heading: "3. Conventional Roof Framing and Trusses",
        body: "Stick-framed common rafters, hip and valley rafters, ridge boards or structural ridge beams, ceiling joists, collar ties, gable-end studs, and lookout framing, kept clearly distinct from pre-engineered roof truss counts pulled from roof plans or supplied truss layouts (we quantify scheduled trusses; we do not engineer or design trusses).",
      },
      {
        heading: "4. Engineered Wood Products (EWP)",
        body: "Laminated veneer lumber (LVL), parallel strand lumber (PSL), laminated strand lumber (LSL), glue-laminated timber (glulam) beams and columns, engineered I-joists, and engineered rim boards, recording exact plan designations, depths, ply counts, and member lengths without treating distinct engineered products as interchangeable.",
      },
      {
        heading: "5. Wall, Roof, and Subfloor Sheathing Panels",
        body: "OSB, CDX plywood, tongue-and-groove subflooring, shear-wall structural panels, and weather-resistive structural sheathing derived from measured surface areas, opening deductions where appropriate, and the actual panel dimensions specified on the drawings (such as 4x8, 4x9, or 4x10 sheets).",
      },
      {
        heading: "6. Specified Connectors, Hardware, and Rough Carpentry",
        body: "Joist hangers, hurricane ties, hold-downs, post bases/caps, anchor bolts, and specified structural fasteners taken strictly from structural details and hardware schedules, plus rough carpentry blocking, stair stringers, or deck/porch framing when shown in the agreed scope.",
      },
    ],
  },
  measurement: {
    title: "How Lumber Quantities and Board Feet Are Measured",
    intro:
      "Different wood products are purchased and reviewed in different units. Our spreadsheets label every line clearly and show the math behind conversions.",
    columns: ["Unit / concept", "How it is used in a lumber takeoff", "Technical rule & assumptions"],
    rows: [
      [
        "Piece counts (EA) & stock lengths",
        "Studs, joists, rafters, LVL plies, and sheathing sheets listed by nominal cross-section and length",
        "Derived from actual wall heights, spans, spacing, corners, openings, and intersections, not a simplistic wall-length ratio alone",
      ],
      [
        "Linear feet (LF)",
        "Sill plates, top plates, rim boards, I-joists, blocking runs, and continuous fascia/ledger members",
        "Measured along calibrated framing centerlines and converted into practical stock lengths where requested",
      ],
      [
        "Board feet (BF)",
        "Volume metric used to summarize dimensional framing packages and heavy timber members",
        "Board Feet = (Nominal Thickness in. x Nominal Width in. x Length ft.) / 12 (uses nominal size, whereas dressed lumber is smaller)",
      ],
      [
        "Panels / sheets & square feet (SF)",
        "Subfloor, exterior wall sheathing, shear walls, and sloped roof decking",
        "Measured net surface area (adjusted for roof pitch and large openings) divided by the specified panel size on the set",
      ],
      [
        "Net quantity vs. waste allowance",
        "Separates true plan geometry from cutting, lap, and layout overage",
        "No single universal percentage fits every project; waste assumptions are shown in a separate column so you review and adjust them",
      ],
    ],
    exampleTitle: "Illustrative Board-Foot & Wall Stud Example (Sample Math Only)",
    exampleBody:
      "Board-foot example: A nominal 2 x 6 board measuring 10 feet long equals (2 x 6 x 10) / 12 = 10 board feet (using nominal dimensions, even though dressed S4S size is 1.5 x 5.5 in.). Simplified spacing illustration: A straight 40-foot wall at 16 inches on center has (40 x 12 / 16) + 1 = 31 baseline stud locations, before adding multi-stud corners, partition tees, king/jack studs, cripples at openings, plates, and a separately stated illustrative cutting allowance. Note: All member sizes, spans, grades, and connection selections follow the approved structural drawings; takeoff estimators do not perform structural span engineering.",
    prompt: "Have architectural and framing plans ready? Get a free lumber takeoff quote before work starts.",
    cta: "Request Lumber Takeoff Quote",
  },
  vsFraming: {
    title: "Lumber Takeoff vs. Broader Framing Estimating",
    intro:
      "Understanding the boundary between a lumber material takeoff and a full framing cost estimate ensures you order the exact deliverable your team needs.",
    columns: ["Comparison area", "Lumber Takeoff Services (This Page)", "Framing Estimating Services"],
    rows: [
      [
        "Core focus",
        "Quantifying wood framing materials, engineered lumber, panels, and scheduled connectors by size, length, BF, and EA",
        "Complete bid cost estimation combining wood and/or light-gauge steel quantities with labor, equipment, and markups",
      ],
      [
        "Pricing & labor",
        "Focused on material quantities (optional ZIP-code material pricing available on request)",
        "Includes regional crew installation labor hours, material pricing, and separate overhead & profit lines",
      ],
      [
        "What neither includes",
        "Not a final lumberyard inventory quote, structural engineering stamp, truss design, or physical framing service",
        "Not physical carpentry installation, shop drawing engineering, or guaranteed supplier price locks",
      ],
    ],
    links: [
      { label: "Order full labor + material bids on Framing Estimating Services", href: "/framing-estimating-services/" },
      { label: "Need multi-trade quantities? See Construction Takeoff Services", href: "/construction-takeoff-services/" },
    ],
  },
  deliverablesAndProcess: {
    deliverablesTitle: "What You Receive With a Lumber Takeoff",
    deliverables: [
      { title: "Itemized Excel quantity spreadsheet", body: "grouped by framing assembly (sills, walls, floors, roof, sheathing) and member size/length" },
      { title: "Piece counts, LF & board-foot totals", body: "clear unit summaries to help you review quantities and request quotes from your lumber supplier" },
      { title: "Engineered wood & panel schedules", body: "LVL, PSL, LSL, glulam, I-joist, and specified OSB/plywood sheet breakdowns" },
      { title: "Scheduled connector counts", body: "hangers, ties, and hold-downs quantified where detailed on structural sheets" },
      { title: "Separate waste allowance columns", body: "net measured quantities kept distinct from stated cutting/waste assumptions" },
      { title: "Color-coded marked-up PDF plans", body: "visual overlays showing measured walls, joists, beams, and roof areas, plus written assumptions/exclusions" },
    ],
    processTitle: "Our Lumber Takeoff Process and Required Plans",
    steps: [
      "1. Submit drawings: Upload architectural floor plans, elevations/sections, structural floor/roof framing plans, beam/header schedules, truss layouts (if available), specs, addenda, and your bid deadline.",
      "2. Free scope review & quote: We verify drawing completeness, flag any missing framing details, and send a free fixed quote before starting.",
      "3. Digital assembly measurement: Estimators calibrate each sheet in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK and measure wood members by assembly.",
      "4. Second-estimator check & delivery: Quantities, unit conversions, and written assumptions are audited by hand before Excel and marked-up PDF files are delivered.",
    ],
  },
  projectTypesAndCsi: {
    projectsTitle: "Lumber Takeoffs for Residential and Commercial Wood-Framed Projects",
    projectGroups: [
      {
        title: "Custom & Production Single-Family Homes",
        body: "Multi-pitch roofs, vaulted ceilings, engineered beam packages, and option breakouts for home builders and residential framing subcontractors.",
        linkLabel: "Residential Cost Estimating",
        href: "/residential-estimating-services/",
      },
      {
        title: "Duplexes, Townhomes & Multifamily Podiums",
        body: "Floor-by-floor and building-by-building wood framing lists for fourplexes, townhome rows, and multi-story wood apartments.",
        linkLabel: "Cost to Build a Quadplex Guide",
        href: "/cost-to-build-a-quadplex/",
      },
      {
        title: "Additions, Remodels & Structural Tie-Ins",
        body: "Second-story additions, dormers, load-bearing wall headers, and porch/deck framing separated from existing structure.",
        linkLabel: "Renovation Estimating Services",
        href: "/renovation-estimating-services/",
      },
      {
        title: "Light Commercial Wood-Framed Buildings",
        body: "Wood-framed retail centers, hospitality buildings, clinics, and offices (with hybrid steel beams linked to Structural Steel when needed).",
        linkLabel: "Commercial Estimating Services",
        href: "/commercial-estimating-service/",
      },
    ],
    csiTitle: "CSI MasterFormat Division 06 Scope Organization",
    csiIntro:
      "When commercial or multi-family specifications require MasterFormat alignment, wood quantities are organized under the applicable Division 06 sections present in your project manual.",
    csiRows: [
      ["06 10 00: Rough Carpentry", "General framing blocking, nailers, furring, and miscellaneous rough wood supports"],
      ["06 11 00: Wood Framing", "Dimensional stud walls, plates, headers, conventional floor joists, and roof rafters"],
      ["06 12 00 & 06 16 00: Structural Panels & Sheathing", "Subflooring, exterior wall sheathing, shear panels, and roof deck panels"],
      ["06 17 00 & 06 18 00: Shop-Fabricated & Glulam Wood", "Engineered I-joists, LVL/PSL/LSL members, pre-engineered wood trusses, and glulam beams"],
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "Lumber Takeoff Pricing and Turnaround",
    pricingIntro:
      "Every project begins with a free quote before work starts. Most single-family and light commercial lumber takeoffs are completed within 24 to 48 hours, while large multifamily complexes or incomplete framing sets are scheduled transparently upfront.",
    factors: [
      ["Framed square footage & story count", "Larger floor plates and multi-building developments require more assembly measurement"],
      ["Roof & structural complexity", "Cut-up hip/valley stick roofs, stepped foundations, and heavy LVL/glulam schedules take longer than simple trusses"],
      ["Drawing completeness & revisions", "Dedicated structural framing plans move faster than architectural-only sets requiring framing assumptions"],
      ["Material-only vs. priced scope", "Quantity-only lumber lists cost less than adding regional ZIP-code material pricing"],
    ],
    pricingLinkLabel: "View our Estimating Pricing & Plans",
    pricingHref: "/pricing/",
    coverageTitle: "Nationwide Remote Lumber Takeoff Services",
    coverageBody:
      "Construction Estimations provides remote digital lumber takeoffs across all 50 U.S. states for framing contractors, home builders, general contractors, developers, and lumberyards reviewing customer plans. When optional material pricing is requested, ZIP-code cost references reflect regional markets without requiring a local office.",
  },
  faq: {
    title: "Frequently Asked Questions About Lumber Takeoff Services",
    items: [
      {
        question: "What is included in a lumber takeoff service?",
        answer:
          "A lumber takeoff service quantifies specified wood framing materials from your drawings, including wall studs, plates, headers, floor joists, rafters, scheduled trusses, engineered wood (LVL, PSL, LSL, glulams, I-joists), sheathing panels, and detailed connectors, organized by assembly, size, and length in Excel and PDF alongside color-coded marked-up plans and written assumptions.",
      },
      {
        question: "What is the difference between a lumber takeoff and a framing estimate?",
        answer:
          "A lumber takeoff focuses on material quantities (piece counts, linear footage, board feet, and panel sheets) for reviewing wood scope and requesting supplier quotes. A full framing estimate adds crew installation labor hours, equipment, material pricing, and overhead and profit, which we offer on our dedicated Framing Estimating Services page.",
      },
      {
        question: "How do you calculate board feet for dimensional lumber?",
        answer:
          "Board feet are calculated with the standard nominal formula: (Nominal Thickness in inches x Nominal Width in inches x Length in feet) / 12. For example, one 2 x 6 x 10-foot board equals (2 x 6 x 10) / 12 = 10 board feet, using nominal dimensions rather than dressed S4S dimensions.",
      },
      {
        question: "How are cutting and waste allowances handled in your lumber takeoffs?",
        answer:
          "We keep net measured plan quantities separate from waste or cutting allowances rather than hiding a flat percentage inside piece counts. Because waste varies by roof geometry, stock lengths, and panel layout, assumptions are shown transparently so your team can review and adjust them before ordering.",
      },
      {
        question: "Do your lumber takeoffs include LVL, glulams, I-joists, and roof trusses?",
        answer:
          "Yes, specified LVL, PSL, LSL, glulam beams, engineered I-joists, and rim boards are listed by their exact plan designation, ply count, and length, and roof trusses are counted from roof framing plans or supplied vendor truss layouts. We quantify scheduled members only; we do not engineer beam spans or design trusses.",
      },
      {
        question: "Are wall, floor, and roof sheathing panels and framing hardware included?",
        answer:
          "Yes, OSB and plywood panels for subfloors, walls, and roofs are calculated from measured surface areas using the panel dimensions specified on your drawings, and hangers, hurricane ties, hold-downs, and anchors are counted where detailed on the structural plans and schedules.",
      },
      {
        question: "Can I use your lumber takeoff to request pricing from my local lumberyard?",
        answer:
          "Yes, contractors and builders regularly share our assembly-grouped Excel material list when requesting quotes from their preferred lumber suppliers. Final stock length availability, mill pricing, and purchase orders remain directly between you and your supplier.",
      },
      {
        question: "What drawings do I need to upload, and what if framing plans are incomplete?",
        answer:
          "Upload your architectural floor plans, elevations, sections, and structural foundation, floor, and roof framing plans (PDF or DWG), plus beam schedules, specs, and addenda. If a residential set lacks full structural framing sheets, we confirm what can be quantified in your quote and document every spacing or assembly assumption in writing.",
      },
      {
        question: "How much does a lumber takeoff cost and how fast is delivery?",
        answer:
          "Cost depends on framed square footage, roof and structural complexity, drawing completeness, and your deadline. Every upload receives a free fixed quote before work begins, and most residential and light commercial lumber takeoffs are delivered within 24 to 48 hours.",
      },
    ],
  },
  finalCta: {
    title: "Upload Your Plans for a Free Lumber Takeoff Quote",
    body: "Send your architectural and structural framing drawings along with your bid deadline. Receive a free fixed quote upfront and an itemized wood framing takeoff in 24 to 48 hours.",
    primaryCta: "Upload Framing Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA available on request. Approve only if the quote fits.",
  },
} as const;
