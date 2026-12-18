import { createFileRoute } from "@tanstack/react-router";
import {
  BrickWall,
  Building2,
  CalendarPlus,
  ChartPie,
  Images,
  LampDesk,
  MessagesSquare,
  Ruler,
  Smartphone,
  Trees,
} from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/construction-hero.svg";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import arkisanLogo from "@/assets/logos/arkisan-mark.png";
import lemurianLogo from "@/assets/logos/lemurian.png";
import processStep1 from "@/assets/process-construction/step-1.jpg";
import processStep2 from "@/assets/process-construction/step-2.jpg";
import processStep3 from "@/assets/process-construction/step-3.jpg";
import processStep4 from "@/assets/process-construction/step-4.jpg";
import processStep5 from "@/assets/process-construction/step-5.jpg";

// Content follows the "MARKETING" page of the Cravent Construction Figma file.

const canonicalUrl = "/marketing-agency-construction-architecture";
const pageTitle = "Marketing Agency for Architects & Construction | Cravent";
const metaDescription =
  "Custom lead generation, SEO, branding and content for architecture firms, builders and real estate developers. Planned around your projects. Cravent, Pondicherry & worldwide.";
const keywords =
  "marketing agency for architects and builders, architecture firm marketing, construction company marketing, real estate developer marketing, interior design marketing, lead generation for builders, architectural photography and branding";

// FAQ answers 1-5 are from the Figma prototype. TODO: the last answer ("Can you also manage
// leads after the form?") is a draft; confirm it against Figma.
const faqs: MarketingFaq[] = [
  {
    question: "How can a builder or real estate firm get more qualified leads?",
    answer:
      "Combine local search, targeted ads and a landing page that filters by budget and location, then follow up quickly.",
  },
  {
    question: "How do architects and interior designers get clients online?",
    answer:
      "Through a searchable portfolio, local search and project content that shows the type of work you want more of.",
  },
  {
    question: "Do ads work for high-value projects?",
    answer:
      "They can bring enquiries; the sale still depends on follow-up and trust. We track to site visits, not just clicks.",
  },
  {
    question: "How soon will we see results?",
    answer: "Ads can bring enquiries within weeks. Search takes months.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer: "Yes, across India.",
  },
  {
    question: "Can you also manage leads after the form?",
    answer: "Yes. We set up WhatsApp and email follow-up sequences so no enquiry goes cold.",
  },
];

export const Route = createFileRoute("/marketing-agency-construction-architecture")({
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
  component: ConstructionMarketingPage,
});

function ConstructionMarketingPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Construction and architecture marketing"
      breadcrumbName="Construction & Architecture Marketing"
      heroEyebrow="Marketing for construction, real estate and design · Puducherry & India"
      heroTitleLines={["Turn enquiries into site visits", "and signed projects"]}
      heroDescription="Cravent helps builders, developers, architects and interior and exterior firms get found by buyers and clients, run ads that bring qualified enquiries, and show their work in ways that win trust."
      heroIllustration={heroIllustration}
      heroArtWidth={653}
      heroIllustrationAlt="Client reviewing a construction project online"
      marqueeItems={[
        "Brand, marketing and tech from one team",
        "Arkisan and Lemurian Designers case studies",
      ]}
      challengeTitle="Most firms in this sector grow on referrals,"
      challengeTitleAccent="and referrals have a ceiling."
      challengeIntro="Word of mouth built your business, but it is slow and unpredictable. Buyers and clients now search, compare and shortlist online before they call."
      challengeCards={[
        {
          title: "Referral dependence",
          copy: "Growth depends on who happens to recommend you this quarter.",
        },
        {
          title: "Enquiries that don't convert",
          copy: "Calls come in, but many are not serious or are never followed up.",
        },
        {
          title: "Work that isn't shown well",
          copy: "Great projects sit in phone galleries instead of working for you online.",
        },
      ]}
      challengeBanner="Be found. Show the work. Follow up fast."
      services={[
        {
          title: "Local and national SEO",
          description:
            "Rank for the searches buyers and clients make, by city and by project type.",
          icon: Building2,
        },
        {
          title: "Google and Meta ads",
          description: "Lead campaigns for projects, launches and design enquiries.",
          icon: CalendarPlus,
        },
        {
          title: "Portfolio and project content",
          description: "Photos, walkthroughs and case studies that prove quality.",
          icon: Images,
        },
        {
          title: "Social media and video",
          description: "Site progress, before and after, and client stories.",
          icon: Smartphone,
        },
        {
          title: "Lead follow-up",
          description: "WhatsApp and email sequences so no enquiry goes cold.",
          icon: MessagesSquare,
        },
        {
          title: "Tracking and reporting",
          description: "See which channel gave each enquiry and each site visit.",
          icon: ChartPie,
        },
      ]}
      audiences={[
        { label: "Builders and developers", icon: Building2 },
        { label: "Interior designers and decorators", icon: LampDesk },
        { label: "Architects and design consultancies", icon: Ruler },
        { label: "Exterior, facade and landscape firms", icon: Trees },
        { label: "Stone, tile and building-material suppliers", icon: BrickWall },
      ]}
      workFeatured={{
        title: "Arkisan",
        tags: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
        description:
          "Cravent built the brand a home construction and engineering firm now markets from.",
        // Figma's button reads "See the Travellers Tribe case study" (copied from the
        // Hospitality file); the card is Arkisan, so the label and link follow the card.
        ctaLabel: "See the Arkisan case study",
        slug: "arkisan-marketing",
        logo: arkisanLogo,
        logoAlt: "Arkisan logo",
      }}
      workLayout="stacked"
      workCards={[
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
          copy: "Your projects, buyers and current enquiries.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "The target, the channels and the monthly goal.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Tracking, pages, content and campaigns.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Go live and watch the first enquiries.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Weekly review; keep what brings site visits.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Grow past referrals"]}
      ctaDescription="Tell us what you build or design. We will show you where your next clients are searching."
    />
  );
}
