import { assets } from "./figma-assets";

export const sectionLinks = [
  { href: "#challenge", label: "The challenge" },
  { href: "#services", label: "Our services" },
  { href: "#who-we-work-with", label: "Who we work with" },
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
  ["Looks like every other label", "Similar logos and photos make it hard to be remembered."],
  ["Collection without a story", "Pieces sell once but do not build a following."],
  ["Inconsistent everywhere", "Tags, packaging, social and website do not match."],
] as const;

export const services = [
  { title: "Positioning and brand strategy", description: "Who you dress, what you stand for and where you sit in the market.", icon: assets.strategy },
  { title: "Naming and identity", description: "Name, logo, colours and type that suit your pieces.", icon: assets.identity },
  { title: "Packaging, tags and labels", description: "The details a customer holds and photographs.", icon: "/assets/fashion-branding/fashion-packaging.png" },
  { title: "Lookbooks and brand photography direction", description: "A consistent visual language for every collection.", icon: "/assets/fashion-branding/fashion-lookbooks.png" },
  { title: "Digital marketing", description: "Reach and convert the right shoppers.", icon: "/assets/fashion-branding/fashion-marketing.png" },
  { title: "Ecommerce and website", description: "A store that carries the brand.", icon: "/assets/fashion-branding/fashion-ecommerce.png" },
] as const;

export const audiences = [
  { label: "Fashion labels and designers", icon: "/assets/fashion-branding/fashion-labels.png" },
  { label: "Apparel startups", icon: "/assets/fashion-branding/fashion-apparel.png" },
  { label: "Boutiques and multi-brand stores", icon: "/assets/fashion-branding/fashion-boutiques.png" },
  { label: "Accessories and jewellery brands", icon: "/assets/fashion-branding/fashion-accessories.png" },
  { label: "Direct-to-consumer brands", icon: "/assets/fashion-branding/fashion-consumer.png" },
] as const;

export type Work = {
  name: string;
  slug: string;
  description: string;
  services?: string;
  image?: string;
  caseStudySlug?: string;
};

export const projects: readonly Work[] = [
  { name: "Valonk", slug: "valonk", services: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling", description: "Valonk, a fashion brand Cravent built.", image: "/assets/fashion-branding/fashion-valonk.png", caseStudySlug: "valonk-branding" },
];

export const process = [
  ["Understand", "Your customer, pieces and competitors."],
  ["Define", "The point of view and personality."],
  ["Build", "Name, identity and touchpoints."],
  ["Launch", "Tags, packaging, social and store."],
  ["Improve", "Refine as collections grow."],
] as const;

export const faqs = [
  { question: "What does fashion branding include?", answer: "Positioning, name and logo, colour and type, tags and packaging, and brand guidelines." },
  { question: "Can you help a new label before the first collection?", answer: "Yes. Branding first keeps the collection and launch consistent." },
  { question: "Do you work with boutiques and multi-brand stores?", answer: "Yes, for store identity and private labels." },
  { question: "Do you work outside Puducherry?", answer: "Yes, across India" },
  { question: "Can you also run our marketing and online store?", answer: "Yes, through our marketing and software teams." },
  { question: "How long does it take?", answer: "It depends on scope; we give a timeline in the audit." },
] as const;
