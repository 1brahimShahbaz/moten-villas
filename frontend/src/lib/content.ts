import type { ImageKey } from "./images";
import type { VideoKey } from "./videos";

/**
 * CONTENT
 * ───────
 * VERIFIED  = taken from motenvillas.com (Dec 2026).
 * PROPOSED  = new copy written for this design; needs client sign-off.
 * PLACEHOLDER = must be replaced with real information before launch.
 */

export const company = {
  name: "Moten Villas",
  /** VERIFIED — tagline beneath the wordmark on the existing logo */
  tagline: "Concrete plans for your home",
  /** VERIFIED */
  address: ["43c, Office 302, Lane 12", "Bukhari Commercial Area", "Phase 6, DHA, Karachi 75500"],
  /** VERIFIED */
  email: "motendevelopers@gmail.com",
  /** VERIFIED — WhatsApp link on the existing site */
  whatsapp: "+92 320 8271406",
  whatsappHref: "https://wa.me/923208271406",
  /** VERIFIED */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/motendevelopers/" },
    { label: "Facebook", href: "https://www.facebook.com/motendevelopers/" },
    { label: "YouTube", href: "https://www.youtube.com/@motendevelopers9848" },
  ],
  /** VERIFIED — stated on the existing site ("over 17 years of experience") */
  experience: "17+",
  /** PLACEHOLDER — office landline not yet supplied; hidden on the site while null */
  phone: null as string | null,
  /** PLACEHOLDER — opening hours not yet supplied; hidden on the site while null */
  hours: null as string | null,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

/* ── Homepage sections (drives the side rail) ─────────────── */
export const chapters = [
  { id: "journey", label: "Journey" },
  { id: "process", label: "Process" },
  { id: "film", label: "Film" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "start", label: "Start" },
  { id: "commission", label: "Commission" },
];

/* ── Homepage journey: one walk through the house ────────────
   Each room's `id` matches a chapter in src/lib/journey.manifest.json
   (frames built by scripts/build-journey.mjs). The first room is the
   intro (headline over the arrival); the rest are side panels.
   Title markup: "|" breaks a line, *text* is set in italic.
   Copy reuses VERIFIED facts and the PROPOSED lines already on the site. */
export const journeyIntro = {
  eyebrow: ["Residential Construction", "DHA Karachi"],
  title: "Built Around|*The Way* You Live.",
  lede: "Thoughtfully designed. Precisely executed. Homes shaped around the lives within them.",
};

export const journeyRooms: {
  id: string;
  label: string;
  title: string;
  body: string;
  link?: { label: string; href: string };
}[] = [
  { id: "arrival", label: "Arrival", title: "", body: "" },
  {
    id: "threshold",
    label: "Entering the home",
    title: "A home is felt|*before* it is understood.",
    body: "For more than 17 years, Moten Villas has built homes in Karachi with one idea in mind: a house should be shaped around the people who live in it.",
    link: { label: "Our story", href: "/about" },
  },
  {
    id: "living",
    label: "Innovative design",
    title: "Shaped around|*light and air.*",
    body: "Plans shaped around light, air and the way a family actually moves through a day, so the house is practical as well as beautiful.",
  },
  {
    id: "stair",
    label: "Staircases",
    title: "The sculptural|*centre of the house.*",
    body: "Engineered to the millimetre, on foundations and frames planned and supervised so the house stands true for generations.",
  },
  {
    id: "kitchen",
    label: "Woodwork",
    title: "Joinery that|*stays crisp.*",
    body: "Joinery in solid timber, with detailing that stays crisp over time, planned together with the architecture.",
  },
  {
    id: "atrium",
    label: "Light",
    title: "Light that changes|*with the hour.*",
    body: "Double-height volumes and concealed, layered lighting, planned with the interiors rather than after them.",
  },
  {
    id: "private",
    label: "Quality for years",
    title: "Built to|*age well.*",
    body: "Materials and details chosen to age well, so the home looks better in its tenth year than its first.",
  },
  {
    id: "stone",
    label: "Stone & marble",
    title: "Selected|*by the slab.*",
    body: "Stone and marble selected by slab, laid with the veining in mind, and finished by hand.",
  },
  {
    id: "courtyard",
    label: "Green living",
    title: "Working *with*|Karachi's climate.",
    body: "Courtyards, shading, cross-ventilation and planting that work with Karachi's climate rather than against it.",
  },
  {
    id: "dusk",
    label: "Handover",
    title: "The keys,|*and a relationship.*",
    body: "We walk you through your finished home and hand over its documentation, and we stay with you after you move in.",
    link: { label: "Start a project", href: "/contact#inquiry" },
  },
];

