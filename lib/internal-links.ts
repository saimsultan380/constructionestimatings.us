const STATE_SLUGS: Array<{ name: string; href: string }> = [
  { name: "Texas", href: "/texas-construction-estimating-services/" },
  { name: "California", href: "/california-construction-estimating-services/" },
  { name: "Florida", href: "/florida-construction-estimating-services/" },
  { name: "Georgia", href: "/georgia-construction-estimating-services/" },
  { name: "Maryland", href: "/maryland-construction-estimating-services/" },
  { name: "Colorado", href: "/colorado-construction-estimating-services/" },
  { name: "Illinois", href: "/illinois-construction-estimating-services/" },
  { name: "Minnesota", href: "/minnesota-construction-estimating-services/" },
  { name: "Alabama", href: "/alabama-construction-estimating-services/" },
  { name: "Pennsylvania", href: "/pennsylvania-construction-estimating-services/" },
  { name: "Arizona", href: "/arizona-construction-estimating-services/" },
  { name: "Nevada", href: "/nevada-construction-estimating-services/" },
  { name: "Ohio", href: "/ohio-construction-estimating-services/" },
];

/**
 * Resolve a published state page href when a nearby-state label or
 * trade coverage line mentions one of our 13 covered states.
 */
export function statePageHref(label: string): string | null {
  const lower = label.toLowerCase();
  for (const state of STATE_SLUGS) {
    if (lower.includes(state.name.toLowerCase())) {
      return state.href;
    }
  }
  return null;
}

export type RelatedLink = {
  title: string;
  href: string;
  note: string;
};

const CLUSTERS: Record<string, RelatedLink[]> = {
  framing: [
    { title: "Lumber Takeoff Services", href: "/lumber-takeoff-services/", note: "Board feet, stud counts, and supplier cut lists" },
    { title: "Drywall Estimating Services", href: "/drywall-estimating-services/", note: "Gypsum board, taping, and acoustic walls" },
    { title: "Insulation Estimating Services", href: "/insulation-estimating-services/", note: "Batt, rigid foam, and spray foam takeoffs" },
    { title: "Openings Estimating Services", href: "/openings-estimating-services/", note: "Doors, frames, hardware, and glazing" },
    { title: "Cost to Build a Quadplex", href: "/cost-to-build-a-quadplex/", note: "Fourplex framing and multi-family cost guide" },
    { title: "Estimating Pricing & Plans", href: "/pricing/", note: "Per-project rates and monthly support" },
  ],
  commercial: [
    { title: "Bowling Alley Construction Cost", href: "/how-much-does-it-cost-to-build-a-bowling-alley/", note: "Per-lane costs, pinsetters, and commercial fitouts" },
    { title: "MEP Estimating Services", href: "/mep-estimating-services/", note: "Combined mechanical, electrical, and plumbing" },
    { title: "Structural Steel Estimating", href: "/structural-steel-estimating-services/", note: "Beams, columns, joists, and decking" },
    { title: "Concrete Estimating Services", href: "/concrete-estimating-services/", note: "Foundations, slabs, and tilt-up panels" },
    { title: "Quantity Surveyor Services", href: "/quantity-surveyor-services/", note: "BOQs, cost planning, and bid reviews" },
    { title: "Estimating Pricing & Plans", href: "/pricing/", note: "Compare commercial package rates" },
  ],
  residential: [
    { title: "Cost to Build a Quadplex", href: "/cost-to-build-a-quadplex/", note: "Fourplex budgets, per-unit costs, and framing" },
    { title: "Lumber Takeoff Services", href: "/lumber-takeoff-services/", note: "Cut lists and board footage for homebuilders" },
    { title: "Framing Estimating Services", href: "/framing-estimating-services/", note: "Wood and light-gauge steel framing" },
    { title: "Roofing Estimating Services", href: "/roofing-estimating-services/", note: "Shingles, metal roofs, and flashing" },
    { title: "Sitework Estimating Services", href: "/sitework-estimating-services/", note: "Grading, utilities, and driveways" },
    { title: "Estimating Pricing & Plans", href: "/pricing/", note: "Single-trade and full-house rates" },
  ],
  mep: [
    { title: "HVAC Estimating Services", href: "/hvac-estimating-services/", note: "Equipment, piping, and controls" },
    { title: "Duct Takeoff Services", href: "/duct-takeoff-services/", note: "Sheet metal, flex duct, and diffusers" },
    { title: "Mechanical Estimating Services", href: "/mechanical-estimating-services/", note: "Piping, chillers, and plant equipment" },
    { title: "Electrical Estimating Services", href: "/electrical-estimating-services/", note: "Power, lighting, gear, and low voltage" },
    { title: "Plumbing Estimating Services", href: "/plumbing-estimating-services/", note: "Fixtures, domestic water, and sanitary" },
    { title: "Fireproofing Estimating", href: "/fireproofing-estimating-services/", note: "Spray-applied and intumescent coatings" },
  ],
  envelope: [
    { title: "Roofing Estimating Services", href: "/roofing-estimating-services/", note: "Low-slope membranes, shingles, and metal" },
    { title: "Gutter Estimating Services", href: "/gutter-estimating-services/", note: "Gutters, downspouts, and flashing" },
    { title: "Waterproofing Estimating", href: "/waterproofing-estimating-services/", note: "Below-grade, plaza deck, and air barriers" },
    { title: "Masonry Estimating Services", href: "/masonry-estimating-services/", note: "CMU, brick veneer, and stone" },
    { title: "Painting Estimating Services", href: "/painting-estimating-services/", note: "Interior, exterior, and epoxy coatings" },
    { title: "Flooring Estimating Services", href: "/flooring-estimating-services/", note: "Tile, carpet, wood, and resilient finishes" },
  ],
  site: [
    { title: "Sitework Estimating Services", href: "/sitework-estimating-services/", note: "Cut and fill, grading, and utilities" },
    { title: "Demolition Estimating Services", href: "/demolition-estimating-services/", note: "Selective interior and full building demo" },
    { title: "Concrete Estimating Services", href: "/concrete-estimating-services/", note: "Footings, slabs, curbs, and flatwork" },
    { title: "Rebar Estimating Services", href: "/rebar-estimating-services/", note: "Bar bending schedules and tonnage" },
    { title: "Landscape Estimating Services", href: "/landscape-estimating-services/", note: "Hardscape, irrigation, and planting" },
    { title: "Equipment Estimating Services", href: "/equipment-estimating-services/", note: "Heavy equipment and plant machinery" },
  ],
};

export function getRelatedLinks(cluster: keyof typeof CLUSTERS, excludePath?: string): RelatedLink[] {
  return CLUSTERS[cluster].filter((item) => item.href !== excludePath);
}
