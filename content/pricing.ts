export const pricing = {
  seo: {
    title: "Construction Estimating Pricing & Plans | Free Quote",
    description:
      "Transparent construction estimating pricing and takeoff plans. Review per-project rates, monthly estimator packages, and get a free quote in 1 to 2 hours.",
    path: "/pricing/",
  },
  hero: {
    title: "Transparent Construction Estimating Pricing: Pay Per Project or On Call",
    body: "No guesswork, subscriptions, or hidden fees. We price every takeoff based on sheet count and trade scope with a firm, upfront quote before work starts. General contractors, sub-contractors, and builders get dependable estimating support without full-time overhead.",
    stats: [
      { value: "$0", label: "free quote before work starts" },
      { value: "24 to 48 hrs", label: "standard estimate delivery" },
      { value: "100%", label: "money-back accuracy guarantee" },
      { value: "50 States", label: "ZIP-code localized rates" },
    ],
    primaryCta: "Upload Plans for Free Quote",
    secondaryCta: "View Pricing Tiers",
    note: "Free quote first. Review scope and pricing before approving. NDA signed on request.",
  },
  tiers: {
    title: "Estimating Service Options: Pay-Per-Project or Monthly Dedicated Support",
    intro: "Choose between single-bid estimating or retain an on-demand estimating team for high-volume bid cycles.",
    cards: [
      {
        name: "Single Trade Takeoff",
        badge: "Most Popular for Subs",
        priceRange: "$150 - $400",
        period: "per project bid",
        description: "Ideal for trade subcontractors bidding specific CSI scopes like concrete, drywall, roofing, electrical, or plumbing.",
        features: [
          "Complete material quantity takeoff",
          "Itemized piece counts, square footage, and linear feet",
          "Color-coded marked-up plan drawings (PDF)",
          "Material & labor pricing for project ZIP code",
          "Delivery in 24 to 48 hours",
          "One free revision round included",
        ],
        cta: "Get Single Trade Quote",
      },
      {
        name: "Full Commercial Package",
        badge: "Built for GCs",
        priceRange: "$450 - $1,500+",
        period: "per project set",
        description: "Comprehensive multi-trade estimates for general contractors bidding ground-up commercial, tenant fitouts, or industrial shells.",
        features: [
          "Multi-trade CSI MasterFormat itemization",
          "Subcontractor bid scope sheets and gap analysis",
          "Full general conditions and equipment allowances",
          "Audit-ready Microsoft Excel workbook with formulas",
          "Second-senior estimator review included",
          "24 to 72 hour turnaround depending on set size",
        ],
        cta: "Get Commercial Quote",
      },
      {
        name: "Dedicated Monthly Estimator",
        badge: "High-Volume Volume",
        priceRange: "$1,800 - $3,500",
        period: "per month",
        description: "On-demand estimating department for active contractors submitting 10 to 30+ tenders every month.",
        features: [
          "Unlimited project uploads & priority queue",
          "Dedicated senior estimator assigned to your account",
          "Customized to your company cost codes & templates",
          "Same-day or 24-hour turnaround on standard sets",
          "Direct phone and video chat consultations",
          "Save over 60% compared to in-house estimator payroll",
        ],
        cta: "Inquire Monthly Plan",
      },
    ],
  },
  factors: {
    title: "How Construction Estimations Prices Your Takeoff",
    intro: "Our pricing is transparent and based entirely on the measurable complexity of your drawings.",
    columns: ["Cost factor", "How it affects your quote", "Our pricing check"],
    rows: [
      ["Sheet count & plan volume", "More sheets and complex architectural elevations require more digitizing hours", "We review sheet count immediately upon upload to establish fixed fees"],
      ["Number of trades included", "Single-trade takeoffs (e.g. paint only) take less time than full MEP or ground-up builds", "You choose exactly which CSI divisions you want measured and priced"],
      ["Plan completeness & clarity", "Complete CAD/PDF plans with schedules move faster than conceptual schematic sketches", "Incomplete drawings with heavy RFI needs are flagged upfront"],
      ["Bid due date urgency", "Standard delivery is 24 to 48 hours. Expedited 12 to 24 hour turnarounds carry a modest rush fee", "Tell us your bid deadline when uploading so we reserve estimator capacity"],
      ["Public prevailing wage needs", "Public works requiring Davis-Bacon or state prevailing wage require localized wage audits", "Wage determinations are applied directly to labor lines"],
    ],
  },
  deliverables: {
    title: "What Every Construction Estimate Package Includes",
    intro: "You receive open, editable files that you can audit, adjust, and present directly on bid day.",
    items: [
      { title: "Itemized Excel Workbook", body: "Complete spreadsheet organized by CSI divisions with live, unlocked mathematical formulas and cost codes." },
      { title: "Color-Coded Marked-Up Plans", body: "High-resolution PDF sheets showing every measured wall, room, pipe, and conduit color-coded for fast visual audit." },
      { title: "Material & Labor Breakdown", body: "Distinct material lists, crew labor hours, equipment allowances, and local sales tax calculations." },
      { title: "Assumptions & Exclusions Log", body: "Detailed written documentation of takeoff boundary assumptions, notes, and scope qualifications." },
      { title: "Adjustable Markup & Overhead", body: "Customizable contingency, overhead, profit margin, and insurance fields so you set your winning bid price." },
      { title: "Lumber Yard / Supplier BOM Export", body: "Clean bill of materials exports formatted for direct forwarding to distributors and supply houses." },
    ],
  },
  comparison: {
    title: "In-House Estimator Payroll vs. Construction Estimations",
    intro: "Why modern contractors outsource estimating rather than carrying permanent overhead.",
    columns: ["Comparison criteria", "Full-time in-house estimator", "Construction Estimations on-demand"],
    rows: [
      ["Annual base compensation", "$85,000 to $130,000+ base salary", "$0 base salary — pay only when you bid"],
      ["Benefits, taxes, and 401(k)", "$20,000 to $35,000 annual overhead", "$0 benefits or employment tax burden"],
      ["Software licenses & workstations", "$3,000 to $6,000/yr per seat (Bluebeam, PlanSwift, RSMeans)", "Included free in our per-project fee"],
      ["Slow winter & downtime cost", "Full salary paid during seasonal bid slowdowns", "Zero cost when you are not bidding"],
      ["Bid capacity surge capability", "Bottlenecked when 5 bids hit the same deadline", "Instant multi-estimator scaling for bid weeks"],
      ["Turnaround guarantee", "Depends on one person's calendar", "Guaranteed 24 to 48 hour delivery"],
    ],
  },
  faq: {
    title: "Frequently Asked Questions About Estimating Pricing",
    items: [
      {
        question: "How do you calculate your estimating fees?",
        answer:
          "We review your uploaded drawings, evaluate the page count, project type, and requested CSI trade scopes, and send you a fixed, all-inclusive quote within 1 to 2 hours. You review and approve the price before any work begins.",
      },
      {
        question: "Is the initial quote really free?",
        answer:
          "Yes, 100% free. Uploading your plans to receive a proposal costs nothing. If the quote fits your budget, you authorize it; if not, there is zero obligation.",
      },
      {
        question: "What is your typical turnaround time?",
        answer:
          "Most single-trade and standard residential/commercial estimates are delivered in 24 to 48 hours. Expedited 24-hour rush service is available for tight bid deadlines.",
      },
      {
        question: "Can I adjust labor and material prices in the estimate?",
        answer:
          "Yes. All estimates are delivered in unlocked, open Microsoft Excel spreadsheets with active formulas. You can modify unit costs, labor wage rates, waste factors, or profit margins with one click.",
      },
      {
        question: "What happens if there is an addendum or revision before bid day?",
        answer:
          "If the architect issues an addendum or revised drawing set prior to bid day, send it over. Minor revisions are updated free of charge; significant scope additions are quoted at a reduced delta rate.",
      },
      {
        question: "Do you offer monthly subscription or retainer pricing?",
        answer:
          "Yes. For busy general contractors and active subcontractors bidding 10+ projects per month, we provide dedicated monthly estimating retainer packages starting at $1,800/month.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards, ACH bank transfers, debit cards, and corporate wires through our secure checkout portal.",
      },
    ],
  },
  finalCta: {
    title: "Ready to See What Your Next Bid Will Cost?",
    body: "Upload your project plans to Construction Estimations. Receive a free, no-obligation quote and scope summary within 1 to 2 hours.",
    primaryCta: "Upload Plans for Free Quote",
    secondaryCta: "Request My Free Quote",
    note: "NDA on request. Transparent fixed pricing before any work starts.",
  },
} as const;