/* ── Expertise — built from the five areas on the existing site ── */
export const expertise: { title: string; body: string; image: ImageKey; note: string }[] = [
  {
    title: "Strong Foundations",
    note: "Structure",
    body: "Every residence starts below ground. Foundations, frames and slabs are planned and supervised so the house stands true for generations.",
    image: "colonnade",
  },
  {
    title: "Innovative Design",
    note: "Form",
    body: "Plans shaped around light, air and the way a family actually moves through a day, so the house is practical as well as beautiful.",
    image: "stairCurve",
  },
  {
    title: "Green Living",
    note: "Climate",
    body: "Courtyards, shading, cross-ventilation and planting that work with Karachi's climate rather than against it.",
    image: "facadeSandstone",
  },
  {
    title: "Quality for Years",
    note: "Longevity",
    body: "Materials and details chosen to age well, so the home looks better in its tenth year than its first.",
    image: "travertineHall",
  },
];

/* ── Process ─────────────────────────────────────────────── */
export const process: {
  n: string;
  title: string;
  short: string;
  body: string;
  outcomes: string[];
  image: ImageKey;
}[] = [
  {
    n: "01",
    title: "Initial Consultation",
    short: "We listen first.",
    body: "We sit down with you, ideally on the plot itself, to understand how your family lives, what you need from the house, your budget and your timeline.",
    outcomes: ["Site visit", "Brief & priorities", "Budget framework"],
    image: "facadeSandstone",
  },
  {
    n: "02",
    title: "Planning & Design Coordination",
    short: "The brief becomes a plan.",
    body: "We coordinate architects, structural engineers and interior designers so that the design, the approvals and the build are planned together from the start.",
    outcomes: ["Design coordination", "Approvals pathway", "Preliminary schedule"],
    image: "stairIvory",
  },
  {
    n: "03",
    title: "Technical Development",
    short: "Every detail resolved on paper.",
    body: "Drawings, specifications and value engineering are finished before work begins on site, so costs are understood and the build has no surprises.",
    outcomes: ["Working drawings", "Material specification", "Value engineering"],
    image: "colonnade",
  },
  {
    n: "04",
    title: "Construction Execution",
    short: "Built under supervision.",
    body: "Our professionals supervise construction on site every day, managing trades, sequencing and safety while keeping you informed at each milestone.",
    outcomes: ["Site supervision", "Trade management", "Progress reporting"],
    image: "facadeStoneDusk",
  },
  {
    n: "05",
    title: "Quality Inspections",
    short: "Checked, then checked again.",
    body: "We inspect structure, services and finishes at defined stages, and nothing is closed up until it has been signed off.",
    outcomes: ["Stage inspections", "Snagging", "Services testing"],
    image: "marbleTimber",
  },
  {
    n: "06",
    title: "Final Handover",
    short: "The keys, and a relationship.",
    body: "We walk you through your finished home and hand over its documentation, and we stay with you after you move in.",
    outcomes: ["Walk-through", "Documentation", "After-care"],
    image: "doubleHeight",
  },
];

/* ── Craftsmanship ───────────────────────────────────────── */
export const craft: { title: string; caption: string; image: ImageKey }[] = [
  { title: "Stone & Marble", caption: "Selected by slab, laid with the veining in mind.", image: "stoneHearth" },
  { title: "Woodwork", caption: "Joinery in solid timber with detailing that stays crisp over time.", image: "stairWalnut" },
  { title: "Staircases", caption: "The sculptural centre of the house, engineered to the millimetre.", image: "stairCurve" },
  { title: "Light", caption: "Concealed, layered lighting that changes with the hour.", image: "stairDark" },
  { title: "Finishes", caption: "Plaster, travertine and metal, finished by hand.", image: "travertineHall" },
  { title: "Precision", caption: "Plumb lines, true levels and consistent joints on every surface.", image: "marbleTimber" },
];

