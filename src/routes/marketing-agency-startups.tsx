import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Apple,
  BriefcaseBusiness,
  ChartColumnIncreasing,
  Cloud,
  MapPin,
  Megaphone,
  MessagesSquare,
  Package,
  Rocket,
  Share2,
  Target,
} from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/startup-hero-illustration.png";
import heroArtSvg from "@/assets/marketing-motion/startup-hero.svg?raw";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import mofraLogo from "@/assets/logos/mofra-figma.png";
import erthalokaLogo from "@/assets/logos/erthaloka-figma.png";

// Content follows the "MARKETING" page of the Cravent Startup Figma file.

const canonicalUrl = "/marketing-agency-startups";
const pageTitle = "Startup Marketing Agency | Growth & Launch | Cravent";
const metaDescription =
  "Custom launch, SEO, performance and brand marketing for startups. Planned for your stage and budget, measured on growth. Cravent, Pondicherry & worldwide.";
const keywords =
  "startup marketing agency, startup growth marketing, product launch marketing, B2B SaaS marketing agency, startup SEO, performance marketing for startups, go-to-market strategy";

// FAQ answers are the FAQ components' Description property on the Figma MARKETING page.
const faqs: MarketingFaq[] = [
  {
    question: "How much should a startup spend on digital marketing?",
    answer:
      "It depends on your price and how long buyers take to decide, so we do not quote a figure blind. In the audit we set a test budget small enough to risk, then show what a customer costs before you scale.",
  },
  {
    question: "Should we start with SEO or paid ads?",
    answer:
      "Ads give early signals and first customers; SEO builds traffic that lasts. Most startups run a small ads test while the SEO base is built.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "Paid campaigns can bring enquiries within weeks. SEO usually takes months. We give you a realistic timeline for your market, not a promise.",
  },
  {
    question: "Do you work with startups outside Puducherry?",
    answer:
      "Yes. Cravent is based in Puducherry (Pondicherry) and works with startups across India.",
  },
  {
    question: "Do we need a brand identity before marketing?",
    answer:
      "A clear name, logo and message make every ad and post work harder. If those are not settled, start with our startup branding.",
  },
];

export const Route = createFileRoute("/marketing-agency-startups")({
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
  component: StartupMarketingPage,
});

function StartupMarketingPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Startup digital marketing"
      breadcrumbName="Startup Marketing"
      heroEyebrow="Digital marketing agency for startups · Puducherry & India"
      heroTitleLines={["Spend your launch budget", "where your customers actually are"]}
      heroDescription="Cravent builds the search, ads and social engine for startups that have a product and need buyers. We start with where your customers already look, then run only the channels that earn their place."
      heroIllustration={heroIllustration}
      heroArtSvg={heroArtSvg}
      heroIllustrationAlt="Founder reviewing a startup marketing campaign"
      marqueeItems={[
        "Brand, marketing and tech from one team",
        "Startups in Puducherry and across India",
      ]}
      challengeTitle="Most startups don't have a traffic problem."
      challengeTitleAccent="They have a focus problem."
      challengeIntro="A small budget spread over SEO, ads, social and email teaches you nothing. We pick the one or two channels your buyers really use and give them enough to work."
      challengeCards={[
        {
          title: "Budget spread too thin",
          copy: "Five channels at a small budget each means no channel gets a fair test.",
        },
        {
          title: "Clicks that don't buy",
          copy: "Traffic without a clear offer and a focused page leaks money.",
        },
        {
          title: "No way to see what pays",
          copy: "Without tracking set up first, you cannot tell which channel earned a customer.",
        },
      ]}
      challengeBanner="Track first. Test two channels. Scale what pays."
      services={[
        {
          title: "Search and local SEO",
          description:
            "Rank for the searches your buyers make, starting with the local ones where competition is lightest.",
          icon: MapPin,
        },
        {
          title: "Google Ads",
          description: "Intent-led search campaigns with conversion tracking from the first day.",
          icon: Target,
        },
        {
          title: "Social ads",
          description: "Meta and LinkedIn campaigns aimed at the audience your offer fits.",
          icon: Megaphone,
        },
        {
          title: "Content and social media",
          description: "A steady rhythm of posts and short video that keeps the brand visible.",
          icon: Share2,
        },
        {
          title: "Landing pages and tracking",
          description:
            "One page per offer, with GA4 and ad conversion tracking so every lead has a source.",
          icon: ChartColumnIncreasing,
        },
        {
          title: "Emails and WhatsApp follow-up",
          description: "Messages that bring an enquiry back to a decision.",
          icon: MessagesSquare,
        },
      ]}
      servicesFooter={
        <>
          <strong>Need</strong> the <strong>identity first?</strong> See our{" "}
          <Link to="/branding-agency-for-startups">
            <strong>branding agency</strong> for <strong>startups.</strong>
          </Link>
          <br />
          <strong>Need</strong> a <strong>product</strong> or <strong>site built?</strong> See our{" "}
          <Link to="/web-app-development-startups">
            <strong>software development company</strong> for <strong>startups.</strong>
          </Link>
        </>
      }
      audiences={[
        { label: "Pre-launch founders", icon: Rocket },
        { label: "B2B and SaaS startups", icon: Cloud },
        { label: "Consumer product startups", icon: Package },
        { label: "Service and professional startups", icon: BriefcaseBusiness },
        { label: "Food and wellness startups", icon: Apple },
      ]}
      workFeatured={{
        title: "Mofra",
        tags: "Branding and marketing services",
        description:
          "Mofra, a wellness brand for organic food and wellness products. Cravent built the identity its marketing now carries.",
        ctaLabel: "See the Mofra case study",
        slug: "mofra-branding",
        logo: mofraLogo,
        logoAlt: "MOFRA logo",
        logoWidth: 470,
      }}
      workCards={[
        {
          title: "Erthaloka",
          description: "Erthaloka, a sustainability and deep-tech platform.",
          ctaLabel: "See the Erthaloka case study",
          slug: "erthaloka-branding",
          logo: erthalokaLogo,
          logoAlt: "Erthaloka logo",
        },
        {
          title: "KHOD& CO",
          description: "KHOD&CO, an organic food brand.",
          ctaLabel: "See the KHOD& CO case study",
        },
      ]}
      processSteps={[
        { title: "UNDERSTAND", copy: "Your buyer, your offer and your numbers." },
        { title: "DEFINE", copy: "The two channels to test and the monthly target." },
        { title: "BUILD", copy: "Tracking, landing page and first campaigns." },
        { title: "LAUNCH", copy: "Go live with a small test budget." },
        { title: "IMPROVE", copy: "Weekly review; shift budget to what pays." },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Find the channels", "that will pay for themselves"]}
      ctaDescription="Tell us what you sell and who buys it. We will show you where to start."
    />
  );
}
