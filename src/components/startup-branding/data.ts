import { figmaAssets } from "./figma-assets";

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
};

export const problems = [
  ["Generic looks unfinished", "Template logos and stock layouts make investors doubt a strong product."],
  ["Wrong-sized spend", "An enterprise rebrand too early wastes runway. No brand at all stalls your first sales."],
  [
    "Everything says something different",
    "Deck, site and ads made by separate vendors confuse the people you need to convince.",
  ],
] as const;

export const services = [
  {
    title: "Brand strategy and positioning",
    description:
      "The one clear idea, audience and message that make your startup easy to remember and easy to explain.",
    icon: figmaAssets.strategy,
  },
  {
    title: "Logo and brand identity",
    description:
      "A logo system with colour, typography and guidelines your team can use without calling us.",
    icon: figmaAssets.identity,
  },
  {
    title: "Pitch deck and investor material",
    description:
      "A deck that explains the business, the market and the ask the way investors read them.",
    icon: figmaAssets.pitch,
  },
  {
    title: "Website and product UI/UX design",
    description:
      "Sites and product screens designed to turn visitors into sign-ups, demos and enquiries.",
    icon: figmaAssets.website,
  },
  {
    title: "Launch marketing",
    description:
      "Campaigns that win your first customers. See our digital marketing agency for startups.",
    icon: figmaAssets.launch,
  },
  {
    title: "Product and systems build",
    description:
      "Websites, apps, CRM and ERP built on your brand. See our software development company for startups.",
    icon: figmaAssets.systems,
  },
] as const;

export const audiences = [
  { label: "Pre-launch founders (seed and angel)", icon: figmaAssets.sprout },
  { label: "Growth-stage companies", icon: figmaAssets.growth },
  { label: "Launch-stage startups", icon: figmaAssets.startup },
  { label: "Tech and deep-tech ventures", icon: figmaAssets.screen },
  {
    label: "Consumer and D2C startups, including food and wellness brands",
    icon: figmaAssets.archive,
  },
] as const;

export type WorkProject = {
  name: string;
  slug: string;
  description: string;
  services?: string;
  image?: string;
  caseStudySlug?: string;
};

export const projects: readonly WorkProject[] = [
  {
    name: "Erthaloka",
    slug: "erthaloka",
    services: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
    description:
      "Erthaloka, a sustainability and deep-tech platform for measuring and acting on natural-capital value. Cravent shaped the strategy, identity, interface and motion story that make a complex idea easy to grasp.",
    image: figmaAssets.erthaloka,
    caseStudySlug: "erthaloka-branding",
  },
  {
    name: "Mofra",
    slug: "mofra",
    description: "Mofra, a wellness brand for organic food and wellness products.",
    image: figmaAssets.mofra,
    caseStudySlug: "mofra-branding",
  },
  {
    name: "Khod& Co",
    slug: "khod",
    description: "KHOD&CO, an organic food brand.",
  },
];

export const processSteps = [
  ["Understand", "We study your product, customers, market and competitors before drawing anything."],
  ["Define", "We set your position and the smallest believable brand for your stage."],
  ["Build", "Identity, website, pitch material and launch assets, built as one system."],
  ["Launch", "We take it to customers, investors and partners."],
  ["Improve", "We review results and refine what works."],
] as const;

export const faqs = [
  {
    question: "What does a branding agency for startups do?",
    answer:
      "It defines how your company is positioned, then designs the identity and materials that express it: messaging, logo system, pitch deck, website and launch campaigns. Cravent also connects marketing and technology so the brand works in sales, not just on slides.",
  },
  {
    question: "When should a startup invest in branding?",
    answer:
      "Before you ask strangers for money or attention: ahead of the first pitch, public launch or paid campaign. Pre-launch you need positioning, a clean identity and a credible website. Heavier systems can wait for traction.",
  },
  {
    question: "Can we start with the identity alone?",
    answer:
      "Yes. Many founders start with positioning and a logo system, then add the deck, website and launch marketing as funding or traction arrives. The Growth Audit tells you what to do first and what can wait.",
  },
  {
    question: "How is Cravent different from a freelancer or a design studio?",
    answer:
      "A freelancer or studio usually delivers one piece, such as a logo. Cravent runs branding, marketing, strategy and technology as one practice, with senior people doing the design and writing, so logo, deck, site and ads fit together.",
  },
  {
    question: "How much does startup branding cost in India?",
    answer:
      "It depends on stage and scope: identity alone costs far less than identity, website and launch marketing. The Growth Audit gives you a scoped proposal with clear deliverables, so you know what you are paying for before you commit.",
  },
  {
    question: "Do you work with startups outside Puducherry?",
    answer:
      "Yes. Cravent is based in Puducherry (Pondicherry) and works with startups in other cities and regions too. Workshops and reviews run over video, and we meet in person where it helps.",
  },
] as const;