/* ── Services — from the existing site's stated capabilities ── */
export const services: {
  n: string;
  slug: string;
  title: string;
  summary: string;
  detail: string;
  includes: string[];
  image: ImageKey;
}[] = [
  {
    n: "01",
    slug: "residential-construction",
    title: "Residential Construction",
    summary: "Villas and family homes, from foundation to handover.",
    detail: "Our core work: complete construction of private residences in Karachi, managed by one accountable team from groundbreaking to the day you receive the keys.",
    includes: ["Grey structure", "Finishing works", "Services & MEP", "Landscaping coordination"],
    image: "facadeStoneDusk",
  },
  {
    n: "02",
    slug: "renovation",
    title: "Home Renovation",
    summary: "Renewing existing homes with the same care as a new build.",
    detail: "Extensions, remodels and full refurbishments that bring older houses up to today's standards of comfort, structure and finish.",
    includes: ["Structural assessment", "Remodelling", "Extensions", "Facade renewal"],
    image: "facadeTimber",
  },
  {
    n: "03",
    slug: "interior-design",
    title: "Interior Design",
    summary: "Interiors designed together with the architecture.",
    detail: "Material palettes, joinery, lighting and finishes planned with the architecture, so the inside and outside of the house work as one design.",
    includes: ["Material palettes", "Custom joinery", "Lighting design", "Finishes"],
    image: "doubleHeight",
  },
  {
    n: "04",
    slug: "project-management",
    title: "Project Management",
    summary: "One team responsible for time, cost and quality.",
    detail: "Planning, procurement, scheduling and supervision handled by experienced professionals, with clear reporting at every stage.",
    includes: ["Scheduling", "Procurement", "Cost control", "Site supervision"],
    image: "colonnade",
  },
  {
    n: "05",
    slug: "value-engineering",
    title: "Value Engineering",
    summary: "Getting the most quality out of every rupee.",
    detail: "We review the design and specification for cheaper ways to reach the same result, and we never cut the structure or the details that matter.",
    includes: ["Specification review", "Alternatives analysis", "Lifecycle costing"],
    image: "marbleTimber",
  },
  {
    n: "06",
    slug: "commercial-corporate",
    title: "Commercial & Corporate",
    summary: "Workplaces built to the same standard as our homes.",
    detail: "Corporate offices and commercial spaces with modern finishes and practical layouts that help people do their best work.",
    includes: ["Office fit-out", "Commercial build", "Infrastructure"],
    image: "whiteVolumes",
  },
];

/* ── Projects — DEMONSTRATION ONLY ───────────────────────── */
/* PLACEHOLDER: these eight entries are design stand-ins, not real Moten
   Villas projects, and are no longer labelled as such on the site. Replace
   them with real projects (and year/plot/status) before launch.        */
export type ProjectCategory = "Residential" | "Renovation" | "Interior" | "Commercial";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year?: string;
  plot?: string;
  status?: string;
  image: ImageKey;
  gallery: ImageKey[];
  summary: string;
  /** PLACEHOLDER — a Moten Villas film from YouTube standing in for this project's own walkthrough */
  film?: VideoKey;
}

