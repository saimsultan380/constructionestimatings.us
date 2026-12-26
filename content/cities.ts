import { miamiCity, tampaCity, jacksonvilleCity } from "@/content/cities-florida";
import { sanFranciscoCity, losAngelesCity, fortWorthCity } from "@/content/cities-west";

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
  {
    key: "houston",
    slug: "texas/houston-construction-estimating",
    city: "Houston",
    state: "Texas",
    parentHref: "/texas-construction-estimating-services/",
    parentLabel: "Texas construction estimating",
    title: "Houston Construction Estimating | Free Quote",
    description: "Houston construction estimating for commercial and trade bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    heroTitle: "Houston Construction Estimating for Bid-Day Numbers",
    heroBody: "We measure Houston plan sets and price labor and material to the project ZIP code. Commercial, industrial, and trade contractors upload drawings, approve a free quote, and receive Excel and PDF files in 24 to 48 hours.",
    upload: "Upload Houston Plans",
    note: "Free quote first. We estimate from plans. We do not pull Houston permits or claim a Houston office.",
    answerTitle: "What Houston Construction Estimating Includes",
    answer: "We count the scope on your drawings, then we price it for a Houston ZIP code. You can order one trade or a multi-trade package. Commercial estimating services stay on the commercial page when the bid is a full building.",
    factsTitle: "Houston Facts That Change an Estimate",
    facts: [
      { label: "Permits", body: "The Houston Permitting Center reviews building plans for work inside the city." },
      { label: "Codes", body: "Houston construction handouts cite the 2021 IRC, IBC, and IECC, plus local amendments." },
      { label: "Climate", body: "Harris County is commonly IECC climate zone 2A, hot and humid." },
      { label: "Wind and rain", body: "Houston design data lists site-specific ASCE 7 wind speeds and a high rainfall rate." },
      { label: "Soils and seismic", body: "City handouts describe expansive soil and Seismic Design Category A, with a shallow frost line." },
      { label: "Licensing", body: "Texas has no statewide general contractor license. Houston can still require local registration." },
    ],
    services: [
      trade("Commercial Estimating", "/commercial-estimating-service/", "Shells, cores, and ground-up bids"),
      trade("Electrical Estimating", "/electrical-estimating-services/", "Power, lighting, and gear"),
      trade("Plumbing Estimating", "/plumbing-estimating-services/", "Fixtures and piping"),
      trade("HVAC Estimating", "/hvac-estimating-services/", "Cooling-led equipment"),
      trade("Roofing Estimating", "/roofing-estimating-services/", "Roof area and wind details"),
      trade("MEP Estimating", "/mep-estimating-services/", "Combined building systems"),
    ],
    siblings: [
      { title: "Dallas", href: "/texas/dallas-construction-estimating/" },
      { title: "Fort Worth", href: "/texas/fort-worth-construction-estimating/" },
      { title: "San Antonio", href: "/texas/san-antonio-construction-estimating/" },
    ],
    faq: [
      { question: "How much does Houston construction estimating cost?", answer: "The fee follows sheet count, trades, and your deadline. Construction Estimations sends a free quote before work starts. The quote is free. The estimate is priced." },
      { question: "Do you have construction estimating services near me in Houston?", answer: "We work online for Houston ZIP codes. We price local labor and material rates. We do not keep a Houston office." },
      { question: "Can I hire an estimator for one Houston bid?", answer: "Yes. Send one project or keep estimating on call. Each upload still starts with a free quote." },
      { question: "Do you price Houston commercial estimating services?", answer: "Yes. We measure the commercial set you upload. Open the commercial estimating page when you want the full building scope explained." },
      { question: "How fast is a Houston takeoff?", answer: "Most packages return in 24 to 48 hours. Incomplete sets or large MEP packages can take longer." },
      { question: "Do you pull permits at the Houston Permitting Center?", answer: "No. We estimate from documents. You or your design team pulls the permit." },
    ],
    ctaTitle: "Send Your Houston Plans Before Bid Day",
    ctaBody: "Upload your drawings to Construction Estimations for Houston construction estimating with a free quote before work starts.",
  },
  {
    key: "dallas",
    slug: "texas/dallas-construction-estimating",
    city: "Dallas",
    state: "Texas",
    parentHref: "/texas-construction-estimating-services/",
    parentLabel: "Texas construction estimating",
    title: "Dallas Construction Estimating | Free Quote",
    description: "Dallas construction estimating for commercial and trade bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    heroTitle: "Dallas Construction Estimating for Metroplex Bids",
    heroBody: "We measure Dallas drawings and price labor and material to the project ZIP code. General contractors and trade contractors upload plans, approve a free quote, and get the package in 24 to 48 hours.",
    upload: "Upload Dallas Plans",
    note: "Free quote first. We estimate from plans. We do not pull Dallas permits or claim a Dallas office.",
    answerTitle: "What Dallas Construction Estimating Includes",
    answer: "We take off the sheets you send and we price them for a Dallas ZIP code. Addenda and city amendments belong in the upload when they change quantities.",
    factsTitle: "Dallas Facts That Change an Estimate",
    facts: [
      { label: "Permits", body: "The City of Dallas Development Services reviews building permits inside the city limits." },
      { label: "Codes", body: "Dallas commonly enforces a recent IBC edition with local amendments, including accessibility notes." },
      { label: "Climate", body: "Dallas County is commonly IECC climate zone 2A." },
      { label: "Soils", body: "North Texas expansive clay shows up on geotech reports and changes foundation scope." },
      { label: "Wind", body: "Design wind speed is site specific under ASCE 7. We follow the structural notes." },
      { label: "Licensing", body: "Texas does not issue a statewide general contractor license. Dallas may still require registration." },
    ],
    services: [
      trade("Commercial Estimating", "/commercial-estimating-service/", "Office, multifamily, and core work"),
      trade("Concrete Estimating", "/concrete-estimating-services/", "Foundations on expansive soils"),
      trade("Electrical Estimating", "/electrical-estimating-services/", "Power and lighting"),
      trade("MEP Estimating", "/mep-estimating-services/", "Combined systems"),
      trade("Roofing Estimating", "/roofing-estimating-services/", "Roof area and accessories"),
    ],
    siblings: [
      { title: "Fort Worth", href: "/texas/fort-worth-construction-estimating/" },
      { title: "Houston", href: "/texas/houston-construction-estimating/" },
      { title: "Austin", href: "/texas/austin-construction-estimating/" },
    ],
    faq: [
      { question: "How much do Dallas construction estimating services cost?", answer: "Cost follows the sheet count, the trades, and the bid date. You get a free quote first. The estimate itself is priced." },
      { question: "Do you offer construction estimating services near me in Dallas?", answer: "Yes, remotely. We price the Dallas ZIP code on the form. We do not staff a local office." },
      { question: "Can Fort Worth plans use this same page?", answer: "Use the Fort Worth page when the site is in Fort Worth. The workflow matches. The ZIP code and the city amendments do not." },
      { question: "Do you include geotech-driven foundation quantities?", answer: "Yes, when you upload the geotech report and the structural sheets. We do not assume a soil type." },
      { question: "How long does a Dallas takeoff take?", answer: "Most estimates return in 24 to 48 hours. Tell us the bid date when you upload." },
      { question: "Do you hold a Dallas contractor registration?", answer: "No. We estimate. You keep the license and the permit." },
    ],
    ctaTitle: "Get Dallas Quantities Before the Bid Deadline",
    ctaBody: "Upload your plans to Construction Estimations for Dallas construction estimating with a free quote before work starts.",
  },
  fortWorthCity,
  {
    key: "austin",
    slug: "texas/austin-construction-estimating",
    city: "Austin",
    state: "Texas",
    parentHref: "/texas-construction-estimating-services/",
    parentLabel: "Texas construction estimating",
    title: "Austin Construction Estimating | Free Quote",
    description: "Austin construction estimating for commercial and trade bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    heroTitle: "Austin Construction Estimating for Central Texas Bids",
    heroBody: "We measure Austin drawings and price labor and material to the project ZIP code. Upload plans, approve a free quote, and receive the estimate in 24 to 48 hours.",
    upload: "Upload Austin Plans",
    note: "Free quote first. We estimate from plans. We do not pull Austin permits or claim an Austin office.",
    answerTitle: "What Austin Construction Estimating Includes",
    answer: "We take off the sheets you send, including energy and site notes when they change quantities, then we price an Austin ZIP code.",
    factsTitle: "Austin Facts That Change an Estimate",
    facts: [
      { label: "Permits", body: "Austin Development Services reviews building permits inside the city." },
      { label: "Codes", body: "Austin uses a recent IBC and IECC cycle and adds Austin Energy Green Building requirements on many projects." },
      { label: "Climate", body: "Travis County is commonly IECC climate zone 2A. Confirm the zone on the energy forms." },
      { label: "Water and drainage", body: "Central Texas flash flooding and aquifer rules can change site and drainage scope when the civil sheets show them." },
      { label: "Soils", body: "Hill Country and blackland soils vary by site. We follow the geotech report." },
      { label: "Licensing", body: "No statewide general contractor license. Austin can require local registration." },
    ],
    services: [
      trade("Commercial Estimating", "/commercial-estimating-service/", "Multifamily and commercial cores"),
      trade("Sitework Estimating", "/sitework-estimating-services/", "Drainage and pad packages"),
      trade("Electrical Estimating", "/electrical-estimating-services/", "Power and lighting"),
      trade("MEP Estimating", "/mep-estimating-services/", "Combined systems"),
    ],
    siblings: [
      { title: "San Antonio", href: "/texas/san-antonio-construction-estimating/" },
      { title: "Dallas", href: "/texas/dallas-construction-estimating/" },
      { title: "Fort Worth", href: "/texas/fort-worth-construction-estimating/" },
    ],
    faq: [
      { question: "How much does Austin construction estimating cost?", answer: "Sheet count, trades, and the bid date set the fee. You see a free quote before we start." },
      { question: "Do you include Austin Energy notes?", answer: "Yes, when those requirements are on the drawings or specs you upload. We do not invent a green-building scope." },
      { question: "Do you have estimators near me in Austin?", answer: "We price Austin ZIP codes remotely. We do not keep an Austin office." },
      { question: "Can I order only a takeoff?", answer: "Yes. Ask for quantities only, or ask for a priced estimate. The quote states which one you are buying." },
      { question: "How long does it take?", answer: "Most Austin estimates return in 24 to 48 hours." },
      { question: "Do you pull the Austin permit?", answer: "No. We estimate. Your team pulls the permit." },
    ],
    ctaTitle: "Get the Austin Bid Package Counted",
    ctaBody: "Upload your plans to Construction Estimations for Austin construction estimating with a free quote before work starts.",
  },
  {
    key: "sanAntonio",
    slug: "texas/san-antonio-construction-estimating",
    city: "San Antonio",
    state: "Texas",
    parentHref: "/texas-construction-estimating-services/",
    parentLabel: "Texas construction estimating",
    title: "San Antonio Construction Estimating | Free Quote",
    description: "San Antonio construction estimating for commercial and trade bids. Upload plans, get a free quote, and ZIP-code pricing in 24 to 48 hours.",
    heroTitle: "San Antonio Construction Estimating for Bid Day",
    heroBody: "We measure San Antonio drawings and price labor and material to the project ZIP code. Upload the set, approve a free quote, and receive the estimate in 24 to 48 hours.",
    upload: "Upload San Antonio Plans",
    note: "Free quote first. We estimate from plans. We do not pull city permits or claim a San Antonio office.",
    answerTitle: "What San Antonio Construction Estimating Includes",
    answer: "We measure the trades on the set and we price a San Antonio ZIP code. Water and aquifer notes stay in the estimate only when the civil sheets show them.",
    factsTitle: "San Antonio Facts That Change an Estimate",
    facts: [
      { label: "Permits", body: "San Antonio Development Services reviews building permits in the city." },
      { label: "Codes", body: "San Antonio adopts recent IBC and energy code editions and adds local amendments." },
      { label: "Climate", body: "Bexar County is commonly IECC climate zone 2A." },
      { label: "Water", body: "Edwards Aquifer rules and SAWS notes can change site utilities when the drawings show them." },
      { label: "Soils", body: "Site soils vary. Foundation scope follows the geotech report you upload." },
      { label: "Licensing", body: "No statewide general contractor license. The city may require registration." },
    ],
    services: [
      trade("Commercial Estimating", "/commercial-estimating-service/", "Commercial and multifamily bids"),
      trade("Sitework Estimating", "/sitework-estimating-services/", "Utilities and paving"),
      trade("Concrete Estimating", "/concrete-estimating-services/", "Foundations and slabs"),
      trade("Electrical Estimating", "/electrical-estimating-services/", "Power and lighting"),
    ],
    siblings: [
      { title: "Austin", href: "/texas/austin-construction-estimating/" },
      { title: "Houston", href: "/texas/houston-construction-estimating/" },
      { title: "Dallas", href: "/texas/dallas-construction-estimating/" },
    ],
    faq: [
      { question: "How much does San Antonio construction estimating cost?", answer: "The fee follows the size of the set and the trades you need. You get a free quote first." },
      { question: "Do you price SAWS or aquifer scope automatically?", answer: "No. We price those items when the civil drawings and specs include them." },
      { question: "Can I hire estimators for one San Antonio project?", answer: "Yes. One bid or ongoing help. Each job starts with a free quote." },
      { question: "Do you work near me in San Antonio?", answer: "We work online and price the San Antonio ZIP code. We do not keep a local office." },
      { question: "How fast is delivery?", answer: "Most estimates return in 24 to 48 hours." },
      { question: "Do you pull San Antonio permits?", answer: "No. We estimate from the plans." },
    ],
    ctaTitle: "Send the San Antonio Drawings",
    ctaBody: "Upload your plans to Construction Estimations for San Antonio construction estimating with a free quote before work starts.",
  },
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
