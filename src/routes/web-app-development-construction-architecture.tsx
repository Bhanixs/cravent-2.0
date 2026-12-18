import { createFileRoute, Link } from "@tanstack/react-router";
import { BrickWall, Building2, LampDesk, Ruler, Trees } from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/construction-software-hero.svg";
import iconCrm from "@/assets/software-construction/icon-crm.svg";
import iconProject from "@/assets/software-construction/icon-project.svg";
import iconStudio from "@/assets/software-construction/icon-studio.svg";
import iconErp from "@/assets/software-construction/icon-erp.svg";
import iconWebsites from "@/assets/software-construction/icon-websites.svg";
import iconIntegrations from "@/assets/software-construction/icon-integrations.svg";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import travellersTriibeLogo from "@/assets/logos/travellers-triibe-figma.png";
import arkisanLogo from "@/assets/logos/arkisan-mark.png";
import lemurianLogo from "@/assets/logos/lemurian.png";
import processStep1 from "@/assets/software-construction/step-1.jpg";
import processStep2 from "@/assets/software-construction/step-2.jpg";
import processStep3 from "@/assets/software-construction/step-3.jpg";
import processStep4 from "@/assets/software-construction/step-4.jpg";
import processStep5 from "@/assets/software-construction/step-5.jpg";

// Content follows the "SOFTWARE" page of the Cravent Construction Figma file
// (frame "Cravent_Construction_RealState_Software_Wireframe").
// FAQ answers 1-5 are from the Figma prototype. TODO: the last answer ("Who owns the code
// and data?") is a draft; confirm it against Figma.

const canonicalUrl = "/web-app-development-construction-architecture";
const pageTitle = "Construction & Real Estate Software Development | Cravent";
const metaDescription =
  "Custom CRMs, ERPs, project tools and websites for builders, developers, architects and interior firms. Cravent, Puducherry & India.";
const keywords =
  "real estate CRM development, construction ERP software, construction project management software, interior design studio software, architecture firm software, builder website development";

const faqs: MarketingFaq[] = [
  {
    question: "Should we buy a ready-made real estate CRM or build one?",
    answer:
      "Ready-made tools suit standard sales flows. A custom build makes sense when your process, inventory or approvals differ. We will say honestly which fits.",
  },
  {
    question: "Can you build a system for an interior design studio?",
    answer: "Yes. Quotes, BOQs, material schedules and approvals can be shaped to your studio.",
  },
  {
    question: "How much does a construction ERP or CRM cost?",
    answer:
      "It depends on modules and integrations. The scoping call ends with a written scope and estimate.",
  },
  {
    question: "Can it work on mobile for site teams?",
    answer: "Yes, mobile-friendly or app-based, depending on the need.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer: "Yes, across India.",
  },
  {
    question: "Who owns the code and data?",
    answer: "You do, with handover and documentation.",
  },
];

