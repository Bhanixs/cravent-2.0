import { industries, serviceSections, services, type WorkItem } from "@/content/cravent";
import type { ServiceDisciplineConfig } from "@/components/services/ServiceDisciplinePage";

import imgBrandingHero from "@/assets/showcase/branding-hero.jpg";
import imgMarketingHero from "@/assets/showcase/marketing-hero.jpg";
import imgStrategyHero from "@/assets/showcase/strategy-hero.jpg";
import imgTechnologyHero from "@/assets/showcase/technology-hero.jpg";
import imgStartups from "@/assets/showcase/industry-startups.jpg";
import imgRealEstate from "@/assets/showcase/industry-realestate.jpg";
import imgFashion from "@/assets/showcase/industry-fashion.jpg";
import imgHospitality from "@/assets/showcase/industry-hospitality.jpg";

// Exact verified descriptions from existing Cravent routes and src/content/cravent.ts
const STARTUPS_VERIFIED_DESC =
  "Positioning, identity, pitch material, website and launch marketing, built to your stage by senior people.";

const brandingSection = serviceSections[0]!;
const marketingSection = serviceSections[1]!;
const strategySection = serviceSections[2]!;
const techSection = serviceSections[3]!;

const brandingService = services[0]!;
const marketingService = services[1]!;
const strategyService = services[2]!;
const techService = services[3]!;

export const brandingDesignConfig: ServiceDisciplineConfig = {
  idPrefix: "branding",
  breadcrumbLabel: brandingSection.discipline,
  domain: "Branding" satisfies WorkItem["domain"],
  heroHeading: brandingSection.heading,
  heroLead: brandingSection.description,
  heroPrimaryCta: brandingSection.cta,
  heroImage: imgBrandingHero,
  heroImageAlt:
    "Cravent branding and design studio print proofs, typography, and packaging showcase",
  scopeLead: brandingService.body,
  scopeItems: brandingSection.items,
  sectorLinks: [
    {
      num: "01",
      title: "Startups & Founders",
      detail: STARTUPS_VERIFIED_DESC,
      image: imgStartups,
      imageAlt: "Startup founders reviewing brand systems at a studio table",
      to: "/branding-agency-for-startups",
    },
    {
      num: "02",
      title: industries[0]!.name,
      detail: industries[0]!.body,
      image: imgRealEstate,
      imageAlt: "Contemporary concrete, timber, and glass architectural residence",
      to: "/industries/construction-branding-agency",
    },
    {
      num: "03",
      title: industries[1]!.name,
      detail: industries[1]!.body,
      image: imgFashion,
      imageAlt: "Minimalist fashion atelier showcasing tailored garments and fabrics",
      to: "/industries/fashion-branding-agency",
    },
    {
      num: "04",
      title: industries[2]!.name,
      detail: industries[2]!.body,
      image: imgHospitality,
      imageAlt: "Coastal boutique luxury resort terrace overlooking the ocean horizon",
      to: "/industries/hospitality-branding-agency",
    },
  ],
};

export const marketingGrowthConfig: ServiceDisciplineConfig = {
  idPrefix: "marketing",
  breadcrumbLabel: marketingSection.discipline,
  domain: "Marketing" satisfies WorkItem["domain"],
  heroHeading: marketingSection.heading,
  heroLead: marketingSection.description,
  heroPrimaryCta: marketingSection.cta,
  heroImage: imgMarketingHero,
  heroImageAlt: "Cravent marketing and campaign production studio with storyboards and cinema set",
  scopeLead: marketingService.body,
  scopeItems: marketingSection.items,
  sectorLinks: [
    {
      num: "01",
      title: "Startups & Founders",
      detail: STARTUPS_VERIFIED_DESC,
      image: imgStartups,
      imageAlt: "Startup founders reviewing launch strategy at a studio table",
      to: "/marketing-agency-startups",
    },
    {
      num: "02",
      title: industries[0]!.name,
      detail: industries[0]!.body,
      image: imgRealEstate,
      imageAlt: "Contemporary concrete, timber, and glass architectural residence",
      to: "/marketing-agency-construction-architecture",
    },
    {
      num: "03",
      title: industries[1]!.name,
      detail: industries[1]!.body,
      image: imgFashion,
      imageAlt: "Minimalist fashion atelier showcasing tailored garments and fabrics",
      to: "/marketing-agency-fashion",
    },
    {
      num: "04",
      title: industries[2]!.name,
      detail: industries[2]!.body,
      image: imgHospitality,
      imageAlt: "Coastal boutique luxury resort terrace overlooking the ocean horizon",
      to: "/marketing-agency-hospitality",
    },
  ],
};

