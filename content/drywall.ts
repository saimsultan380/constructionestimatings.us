export const drywall = {
  seo: {
    title: "Drywall Estimating Services | Drywall Takeoff Services",
    description:
      "Drywall estimating services and drywall takeoff services for gypsum board, metal studs, and finish levels. Upload plan sets for a free quote in 24 to 48 hrs.",
    path: "/drywall-estimating-services/",
  },
  hero: {
    title: "Drywall Estimating Services for Board, Studs, and Finish",
    body: "Upload your architectural floor plans, partition schedules, reflected ceiling plans, and specifications. We quantify gypsum board (Sheetrock), non-structural metal studs, track, bead, and specified finish levels, then deliver an itemized takeoff or priced estimate after you approve a free upfront quote.",
    stats: [
      { value: "24 to 48 hrs", label: "typical turnaround for most interiors" },
      { value: "SF + Sheets + LF", label: "board, studs, track, bead & finish levels" },
      { value: "50 states", label: "remote estimating with ZIP-code inputs" },
      { value: "$0", label: "free quote before work starts" },
    ],
    primaryCta: "Upload Drywall Plans",
    secondaryCta: "Get a Free Drywall Quote",
    note: "Free quote before work starts. NDA on request. We estimate from drawings only and do not hang, tape, finish, or supply drywall.",
  },
  overview: {
    title: "What Drywall Estimating Services and Assembly Takeoffs Cover",
    lead: "Drywall estimating services from Construction Estimations measure partition types, gypsum board layers, non-structural metal framing, ceilings, soffits, and finish levels directly from your drawings and specifications rather than guessing from gross floor square footage.",
    assemblies: [
      "Standard, Type X, moisture-resistant, abuse-resistant & shaft-wall gypsum board",
      "One-sided vs. two-sided and single-layer vs. multi-layer partition assemblies",
      "Non-structural metal studs, top/bottom track, deflection track & bridging",
      "Corner bead, J-bead, control joints, reveals & access panels",
      "Ceilings, bulkheads, soffits & Level 0 to Level 5 joint finishing",
    ],
  },
  assemblyTakeoff: {
    title: "Assembly-Based Drywall Takeoff: Board Area, Sheets, and Material Units",
    intro:
      "Every partition type carries different layer counts, board thicknesses, and opening deductions. We build quantities wall-type by wall-type and keep net measured area separate from waste.",
    columns: ["Drywall element", "How we measure it", "Unit"],
    rows: [
      ["Gypsum board (Sheetrock)", "Wall/ceiling length x height per face and per layer by board type", "SF, sheets"],
      ["Shaft-wall & tile backer", "Measured where partition schedules or wet-area details specify them", "SF"],
      ["Non-structural metal studs", "Stud size, gauge, and spacing along scheduled partition lengths", "LF / EA"],
      ["Track, deflection & bridging", "Top/bottom track and lateral bracing/furring per wall detail", "LF"],
      ["Corner bead, J-bead & reveals", "Outside corners, exposed board edges, and ceiling transitions", "LF"],
      ["Joint compound & tape", "Estimated from specified finish level and documented assembly method", "LF / allowance"],
      ["Ceilings, soffits & bulkheads", "Reflected ceiling plans separated by flat, sloped, and drop height", "SF, LF"],
      ["Access panels & opening deductions", "Scheduled panels counted; doors and windows deducted on separate lines", "EA, SF"],
    ],
    exampleTitle: "Illustrative Wall-to-Sheet Example",
    exampleBody:
      "Consider a 40 ft x 9 ft double-sided partition: one side = 360 SF, both sides = 720 SF net. Dividing by 32 SF (a standard 4x8 ft sheet) equals 22.5 sheets net before openings. Adding an illustrative 10% waste allowance (~2.3 sheets) yields ~25 sheets, with door/window deductions shown on their own line rather than hidden inside wall SF.",
    prompt: "Need board sheets, metal studs, and finish levels quantified for a bid?",
    cta: "Get a Free Drywall Quote",
  },
  metalStudAndFinish: {
    title: "Metal Stud and Drywall Estimating, Finish Levels, and Ceilings",
    groups: [
      {
        heading: "Metal Stud & Drywall Partition Framing",
        body: "We quantify non-structural interior metal studs, track, slip/deflection track, bridging, framing around openings, and backing per your partition schedule (CSI 09 22 16). Structural steel and primary building framing remain strictly separate.",
      },
      {
        heading: "Finishing, Taping & Level 0-5 Requirements",
        body: "Joint tape, compound, corner treatment, and sanding follow the exact finish level named in your specs (Level 0 through Level 5). We never apply one blanket finish rate if lobbies call for Level 5 and utility rooms call for Level 2.",
      },
      {
        heading: "Ceilings, Soffits, Bulkheads & Shafts",
        body: "Flat ceilings, sloped ceilings, drops, clouds, and shaft walls are measured separately from reflected ceiling plans and sections, noting height bands that affect labor assumptions.",
      },
    ],
  },
  takeoffVsEstimateAndChallenges: {
    title: "Drywall Takeoff Service vs. Complete Estimate & Common Bid Challenges",
    columns: ["Drywall estimating challenge", "How our takeoff & estimate addresses it"],
    rows: [
      [
        "Counting one face of a 2-sided wall",
        "Each partition type specifies one-sided vs. two-sided and single vs. multi-layer board",
      ],
      [
        "Mixing standard, Type X & wet-area board",
        "Fire-rated, moisture-resistant, abuse-resistant, and shaft liner stay on separate rows",
      ],
      [
        "Blanket finish-level pricing",
        "Level 0 to Level 5 areas are split per room finish schedule and specs",
      ],
      [
        "Hiding waste or omitting deductions",
        "Door/window deductions and waste allowances sit on visible, editable lines",
      ],
      [
        "Takeoff-only vs. priced estimate",
        "Order quantities only (SF/sheets/LF) or add ZIP-code material and hang/finish labor",
      ],
    ],
    csiColumns: ["CSI Division 09 section", "Scope & reference standards (per project spec)"],
    csiRows: [
      ["09 22 00 / 09 22 16 - Non-Structural Metal Framing", "Interior partition studs, track, furring, and ceiling suspension framing"],
      ["09 29 00 - Gypsum Board", "Gypsum board assemblies, Type X, moisture/abuse-resistant, shaft wall, ASTM C1396 & GA-216 finish levels"],
    ],
  },
  processAndDeliverables: {
    processTitle: "How We Prepare a Drywall Estimate in 3 Steps",
    steps: [
      { title: "1. Upload plans & ZIP code", body: "Send floor plans, RCPs, partition schedules, specs, and bid date for a free quote." },
      { title: "2. Assembly takeoff & pricing", body: "We measure board, studs, and finish in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK and price per agreed inputs." },
      { title: "3. Second-estimator check", body: "A senior estimator audits wall types, openings, and totals before sending Excel, PDF, and markups." },
    ],
    sendTitle: "Documents Needed for a Drywall Estimate",
    sendItems: [
      "Architectural floor plans, reflected ceiling plans (RCPs), and interior elevations (PDF or DWG)",
      "Partition type schedules, wall sections, finish schedules, and Division 09 specs/addenda",
      "Project ZIP code, bid due date, and any client labor rates or supplier quotes to apply",
    ],
    receiveTitle: "What You Receive in Excel and PDF",
    receiveItems: [
      { title: "Itemized Excel & PDF estimate", body: "Board SF/sheets, stud/track LF, bead, and hang/finish hours with separate overhead and profit." },
      { title: "Marked-up plan sheets", body: "Color-coded overlays verifying every wall type, ceiling zone, and soffit measured." },
      { title: "Assumptions & exclusions log", body: "Written notes on finish levels, missing wall heights, opening deductions, and separate trades." },
    ],
  },
  pricingAndCoverage: {
    pricingTitle: "Drywall Pricing, Turnaround & Commercial Support",
    columns: ["Quote factor", "Why it matters"],
    rows: [
      ["Wall/ceiling area & assembly count", "Multi-layer rated partitions and shaft walls take longer than single-layer shells"],
      ["Studs + board vs. board only", "Adding non-structural metal stud framing adds LF framing verification"],
      ["Plan & schedule completeness", "Clear partition types and RCPs eliminate manual RFI assumptions"],
      ["Turnaround", "Most jobs deliver in 24 to 48 hours; large or incomplete sets take longer"],
    ],
    coverageNote:
      "Need a commercial drywall estimator for one bid or ongoing monthly estimating capacity? We serve contractors across all 50 states remotely with ZIP-code-based pricing.",
  },
  faq: {
    title: "Drywall Estimating FAQs",
    items: [
      {
        question: "What do drywall estimating services include?",
        answer:
          "You receive assembly-based takeoffs of gypsum board (SF and sheets), non-structural metal studs, track, corner bead, ceilings/soffits, and specified finish levels, plus marked-up PDF sheets, an editable Excel workbook, and written scope assumptions checked by a second estimator.",
      },
      {
        question: "What is the difference between drywall takeoff services and a complete drywall estimate?",
        answer:
          "Drywall takeoff services provide measured quantities only (SF, sheets, LF, EA) so you can price with your own supplier quotes and crew rates. A complete estimate adds ZIP-code material and hang/finish labor pricing plus separate overhead and profit lines.",
      },
      {
        question: "Can you estimate metal studs and drywall together?",
        answer:
          "Yes, our metal stud and drywall estimating quantifies non-structural partition studs, track, deflection track, and bridging alongside gypsum board, while keeping structural building framing strictly separate.",
      },
      {
        question: "Do you measure Type X, moisture-resistant, and shaft-wall board separately?",
        answer:
          "Yes, we follow your partition schedules and specifications to keep standard, Type X fire-rated, moisture/mold-resistant, abuse-resistant, and shaft-wall liner boards on distinct line items.",
      },
      {
        question: "Do you include taping, joint compound, corner bead, and finish levels?",
        answer:
          "Yes, we quantify corner bead, J-bead, and reveals in linear feet and separate finish labor/material by the finish level specified (Level 0 through Level 5) rather than using one blanket rate.",
      },
      {
        question: "Do you include insulation or painting in a drywall estimate?",
        answer:
          "No, thermal/acoustic insulation and primer/paint are separate trade scopes unless specifically added to your quote.",
      },
      {
        question: "Do you hang drywall or supply materials?",
        answer:
          "No, Construction Estimations provides remote estimating and quantity takeoffs from drawings only and does not hang, tape, finish, supply drywall, or verify jobsite conditions.",
      },
      {
        question: "How much do drywall estimating services cost and how long do they take?",
        answer:
          "Fees depend on board area, assembly complexity, and whether metal studs or pricing are included. You get a free upfront quote first (the completed estimate is paid), with most deliverables arriving in 24 to 48 hours.",
      },
    ],
  },
  finalCta: {
    title: "Upload Your Plans for a Free Drywall Estimate Quote",
    body: "Send your architectural plans, partition schedules, RCPs, and project ZIP code to Construction Estimations before bid day.",
    primaryCta: "Upload Drywall Plans",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Approve only if the quote fits.",
  },
} as const;