export const Route = createFileRoute("/web-app-development-construction-architecture")({
  head: () => ({
    links: [
      canonicalLink(canonicalUrl),
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&display=swap",
      },
    ],
    meta: [
      { title: pageTitle },
      { name: "description", content: metaDescription },
      { name: "keywords", content: keywords },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConstructionWebDevPage,
});

function ConstructionWebDevPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Construction and real estate software development"
      breadcrumbName="Construction & Real Estate Software"
      heroEyebrow="Software for construction, real estate and design · Puducherry & India"
      heroTitleLines={["Run sites, sales and studio work", "from one system"]}
      heroDescription="Cravent builds custom CRMs, ERPs, project tools and websites for builders, developers, architects and interior firms, so leads, quotes, materials and projects stop living in chats and spreadsheets."
      heroPrimaryLabel="Book my Scoping Call"
      heroIllustration={heroIllustration}
      heroArtWidth={542}
      // Figma: "Planning illustration • gentle drift + hover". The view-only file hides the
      // variant offsets, so this uses the same drift as the Hospitality software hero.
      heroArtMotion={{ dx: 2, dy: -2.5, hoverScale: 1.035 }}
      heroIllustrationAlt="Team planning a construction project in one system"
      marqueeItems={[
        "Brand, marketing and tech from one team",
        "Based in Puducherry",
        "Working across India",
      ]}
      challengeTitle="Projects run on WhatsApp and spreadsheets"
      challengeTitleAccent="until something gets missed"
      challengeAccentNewLine
      challengeIntro="Leads, site updates, quotes and payments scatter across chats and files. Off-the-shelf tools rarely fit how your firm works."
      challengeCards={[
        {
          title: "Leads lost between chats and sheets",
          copy: "Follow-ups are missed and nobody can see the pipeline.",
        },
        {
          title: "Quotes and materials by hand",
          copy: "BOQs, estimates and purchase orders are rebuilt each time.",
        },
        {
          title: "No single view of a project",
          copy: "Progress, cost and payments sit with different people.",
        },
      ]}
      challengeBanner="One record per project. One pipeline for leads. Built to your process."
      services={[
        {
          title: "Real estate CRM development",
          description:
            "Lead capture, site-visit scheduling, unit and inventory tracking, and payment follow-ups.",
          icon: iconCrm,
        },
        {
          title: "Project and site management",
          description: "Tasks, progress updates, snag lists and approvals in one place.",
          icon: iconProject,
        },
        {
          title: "Studio systems for architects and interior firms",
          description: "Quotes, BOQ, material schedules, vendor orders and client approvals.",
          icon: iconStudio,
        },
        {
          title: "ERP and procurement",
          description: "Stock, purchasing, billing and reports for construction businesses.",
          icon: iconErp,
        },
        {
          title: "Websites and project portals",
          description: "Project sites, unit explorers and client dashboards.",
          icon: iconWebsites,
        },
        {
          title: "Integrations and support",
          description: "WhatsApp, accounting, payments and ongoing care.",
          icon: iconIntegrations,
        },
      ]}
      servicesFooter={
        <>
          Need the <strong>brand first?</strong> See{" "}
          <Link to="/industries/construction-branding-agency">
            <strong>branding</strong> for <strong>construction.</strong>
          </Link>
          <br />
          Need <strong>enquiries?</strong> See{" "}
          <Link to="/marketing-agency-construction-architecture">
            <strong>marketing</strong> for <strong>construction.</strong>
          </Link>
        </>
      }
      audiences={[
        { label: "Builders and developers", icon: Building2 },
        { label: "Architects and design consultancies", icon: Ruler },
        { label: "Exterior, facade and landscape firms", icon: Trees },
        { label: "Interior designers and decorators", icon: LampDesk },
        { label: "Stone, tile and building-material suppliers", icon: BrickWall },
      ]}
      workFeatured={{
        title: "Travellers Tribe",
        tags: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
        description:
          "Cravent delivered branding, marketing and technology for a travel brand, showing end-to-end delivery.",
        ctaLabel: "See the Travellers Tribe case study",
        slug: "travellers-tribe-tech",
        logo: travellersTriibeLogo,
        logoAlt: "Travellers Triibe logo",
        logoWidth: 372,
      }}
      workLayout="stacked"
      workCards={[
        {
          title: "Arkisan",
          description: "Sector brand Cravent built, which the system supports.",
          ctaLabel: "See the Arkisan case study",
          slug: "arkisan-marketing",
          logo: arkisanLogo,
          logoAlt: "Arkisan logo",
        },
        {
          title: "Lemurian Designers",
          description: "A stone design company that also does some interior and exterior work.",
          ctaLabel: "See the Lemurian Designers case study",
          logo: lemurianLogo,
          logoAlt: "Lemurian Designers logo",
        },
      ]}
      processSteps={[
        {
          title: "UNDERSTAND",
          copy: "How leads, sites and quotes move today.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "Features, screens and integrations.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Short cycles with demos to your team.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Rollout, training and handover.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Adjust to how your team uses it.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Tell us how your projects run today"]}
      ctaDescription="Share your process and pain points. We will come back with a scope you can judge."
      ctaPrimaryLabel="Book my Scoping Call"
    />
  );
}