export const projects: Project[] = [
  {
    slug: "demo-courtyard-house",
    title: "The Courtyard House",
    category: "Residential",
    location: "DHA, Karachi",
    image: "heroDusk",
    gallery: ["entrance", "doubleHeight", "stairCurve", "stoneHearth", "travertineHall"],
    summary: "A family home arranged around a planted inner court, with deep overhangs and stone-lined thresholds.",
    film: "villa26Tour",
  },
  {
    slug: "demo-stone-residence",
    title: "Stone Terrace Residence",
    category: "Residential",
    location: "Karachi",
    image: "facadeStoneDusk",
    gallery: ["colonnade", "stairWalnut", "marbleTimber", "kitchenWalnut", "diningStone"],
    summary: "Layered stone terraces stepping up three storeys, each with its own outdoor room.",
    film: "house1300",
  },
  {
    slug: "demo-garden-pavilion",
    title: "Garden Pavilion",
    category: "Residential",
    location: "Karachi",
    image: "cantilever",
    gallery: ["whiteVolumes", "stairIvory", "doubleHeight", "travertineHall", "colonnade"],
    summary: "A long, low volume that cantilevers over the garden and opens fully onto it.",
    film: "bungalow1000Phase6",
  },
  {
    slug: "demo-timber-house",
    title: "Timber Screen House",
    category: "Renovation",
    location: "Karachi",
    image: "facadeTimber",
    gallery: ["entrance", "kitchenWalnut", "stairWalnut", "stoneHearth", "marbleTimber"],
    summary: "An existing home re-planned and re-clad, with timber screens filtering the western sun.",
    film: "classicalBungalow",
  },
  {
    slug: "demo-travertine-interiors",
    title: "Travertine Interiors",
    category: "Interior",
    location: "Karachi",
    image: "doubleHeight",
    gallery: ["travertineHall", "stoneHearth", "diningStone", "stairCurve", "marbleTimber"],
    summary: "A complete interior in travertine, walnut and lime plaster under a double-height volume.",
    film: "seharClassical",
  },
  {
    slug: "demo-pool-villa",
    title: "Pool Villa",
    category: "Residential",
    location: "Karachi",
    image: "poolVilla",
    gallery: ["pergolaNight", "doubleHeight", "stairIvory", "diningStone", "travertineHall"],
    summary: "A villa set beside a long reflecting pool, with living spaces opening onto the water.",
    film: "spanishVilla",
  },
  {
    slug: "demo-sandstone-house",
    title: "Sandstone House",
    category: "Residential",
    location: "Karachi",
    image: "facadeSandstone",
    gallery: ["colonnade", "stairIvory", "travertineHall", "stoneHearth", "entrance"],
    summary: "A quiet sandstone volume set behind a landscaped forecourt.",
    film: "phase8Basement",
  },
  {
    slug: "demo-corporate-office",
    title: "Corporate Office",
    category: "Commercial",
    location: "Karachi",
    image: "whiteVolumes",
    gallery: ["colonnade", "travertineHall", "diningStone", "stairDark", "marbleTimber"],
    summary: "A workplace with calm material finishes, daylight and practical, flexible floors.",
    film: "commercial200",
  },
];

/** PROPOSED — general approach copy shown on every project page. */
export const projectDetails = [
  { title: "Structure", body: "Foundations and frame engineered for the plot, and supervised on site at every pour." },
  { title: "Facade & envelope", body: "Openings, shading and materials arranged for privacy, daylight and Karachi's heat." },
  { title: "Materials", body: "Stone, timber and finishes chosen by sample on site, for how they will age." },
  { title: "Services & lighting", body: "Plumbing, electrics and layered lighting planned with the interiors, not after them." },
];

export const projectCategories: ("All" | ProjectCategory)[] = ["All", "Residential", "Renovation", "Interior", "Commercial"];


/* ── Homepage 06: "Find your starting point" (HouseFinder) ──────────
   The visitor answers five questions; the closest houses we have built are
   suggested. Every starting point is a real Moten Villas house published on
   the YouTube channel (videos.ts). Facts restate the published titles only;
   `style` comes from the film itself; anything not known is left null
   (null counts as "unknown", never as a mismatch). The Khayaban-e-Sehar film
   (seharClassical) is left out: its thumbnail is the same house as
   classicalBungalow, so it would only repeat it.
   Copy: PROPOSED. Budget tiers: PLACEHOLDER (no figures until Moten Villas
   confirms real PKR bands; each house's tier is an estimate from plot size). */

export type FinderQuestion = "need" | "plot" | "style" | "location" | "budget";

