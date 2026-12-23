export const electrical = {
  seo: {
    title: "Electrical Estimating Services | Takeoffs & Costs",
    description:
      "Electrical estimating services for contractors: detailed conduit, wire, lighting, and gear takeoffs with itemized costs. Upload plans for a free quote today.",
    path: "/electrical-estimating-services/",
  },
  hero: {
    title: "Electrical Estimating Services for Contractors",
    body: "Switchgear, panels, feeders, branch conduit, conductors, lighting fixtures, and wiring devices are counted and measured directly from your electrical drawings, then priced with ZIP-code-adjusted labor and material rates. Upload your electrical plans to review a free quote first and receive an itemized bid estimate in 24 to 48 hours for typical projects.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround" },
      { value: "EA + LF + HRS", label: "devices, conduit/wire, and labor" },
      { value: "50 states", label: "remote pricing by ZIP code" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Electrical Plans",
    secondaryCta: "Get a Free Quote",
    note: "Free quote before work begins. Completed estimates are paid. NDA available on request. We prepare remote electrical takeoffs and cost estimates; we do not perform electrical installation, engineering, load calculations, or permit pulling.",
  },
  summary: {
    title: "What Electrical Estimating Services Include",
    directAnswer:
      "Electrical estimating services review your electrical floor plans, single-line diagrams, panel schedules, lighting schedules, and specifications to quantify fixtures, devices, gear, conduit, and conductors, then apply localized material and labor pricing to produce an itemized bid estimate.",
    distinctions: [
      {
        title: "Electrical Material & Quantity Takeoff",
        body: "Measures device counts, light fixtures, gear tags, conduit linear feet, and conductor lengths without labor markup, ideal when your internal estimators apply shop labor units.",
        linkHref: "/construction-takeoff-services/",
        linkText: "Explore quantity-only construction takeoff services",
      },
      {
        title: "Complete Electrical Cost Estimate",
        body: "Combines verified material quantities with localized labor hours, equipment allowances, and documented exclusions ready for bid review.",
      },
      {
        title: "Combined MEP vs. Electrical-Only",
        body: "We focus strictly on your electrical scope here; if you are bidding mechanical, plumbing, and electrical together, our MEP team consolidates all three divisions.",
        linkHref: "/mep-estimating-services/",
        linkText: "See full MEP estimating services",
      },
      {
        title: "Coordination With Mechanical & HVAC",
        body: "Disconnects, starters, and motor feeders tied to rooftop units or chillers are cross-checked cleanly against mechanical schedules when provided.",
        linkHref: "/hvac-estimating-services/",
        linkText: "View HVAC estimating services",
      },
    ],
  },
  systemsTable: {
    title: "Electrical Systems and Components We Quantify",
    intro:
      "Quantities are organized under CSI MasterFormat Division 26 (Electrical), with Division 27 (Communications) and Division 28 (Electronic Safety and Security) separated clearly when included in your project scope.",
    columns: ["System Category", "What Is Measured", "Typical Units", "Supporting Drawings & Schedules"],
    rows: [
      [
        "Power distribution & gear",
        "Main switchgear, switchboards, transformers, panelboards, breakers, and disconnects",
        "EA",
        "Single-line diagrams, riser diagrams, and panel schedules",
      ],
      [
        "Conduit, raceway & cable tray",
        "EMT, RMC, and PVC conduit runs, elbows, couplings, hangers, pull boxes, and cable tray",
        "LF, EA",
        "Power plans, feeder schedules, and routing details",
      ],
      [
        "Conductors & cabling",
        "Copper/aluminum feeder and branch wire, MC cable, grounding, and bonding conductors",
        "LF",
        "Panel schedules, feeder schedules, and circuit home-runs",
      ],
      [
        "Lighting & controls",
        "Interior/exterior fixtures, emergency lights, exit signs, occupancy sensors, and dimmers",
        "EA",
        "Lighting plans, reflected ceiling plans, and fixture schedules",
      ],
      [
        "Wiring devices & connections",
        "Receptacles, switches, GFCI outlets, wall plates, device boxes, and motor/equipment hookups",
        "EA",
        "Power plans, equipment schedules, and specifications",
      ],
      [
        "Low-voltage & fire alarm support",
        "Fire alarm devices, data drops, and rough-in pathways where included in project scope",
        "EA, LF",
        "Div 27/28 sheets, riser diagrams, and device schedules",
      ],
    ],
  },
  technicalDepth: {
    title: "Power Distribution, Lighting, and Conduit Takeoff Precision",
    cards: [
      {
        title: "Power Distribution & Feeder Routing",
        body: "We cross-reference single-line diagrams, feeder schedules, and floor plans to track every switchboard, panelboard, transformer, and disconnect by ampacity and pole count, without performing engineering load calculations or sizing.",
      },
      {
        title: "Lighting & Device Assemblies",
        body: "Counting fixture and receptacle symbols alone understates true material cost. Our estimators pair each counted fixture or device with its box, plaster ring, whip, supports, and branch circuit home-run requirements shown in your specs.",
      },
      {
        title: "Conduit, Wire & Undocumented Runs",
        body: "Horizontal runs are scaled from plan views while vertical drops and ceiling-height risers are derived from section and elevation notes. Where routing is diagrammatic, we state clear height and routing assumptions in our log.",
      },
    ],
  },
  projectTypes: {
    title: "Residential, Commercial, and Industrial Electrical Estimating",
    intro:
      "Electrical takeoff complexity varies widely by building type, service voltage, and fixture specification.",
    columns: ["Project Category", "Typical Scope Covered", "Related Service"],
    rows: [
      [
        "Residential & Multi-Family",
        "Single-family homes, townhomes, apartments, and renovations: service panels, branch wiring, receptacles, lighting, and low-voltage rough-ins",
        "Residential Estimating",
      ],
      [
        "Commercial & Institutional",
        "Offices, retail, restaurants, hotels, schools, warehouses, and healthcare: multi-panel distribution, lighting controls, emergency egress, and fire alarm rough-in",
        "Commercial Estimating",
      ],
      [
        "Industrial & Equipment Power",
        "Manufacturing plants and warehouses: heavy feeders, motor connections, disconnects, high-bay lighting, and equipment hookups shown on drawings",
        "Industrial Estimating",
      ],
    ],
    linksNote:
      "Explore dedicated project workflows for residential estimating services, commercial estimating services, industrial estimating services, and renovation estimating services when bidding multi-trade scopes.",
  },
  comparison: {
    title: "Electrical Material Takeoff vs. Complete Electrical Cost Estimate",
    intro:
      "Choose a quantity-only electrical takeoff if your team prices labor in-house, or a full electrical cost estimate for turnkey bid preparation.",
    columns: ["Estimate Element", "Electrical Material Takeoff", "Complete Electrical Estimate"],
    rows: [
      [
        "Material quantities (EA, LF)",
        "Full fixture, device, gear, conduit, and wire quantities by circuit/system",
        "Same verified quantities organized by CSI Division 26",
      ],
      [
        "Material pricing",
        "Excluded (ready for your distributor quotes)",
        "Priced using RSMeans data, CostWorks, or your supplier quotes",
      ],
      [
        "Labor hours & rates",
        "Excluded",
        "Installation labor hours and ZIP-code or union/non-union crew rates",
      ],
      [
        "Equipment & lift allowances",
        "Excluded",
        "Scissor lift, trenching, or rigging allowances where documented",
      ],
      [
        "Assumptions, exclusions & O&P",
        "Assumptions and exclusions log included",
        "Assumptions log plus optional separate overhead and profit summary",
      ],
    ],
  },
  deliverablesAndChecklist: {
    title: "Deliverables, Required Drawings, and Verified Software",
    intro:
      "Every estimate is built in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK, priced with RSMeans data, CostWorks, or your supplied rates, and audited by a second estimator before delivery.",
    checklistTitle: "Documents to Upload for Your Quote",
    checklist: [
      "Electrical floor plans (power, lighting, and reflected ceiling plans)",
      "Single-line diagrams, riser diagrams, and feeder schedules",
      "Panelboard schedules, lighting fixture schedules, and equipment schedules",
      "Division 26 (and Div 27/28 if applicable) specifications and addenda",
      "Project ZIP code, bid due date, and preferred labor rates or vendor quotes",
    ],
    deliverablesTitle: "What You Receive",
    deliverables: [
      "Itemized Excel estimate and material takeoff organized by system or CSI section",
      "Clean PDF estimate summary and color-coded marked-up electrical plans",
      "Assumptions, clarifications, and exclusions log for missing details or addenda",
      "Separate overhead and profit summary lines when requested",
    ],
  },
  faq: {
    title: "Electrical Estimating Services FAQs",
    items: [
      {
        question: "What do electrical estimating services include?",
        answer:
          "Electrical estimating services include counting switchgear, panels, disconnects, light fixtures, and wiring devices; measuring conduit, cable tray, and conductors by size and type; applying localized material and labor pricing; and delivering Excel/PDF estimates with marked-up plans and an assumptions log.",
      },
      {
        question: "What is the difference between an electrical material takeoff and a complete estimate?",
        answer:
          "An electrical material takeoff delivers verified quantities (counts and linear feet) without pricing. A complete electrical estimate adds material unit costs, labor hours, localized wage rates, equipment allowances, and optional overhead and profit.",
      },
      {
        question: "How do electrical estimators measure conduit and wire from plans?",
        answer:
          "Horizontal runs are scaled directly from electrical floor plans, while vertical drops, panel risers, and ceiling heights are calculated from riser diagrams, sections, and fixture mounting heights. Conduit size, type (EMT, PVC, RMC), and conductor counts follow your feeder and panel schedules.",
      },
      {
        question: "Do you handle residential, commercial, and industrial electrical projects?",
        answer:
          "Yes. We estimate single-family and multi-family residential builds, commercial offices, retail, schools, and warehouses, as well as manufacturing equipment power and feeder scopes shown on industrial drawings.",
      },
      {
        question: "Are low-voltage, data, and fire alarm scopes included?",
        answer:
          "When Division 27 (Communications) or Division 28 (Fire Alarm/Security) drawings and schedules are included in your scope, we quantify those devices, boxes, and cable pathways separately from Division 26 power and lighting.",
      },
      {
        question: "Do you perform electrical engineering, load calculations, or code certification?",
        answer:
          "No. Construction Estimations is a remote estimating and takeoff service. We measure and price the electrical scope shown in your contract documents; we do not design systems, stamp drawings, pull permits, or certify NEC compliance.",
      },
      {
        question: "What software do you use to prepare electrical takeoffs?",
        answer:
          "Our estimators use Bluebeam Revu, PlanSwift, On-Screen Takeoff, and STACK for digital measurement, paired with RSMeans data, CostWorks, or your own labor and vendor rate sheets for pricing.",
      },
      {
        question: "What documents are required to start an electrical estimate?",
        answer:
          "Upload your electrical floor plans, single-line and riser diagrams, panel and lighting schedules, specifications, addenda, project ZIP code, and bid date in PDF, DWG, or cloud-link format.",
      },
      {
        question: "How long does an electrical estimate take?",
        answer:
          "Most electrical estimates are delivered in 24 to 48 hours after quote approval. Large multi-building projects or incomplete plan sets may take longer, and we confirm the exact delivery date upfront.",
      },
      {
        question: "Do you provide a free electrical estimate?",
        answer:
          "No. Reviewing your drawings and sending a flat-fee quote is free before work begins. Once you approve the quote, preparing the completed electrical takeoff and cost estimate is a paid service.",
      },
    ],
  },
  finalCta: {
    title: "Get Your Electrical Takeoff and Estimate Ready for the Next Bid",
    body: "Upload your electrical drawings, panel schedules, and specifications below. We will review the scope and send a free quote before any work begins.",
    primaryCta: "Upload Electrical Plans",
    secondaryCta: "Request My Free Quote",
  },
} as const;
