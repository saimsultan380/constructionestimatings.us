import { miamiCity, tampaCity, jacksonvilleCity } from "@/content/cities-florida";
import { sanFranciscoCity, losAngelesCity, fortWorthCity } from "@/content/cities-west";
import { sanAntonioCity, austinCity, dallasCity, houstonCity } from "@/content/cities-texas";

export type CityRichContent = {
  supportTitle: string;
  supportAnswer: string;
  supportBullets: string[];
  servicesTitle: string;
  servicesIntro: string;
  serviceCards: { title: string; body: string; linkHref?: string; linkText?: string }[];
  projectTypesTitle: string;
  projectTypesIntro: string;
  projectRows: [string, string, string][];
  costFactorsTitle: string;
  costFactorsIntro: string;
  costFactorsBullets: string[];
  takeoffVsEstimateTitle: string;
  takeoffVsEstimateIntro: string;
  takeoffComparisonRows: [string, string, string][];
  tradesTitle: string;
  tradesIntro: string;
  tradeGroups: {
    title: string;
    body: string;
    links: { label: string; href: string }[];
  }[];
  checklistTitle: string;
  checklistIntro: string;
  checklistItems: string[];
  deliverablesTitle: string;
  deliverablesItems: string[];
  remoteTitle: string;
  remoteBody: string;
  audiences: string[];
};

export type CityPage = {
  key: string;
  slug: string;
  city: string;
  state: string;
  parentHref: string;
  parentLabel: string;
  title: string;
  description: string;
  heroTitle: string;
  heroBody: string;
  upload: string;
  note: string;
  answerTitle: string;
  answer: string;
  factsTitle: string;
  facts: { label: string; body: string }[];
  services: { title: string; href: string; note: string }[];
  siblings: { title: string; href: string }[];
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  ctaBody: string;
  rich?: CityRichContent;
};

const trade = (title: string, href: string, note: string) => ({ title, href, note });

export const cities: CityPage[] = [
  houstonCity,
  dallasCity,
  fortWorthCity,
  austinCity,
  sanAntonioCity,
  losAngelesCity,
  {
    key: "sanDiego",
    slug: "california/san-diego-construction-estimating",
    city: "San Diego",
    state: "California",
    parentHref: "/california-construction-estimating-services/",
    parentLabel: "California construction estimating",
    title: "San Diego Construction Estimating | Free Quote",
    description: "San Diego construction estimating for commercial and trade bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    heroTitle: "San Diego Construction Estimating for Bid Day",
    heroBody: "We measure San Diego drawings and price labor and material to the project ZIP code. Upload plans, approve a free quote, and receive the estimate in 24 to 48 hours.",
    upload: "Upload San Diego Plans",
    note: "Free quote first. We estimate from plans. We do not pull city permits or claim a San Diego office.",
    answerTitle: "What San Diego Construction Estimating Includes",
    answer: "We measure the scope on your set and we price a San Diego ZIP code. Coastal and seismic notes stay in the estimate when the drawings show them.",
    factsTitle: "San Diego Facts That Change an Estimate",
    facts: [
      { label: "Permits", body: "The City of San Diego Development Services Department reviews building permits." },
      { label: "Codes", body: "San Diego enforces the California Building Standards Code with local amendments." },
      { label: "Energy", body: "Coastal San Diego is often Title 24 climate zone 7. Inland sites can differ. Use the form on the set." },
      { label: "Seismic", body: "San Diego design is seismic. We follow the structural sheets rather than a default category." },
      { label: "Coast", body: "Corrosion and coastal exposure change finishes and fasteners when the specs call them out." },
      { label: "Wages", body: "Public works use California prevailing wage when the bid documents require it." },
    ],
    services: [
      trade("Commercial Estimating", "/commercial-estimating-service/", "Commercial and multifamily bids"),
      trade("Electrical Estimating", "/electrical-estimating-services/", "Power and lighting"),
      trade("Roofing Estimating", "/roofing-estimating-services/", "Roof area and accessories"),
      trade("MEP Estimating", "/mep-estimating-services/", "Combined systems"),
    ],
    siblings: [
      { title: "Los Angeles", href: "/california/los-angeles-construction-estimating/" },
      { title: "San Francisco", href: "/california/san-francisco-construction-estimating/" },
      { title: "California", href: "/california-construction-estimating-services/" },
    ],
    faq: [
      { question: "How much do San Diego construction cost estimating services cost?", answer: "The fee follows the drawings, the trades, and the due date. You see a free quote first." },
      { question: "Do you price coastal corrosion items by default?", answer: "No. We price them when the specifications and details require them." },
      { question: "Can I hire an estimator for one San Diego bid?", answer: "Yes. One job or a run of bids. Each one starts with a free quote." },
      { question: "Do you work near me in San Diego?", answer: "We work online and price the San Diego ZIP code. We do not keep a local office." },
      { question: "How fast is delivery?", answer: "Most estimates return in 24 to 48 hours." },
      { question: "Do you pull San Diego permits?", answer: "No. We estimate from the plans you upload." },
    ],
    ctaTitle: "Send the San Diego Drawings",
    ctaBody: "Upload your plans to Construction Estimations for San Diego construction estimating with a free quote before work starts.",
  },
  sanFranciscoCity,
  jacksonvilleCity,
  tampaCity,
  miamiCity,
];

export const cityBySlug = Object.fromEntries(cities.map((city) => [city.slug, city]));