export const finder = {
  eyebrow: "Plan your home",
  title: "Find a house *made for your plot.*",
  body: "Tell us about your plot, the style you like and your budget. We will show you the houses we have built that come closest, so you can start from something real.",
  note: "Every starting point is a house we have built, filmed and published on our channel.",
  cta: "Send this brief on WhatsApp",
  questions: [
    {
      id: "need",
      q: "What are you building?",
      weight: 5,
      options: [
        { id: "home", label: "A family home", phrase: "a family home" },
        { id: "basement", label: "A home with a basement", phrase: "a home with a basement" },
        { id: "commercial", label: "A commercial building", phrase: "a commercial building" },
      ],
    },
    {
      id: "plot",
      q: "What size is your plot?",
      weight: 3,
      options: [
        { id: "small", label: "Up to 120 sq. yd.", phrase: "on a plot of up to 120 sq. yd." },
        { id: "mid", label: "200 to 500 sq. yd.", phrase: "on a plot of 200 to 500 sq. yd." },
        { id: "large", label: "1,000 sq. yd. and above", phrase: "on a plot of 1,000 sq. yd. or more" },
      ],
    },
    {
      id: "style",
      q: "Which style speaks to you?",
      weight: 2,
      options: [
        { id: "contemporary", label: "Contemporary", phrase: "contemporary in style" },
        { id: "classical", label: "Classical", phrase: "classical in style" },
        { id: "spanish", label: "Spanish", phrase: "Spanish in style" },
      ],
    },
    {
      id: "location",
      q: "Where is the plot?",
      weight: 1.5,
      options: [
        { id: "p6", label: "DHA Phase 6", phrase: "in DHA Phase 6" },
        { id: "p8", label: "DHA Phase 8", phrase: "in DHA Phase 8" },
        { id: "dha", label: "Elsewhere in DHA", phrase: "elsewhere in DHA" },
        { id: "unsure", label: "Not decided yet", phrase: "with the location still open" },
      ],
    },
    {
      id: "budget",
      q: "What is your budget?",
      weight: 1,
      options: [
        { id: "essential", label: "Essential", phrase: "on an essential budget" },
        { id: "comfortable", label: "Comfortable", phrase: "on a comfortable budget" },
        { id: "premium", label: "Premium", phrase: "on a premium budget" },
        { id: "signature", label: "Signature", phrase: "on a signature budget" },
      ],
    },
  ] as { id: FinderQuestion; q: string; weight: number; options: { id: string; label: string; phrase: string }[] }[],
  /** pre-selected answers (the visitor can change or clear any of them) */
  defaults: { need: "home", plot: "large", style: "contemporary", location: "unsure", budget: "premium" } as Partial<Record<FinderQuestion, string>>,
};

export interface StartingPoint {
  id: string;
  film: VideoKey;
  title: string;
  /** VERIFIED facts, restated from the published film title */
  facts: { label: string; value: string }[];
  tags: { need: "home" | "basement" | "commercial"; plot: "small" | "mid" | "large" | null; style: "contemporary" | "classical" | "spanish" | null; location: "p6" | "p8" | null; budget: "essential" | "comfortable" | "premium" | "signature" | null };
}

