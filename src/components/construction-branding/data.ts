export const CONSTRUCTION_ASSET_BASE = "/assets/construction-branding";

export const sectionLinks = [
  { href: "#challenge", label: "The challenge" },
  { href: "#services", label: "Our services" },
  { href: "#industries", label: "Who we work with" },
  { href: "#work", label: "Our work" },
  { href: "#process", label: "Our process" },
] as const;

export const contact = {
  email: "info@cravent.in",
  phone: "+91 87783 45901",
  tel: "tel:+918778345901",
  whatsapp: "https://wa.me/918778345901",
} as const;

export const problems = [
  ["Strong work, weak presentation", "Good projects hidden behind dated brochures and sites."],
  ["One firm, many looks", "Cards, site boards, decks and social look unrelated."],
  ["Hard to stand out", 'Many firms say "quality" and "trust". Few show what makes them different.'],
] as const;

export const services = [
  {
    title: "Positioning and strategy:",
    description: "What you build or design, for whom and why you are different.",
    icon: `${CONSTRUCTION_ASSET_BASE}/service-1.png`,
  },
  {
    title: "Identity and brand book:",
    description: "Name, logo and a visual system your whole team can use.",
    icon: `${CONSTRUCTION_ASSET_BASE}/service-2.png`,
  },
  {
    title: "Project naming and launch branding",
    description: "Names and identities for new projects, townships and collections.",
    icon: `${CONSTRUCTION_ASSET_BASE}/service-3.png`,
  },
  {
    title: "Sales, project and portfolio material",
    description: "Brochures, site boards, decks and portfolios that carry your standard.",
    icon: `${CONSTRUCTION_ASSET_BASE}/service-4.png`,
  },
  {
    title: "Digital marketing",
    description:
      "Marketing for construction and real estate that turns interest into enquiries and site visits.",
    icon: `${CONSTRUCTION_ASSET_BASE}/service-5.png`,
  },
  {
    title: "Websites and systems",
    description: "Websites, CRMs and project tools for construction and real estate.",
    icon: `${CONSTRUCTION_ASSET_BASE}/service-6.png`,
  },
] as const;

export const audiences = [
  { label: "Builders and developers", icon: `${CONSTRUCTION_ASSET_BASE}/audience-1.png` },
  { label: "Interior designers and decorators", icon: `${CONSTRUCTION_ASSET_BASE}/audience-2.png` },
  { label: "Architects and design consultancies", icon: `${CONSTRUCTION_ASSET_BASE}/audience-3.png` },
  { label: "Exterior, facade and landscape firms", icon: `${CONSTRUCTION_ASSET_BASE}/audience-4.png` },
  {
    label: "Stone, tile and building-material suppliers",
    icon: `${CONSTRUCTION_ASSET_BASE}/audience-5.png`,
  },
] as const;

export type WorkProject = {
  name: string;
  slug: string;
  caseStudySlug?: string;
  description: string;
  services?: string;
  image: string;
};

export const projects: readonly WorkProject[] = [
  {
    name: "Arkisan",
    slug: "arkisan",
    caseStudySlug: "arkisan-branding",
    services: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
    description:
      "Arkisan, an identity built around engineering precision and transparency for a home construction and engineering firm",
    image: `${CONSTRUCTION_ASSET_BASE}/arkisan.png`,
  },
  {
    name: "Lemurian Designers",
    slug: "lemurian-designers",
    description: "A stone design company that also does some interior and exterior work.",
    image: `${CONSTRUCTION_ASSET_BASE}/lemurian-designers.png`,
  },
];

export const processSteps = [
  {
    title: "Understand",
    description: "Your work, clients and competitors.",
    image: `${CONSTRUCTION_ASSET_BASE}/process/understand.webp`,
  },
  {
    title: "Define",
    description: "The positioning and the proof you can show.",
    image: `${CONSTRUCTION_ASSET_BASE}/process/define.webp`,
  },
  {
    title: "Build",
    description: "Identity, material and templates.",
    image: `${CONSTRUCTION_ASSET_BASE}/process/build.webp`,
  },
  {
    title: "Launch",
    description: "Roll out across site, print and digital.",
    image: `${CONSTRUCTION_ASSET_BASE}/process/launch.webp`,
  },
  {
    title: "Improve",
    description: "Refine as projects and enquiries grow.",
    image: `${CONSTRUCTION_ASSET_BASE}/process/improve.webp`,
  },
] as const;

export const faqs = [
  {
    question: "What does branding for a construction or real estate company include?",
    answer:
      "Positioning, name and logo, a brand book, project and sales material, and templates for your team.",
  },
  {
    question: "Do you work with architects and interior designers?",
    answer:
      "Yes. We build identities and portfolio material for design practices as well as builders.",
  },
  {
    question: "Can you brand a stone, tile or material supplier?",
    answer: "Yes. Lemurian Designers is a stone design company we worked with.",
  },
  {
    question: "Can you name and brand a new project or township?",
    answer: "Yes, from the name through launch material.",
  },
  {
    question: "We are a small contractor. Is this for us?",
    answer: "Yes. A clear name and consistent look help a small firm win larger work.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer: "Yes. Cravent is based in Puducherry and works with businesses across India.",
  },
] as const;
