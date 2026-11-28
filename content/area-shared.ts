type ServiceLink = { title: string; href: string; note: string };

const csiTrades = [
  { title: "Concrete", href: "/concrete-estimating-services/" },
  { title: "Metals", href: "/structural-steel-estimating-services/" },
  { title: "Framing", href: "/framing-estimating-services/" },
  { title: "Openings", href: "/openings-estimating-services/" },
  { title: "Roofing", href: "/roofing-estimating-services/" },
  { title: "Drywall", href: "/drywall-estimating-services/" },
  { title: "Flooring", href: "/flooring-estimating-services/" },
  { title: "MEP", href: "/mep-estimating-services/" },
] as const;

const clients = [
  { label: "General contractors", note: "Full bid packages" },
  { label: "Trade contractors", note: "One-scope takeoffs" },
  { label: "Builders", note: "Residential bids" },
  { label: "Developers", note: "Budgets and GMP sets" },
  { label: "Estimators for hire", note: "Overflow bid weeks" },
  { label: "Owners' reps", note: "Check numbers" },
] as const;

const kinds = ["Commercial", "Residential", "Industrial", "Renovation", "Public work", "Tenant improvement"] as const;

export function stateBriefs(place: string, localServices: readonly ServiceLink[]) {
  return {
    csiTitle: `CSI Trade Estimates for ${place}`,
    csiIntro: `We price the CSI trades on your ${place} set and keep each division on its own lines.`,
    trades: csiTrades,
    howTitle: `How We Estimate ${place} Work`,
    howIntro: `We measure the drawings, then price the ZIP code on the bid form.`,
    steps: [
      { label: "Read the set", note: "Plans, specs, addenda" },
      { label: "Measure quantities", note: "Counts, lengths, areas" },
      { label: "Apply local rates", note: `${place} ZIP labor and material` },
      { label: "Second check", note: "Excel and PDF delivery" },
    ],
    kindsTitle: "What We Estimate",
    kindsIntro: `Send the package you are bidding. We estimate that scope for ${place}.`,
    kinds,
    whoTitle: "Who Hires Us",
    whoIntro: `These are the contractor types that order ${place} estimates. We do not publish client names.`,
    clients,
    localTitle: `High-Demand ${place} Services`,
    localIntro: `These services show up most often on ${place} bid lists. Open the page for the full takeoff.`,
    localServices,
  };
}