export const businessStrategyConfig: ServiceDisciplineConfig = {
  idPrefix: "strategy",
  breadcrumbLabel: strategySection.discipline,
  domain: "Business Development" satisfies WorkItem["domain"],
  heroHeading: strategySection.heading,
  heroLead: strategySection.description,
  heroPrimaryCta: strategySection.cta,
  heroImage: imgStrategyHero,
  heroImageAlt: "Cravent business strategy and market planning architectural boardroom",
  scopeLead: strategyService.body,
  scopeItems: strategySection.items,
  sectorLinks: [
    {
      num: "01",
      title: "Startups & Founders",
      detail: STARTUPS_VERIFIED_DESC,
      image: imgStartups,
      imageAlt: "Startup founders reviewing strategy at a studio table",
      to: "/branding-agency-for-startups",
    },
    {
      num: "02",
      title: industries[0]!.name,
      detail: industries[0]!.body,
      image: imgRealEstate,
      imageAlt: "Contemporary concrete, timber, and glass architectural residence",
      to: "/industries/construction-branding-agency",
    },
    {
      num: "03",
      title: industries[1]!.name,
      detail: industries[1]!.body,
      image: imgFashion,
      imageAlt: "Minimalist fashion atelier showcasing tailored garments and fabrics",
      to: "/industries/fashion-branding-agency",
    },
    {
      num: "04",
      title: industries[2]!.name,
      detail: industries[2]!.body,
      image: imgHospitality,
      imageAlt: "Coastal boutique luxury resort terrace overlooking the ocean horizon",
      to: "/industries/hospitality-branding-agency",
    },
  ],
};

export const technologySolutionsConfig: ServiceDisciplineConfig = {
  idPrefix: "tech",
  breadcrumbLabel: techSection.discipline,
  domain: "Technology" satisfies WorkItem["domain"],
  heroHeading: techSection.heading,
  heroLead: techSection.description,
  heroPrimaryCta: techSection.cta,
  heroImage: imgTechnologyHero,
  heroImageAlt:
    "Cravent digital and technology studio desk with web application and mobile interfaces",
  scopeLead: techService.body,
  scopeItems: techSection.items,
  sectorLinks: [
    {
      num: "01",
      title: "Startups & Founders",
      detail: STARTUPS_VERIFIED_DESC,
      image: imgStartups,
      imageAlt: "Startup founders reviewing web platforms at a studio table",
      to: "/web-app-development-startups",
    },
    {
      num: "02",
      title: industries[0]!.name,
      detail: industries[0]!.body,
      image: imgRealEstate,
      imageAlt: "Contemporary concrete, timber, and glass architectural residence",
      to: "/web-app-development-construction-architecture",
    },
    {
      num: "03",
      title: industries[1]!.name,
      detail: industries[1]!.body,
      image: imgFashion,
      imageAlt: "Minimalist fashion atelier showcasing tailored garments and fabrics",
      to: "/web-app-development-fashion",
    },
    {
      num: "04",
      title: industries[2]!.name,
      detail: industries[2]!.body,
      image: imgHospitality,
      imageAlt: "Coastal boutique luxury resort terrace overlooking the ocean horizon",
      to: "/web-app-development-hospitality",
    },
  ],
};
