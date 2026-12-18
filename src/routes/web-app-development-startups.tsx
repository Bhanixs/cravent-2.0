import { createFileRoute } from "@tanstack/react-router";
import { BriefcaseBusiness, Lightbulb, Palette, RefreshCw, ShoppingBag } from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/startup-software-hero.svg";
import heroArtSvg from "@/assets/marketing-motion/startup-software-hero.svg?raw";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import iconWeb from "@/assets/software-startups/icon-web.svg";
import iconMobile from "@/assets/software-startups/icon-mobile.svg";
import iconMvp from "@/assets/software-startups/icon-mvp.svg";
import iconCrm from "@/assets/software-startups/icon-crm.svg";
import iconErp from "@/assets/software-startups/icon-erp.svg";
import iconIntegrations from "@/assets/software-startups/icon-integrations.svg";
import erthalokaLogo from "@/assets/software-startups/logo-erthaloka.png";
import mofraLogo from "@/assets/software-startups/logo-mofra.png";
import processStep1 from "@/assets/software-startups/step-1.jpg";
import processStep2 from "@/assets/software-startups/step-2.jpg";
import processStep3 from "@/assets/software-startups/step-3.jpg";
import processStep4 from "@/assets/software-startups/step-4.jpg";
import processStep5 from "@/assets/software-startups/step-5.jpg";

// Content follows the "SOFTWARE" page of the Cravent Startup Figma file
// (frame "Cravent_Startups_Software_Wireframe"). FAQ answers are the FAQ components'
// Description property in Figma.

const canonicalUrl = "/web-app-development-startups";
const pageTitle = "Software Development Company for Startups | Web & App | Cravent";
const metaDescription =
  "Websites, mobile apps, MVPs, CRMs and internal systems for startups. We scope the smallest version that proves your idea, ship it and grow it. Cravent, Puducherry & India.";
const keywords =
  "software development company for startups, startup web and app development, MVP development, startup mobile app development, CRM development, ERP for startups";

const faqs: MarketingFaq[] = [
  {
    question: "What does it cost to build an MVP?",
    answer:
      "It depends on features, platforms and integrations, so we do not quote blind. The scoping call ends with a written scope and estimate.",
  },
  {
    question: "How long does a first version take?",
    answer: "A focused MVP is delivered in phases, and we agree dates once the scope is written.",
  },
  {
    question: "Do we own the code?",
    answer: "Yes, on final payment, with documentation and access handed over.",
  },
  {
    question: "Web app or mobile app first?",
    answer:
      "If your users arrive from search or links, start on the web. If the product depends on the phone's camera, location or notifications, start with an app.",
  },
  {
    question: "When does a startup need a CRM or ERP?",
    answer:
      "A CRM when leads are lost across chats and sheets; an ERP when orders, stock and billing no longer fit in a spreadsheet.",
  },
  {
    question: "Do you work with startups outside Puducherry?",
    answer:
      "Yes. Cravent is based in Puducherry (Pondicherry) and builds for startups across India.",
  },
];

export const Route = createFileRoute("/web-app-development-startups")({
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
  component: StartupWebDevPage,
});

function StartupWebDevPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Startup software development"
      breadcrumbName="Startup Web & App Development"
      heroEyebrow="Software development company for startups · Puducherry & India"
      heroTitleLines={["Build the first version your", "customers can actually use"]}
      heroDescription="Cravent designs and builds websites, mobile apps, CRMs and internal systems for startups. We scope the smallest version that proves your idea, ship it, and grow it as real customers use it."
      heroPrimaryLabel="Book my Scoping Call"
      heroIllustration={heroIllustration}
      heroArtSvg={heroArtSvg}
      heroArtPrefix="mks"
      heroArtWidth={419}
      // Figma "Analytics illustration • gentle drift + hover": parts drift on their own (CSS,
      // mks- ids); hover scales the frame 419 → 434px.
      heroArtMotion={{ dx: 0, dy: 0, hoverScale: 433.8 / 419.2 }}
      heroIllustrationAlt="Founder reviewing product analytics on a dashboard"
      marqueeItems={[
        "Brand, marketing and tech from one team",
        "Startups in Puducherry and across India",
      ]}
      challengeTitle="Most startups don't fail on code."
      challengeTitleAccent="They fail on scope."
      challengeAccentNewLine
      challengeIntro="A product that tries to do everything in version one ships late and confuses users. We help you choose what goes in first and what waits."
      challengeCards={[
        {
          title: "Too much in version one",
          copy: "Long feature lists delay launch and hide whether the idea works.",
        },
        {
          title: "Rebuilds after launch",
          copy: "A build with no plan for growth gets thrown away when customers arrive.",
        },
        {
          title: "Unclear ownership",
          copy: "If you cannot get your code, hosting and documents, you are tied to whoever built them.",
        },
      ]}
      challengeBanner="Scope small. Ship early. Document everything."
      services={[
        {
          title: "Website development",
          description: "Fast, search-friendly sites your team can update without a developer.",
          icon: iconWeb,
        },
        {
          title: "Mobile app development",
          description: "Android and iOS apps designed around one core action.",
          icon: iconMobile,
        },
        {
          title: "MVP and product build",
          description: "The smallest working version of your idea, ready for real users.",
          icon: iconMvp,
        },
        {
          title: "CRM development",
          description: "Lead and customer tracking shaped around how your team sells.",
          icon: iconCrm,
        },
        {
          title: "ERP and internal tools",
          description:
            "Orders, stock, billing and reports in one system instead of five spreadsheets.",
          icon: iconErp,
        },
        {
          title: "Integrations, hosting and support",
          description: "Payments, WhatsApp, accounting tools and ongoing care after launch.",
          icon: iconIntegrations,
        },
      ]}
      audiences={[
        { label: "Founders with an idea", icon: Lightbulb },
        { label: "Founders with designs and no developer", icon: Palette },
        { label: "Startups outgrowing a template or no-code tool", icon: RefreshCw },
        { label: "Consumer brands selling online", icon: ShoppingBag },
        { label: "Service startups that need systems", icon: BriefcaseBusiness },
      ]}
      workFeatured={{
        // Figma spells the title "EARTHLOKA" but its button and the brand say Erthaloka.
        title: "Erthaloka",
        tags: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
        description:
          "Cravent designed the interface and motion story for a sustainability and deep-tech platform, alongside its identity.",
        ctaLabel: "See the Erthaloka case study",
        slug: "erthaloka-branding",
        logo: erthalokaLogo,
        logoAlt: "Erthaloka logo",
        logoWidth: 470,
      }}
      workCards={[
        {
          title: "Mofra",
          description: "Mofra, a wellness brand for organic food and wellness products.",
          ctaLabel: "See the Mofra case study",
          slug: "mofra-branding",
          logo: mofraLogo,
          logoAlt: "MOFRA logo",
        },
        {
          title: "KHOD& CO",
          description: "KHOD&CO, an organic food brand.",
          ctaLabel: "See the KHOD& CO case study",
        },
      ]}
      processSteps={[
        {
          title: "UNDERSTAND",
          copy: "Your users, the problem and the must-have features.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "Scope, screens and timeline for the first release.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Short cycles with a demo at the end of each.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Release, monitoring and a handover note.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Fixes and new features driven by real use.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Tell us the idea.", "We will tell you what to build first."]}
      ctaDescription="Share what you want to build and who it is for. We will come back with a scope you can judge."
      ctaPrimaryLabel="Book my Scoping Call"
    />
  );
}