export const startingPoints: StartingPoint[] = [
  {
    id: "residence-1300",
    film: "house1300",
    title: "A 1,300-yard residence",
    facts: [
      { label: "Plot", value: "1,300 sq. yd." },
      { label: "Location", value: "DHA Karachi" },
      { label: "Built in", value: "14 months" },
    ],
    tags: { need: "home", plot: "large", style: "contemporary", location: null, budget: "signature" },
  },
  {
    id: "spanish-villa",
    film: "spanishVilla",
    title: "A custom Spanish villa",
    facts: [
      { label: "Style", value: "Spanish" },
      { label: "Location", value: "DHA Karachi" },
      { label: "Brief", value: "Built around the client's dream" },
    ],
    tags: { need: "home", plot: null, style: "spanish", location: null, budget: "signature" },
  },
  {
    id: "bungalow-1000-phase-6",
    film: "bungalow1000Phase6",
    title: "A 1,000-yard bungalow in Phase 6",
    facts: [
      { label: "Plot", value: "1,000 sq. yd." },
      { label: "Location", value: "DHA Phase 6" },
    ],
    tags: { need: "home", plot: "large", style: "contemporary", location: "p6", budget: "premium" },
  },
  {
    id: "classical-bungalow-1000",
    film: "classicalBungalow",
    title: "A 1,000-yard classical bungalow",
    facts: [
      { label: "Plot", value: "1,000 sq. yd." },
      { label: "Location", value: "DHA Phase 6" },
      { label: "Style", value: "Classical" },
    ],
    tags: { need: "home", plot: "large", style: "classical", location: "p6", budget: "premium" },
  },
  {
    id: "bungalow-1000-basement",
    film: "bungalow1000Basement",
    title: "A 1,000-yard bungalow with basement",
    facts: [
      { label: "Plot", value: "1,000 sq. yd." },
      { label: "Location", value: "DHA Karachi" },
      { label: "Includes", value: "Basement" },
    ],
    tags: { need: "basement", plot: "large", style: "contemporary", location: null, budget: "premium" },
  },
  {
    id: "bungalow-500",
    film: "bungalow500",
    title: "A 500-yard single-unit bungalow",
    facts: [
      { label: "Plot", value: "500 sq. yd." },
      { label: "Location", value: "DHA Karachi" },
      { label: "Layout", value: "Single unit" },
    ],
    tags: { need: "home", plot: "mid", style: null, location: null, budget: "comfortable" },
  },
  {
    id: "phase-8-basement-100",
    film: "phase8Basement",
    title: "A 100-yard house with basement",
    facts: [
      { label: "Plot", value: "100 sq. yd." },
      { label: "Location", value: "DHA Phase 8, near Creek Vista" },
      { label: "Includes", value: "Basement" },
    ],
    tags: { need: "basement", plot: "small", style: "contemporary", location: "p8", budget: "essential" },
  },
  {
    id: "phase-8-120",
    film: "phase8House120",
    title: "A 120-yard house in Phase 8",
    facts: [
      { label: "Plot", value: "120 sq. yd." },
      { label: "Location", value: "DHA Phase 8" },
    ],
    tags: { need: "home", plot: "small", style: "contemporary", location: "p8", budget: "essential" },
  },
  {
    id: "phase-8-three-storey",
    film: "phase8ThreeStorey",
    title: "A three-storey, 120-yard house",
    facts: [
      { label: "Plot", value: "120 sq. yd." },
      { label: "Covered area", value: "3,240 sq. ft." },
      { label: "Location", value: "DHA Phase 8" },
    ],
    tags: { need: "home", plot: "small", style: null, location: "p8", budget: "essential" },
  },
  {
    id: "commercial-200",
    film: "commercial200",
    title: "A 200-yard commercial building",
    facts: [
      { label: "Plot", value: "200 sq. yd." },
      { label: "Location", value: "DHA Karachi" },
      { label: "Use", value: "Commercial" },
    ],
    tags: { need: "commercial", plot: "mid", style: null, location: null, budget: null },
  },
  {
    id: "villa-26",
    film: "villa26Tour",
    title: "The 26th Villa",
    facts: [{ label: "Film", value: "Full house tour" }],
    tags: { need: "home", plot: null, style: "contemporary", location: null, budget: null },
  },
];

/* ── About page: sections 01–02 ───────────────────────────── */
/** A run of words in the scroll-lit statement; `em` words are set in walnut italics. */
export type StatementRun = { t: string; em?: boolean };

export const aboutIntro = {
  eyebrow: "Who we are",
  place: "Phase 6, DHA Karachi",
  /** VERIFIED — rephrased from the existing site's "About" copy */
  statement: [
    { t: "At Moten Villas we keep looking for better ways to build, using new methods and technology to create remarkable" },
    { t: "residential, commercial and corporate spaces.", em: true },
    { t: "Above all, we build" },
    { t: "lifetime relationships", em: true },
    { t: "with our clients, and every project is" },
    { t: "supervised by professionals.", em: true },
  ] as StatementRun[],
  experienceLabel: "Years of experience",
  /** VERIFIED — capabilities and sectors named on the existing site */
  register: [
    { label: "Capabilities", items: ["Infrastructure", "Interior design", "Value engineering", "Project management"] },
    { label: "Spaces", items: ["Residential", "Commercial", "Corporate"] },
  ],
  /** PROPOSED — restates the "Supervised, not subcontracted" principle */
  onSite: {
    label: "On site",
    body: "Experienced professionals supervise every stage. One team stays accountable for the whole house.",
  },
};

export const aboutPhilosophy = {
  eyebrow: "Philosophy",
  /** PROPOSED */
  title: ["Design and construction,", "held in one hand."],
  /** VERIFIED — quote from the existing site */
  quote: ["It\u2019s more than just a project;", "it\u2019s a vision brought to life."],
  /** PROPOSED — from the design/construction halves further down the page */
  notes: [
    { label: "Design", body: "Coordinated with architects and engineers from day one." },
    { label: "Construction", body: "Executed on site under professional supervision." },
  ],
  image: "facadeTimber" as const,
};
