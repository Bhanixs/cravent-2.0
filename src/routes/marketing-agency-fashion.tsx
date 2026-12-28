import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ChartNoAxesCombined,
  Gem,
  MessagesSquare,
  Scissors,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
} from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/fashion-hero.svg";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import valonkLogo from "@/assets/logos/valonk.png";
import processStep1 from "@/assets/process-fashion/step-1.jpg";
import processStep2 from "@/assets/process-fashion/step-2.jpg";
import processStep3 from "@/assets/process-fashion/step-3.jpg";
import processStep4 from "@/assets/process-fashion/step-4.jpg";
import processStep5 from "@/assets/process-fashion/step-5.jpg";

// Content follows the "MARKETING" page of the Cravent Fashion Figma file.

const canonicalUrl = "/marketing-agency-fashion";
const pageTitle = "Fashion Marketing Agency for Brands & Labels | Cravent";
const metaDescription =
  "Custom brand, social, influencer, SEO and performance marketing for fashion labels, boutiques and D2C brands. Planned around your collection. Cravent, Pondicherry & worldwide.";
const keywords =
  "fashion marketing agency, fashion brand marketing, D2C fashion marketing, fashion influencer marketing, fashion SEO, clothing brand social media marketing, fashion campaign agency";

// FAQ answers 1-4 are from the Figma prototype. TODO: the last answer ("Can you also build
// or fix our online store?") is a draft; confirm it against Figma.
const faqs: MarketingFaq[] = [
  {
    question: "How do I sell more fashion online?",
    answer:
      "Clear offers, tested creatives, a store that converts and retargeting. We start by finding what already works.",
  },
  {
    question: "Is Instagram enough?",
    answer: "It builds attention, but search and email often convert better. We balance them.",
  },
  {
    question: "How much should a new label spend on ads?",
    answer:
      "It depends on your margin and price. In the audit we set a small test budget and a return target.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer: "Yes, across India.",
  },
  {
    question: "Can you also build or fix our online store?",
    answer: "Yes. Our team also builds stores; see our fashion ecommerce development.",
  },
];

export const Route = createFileRoute("/marketing-agency-fashion")({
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
  component: FashionMarketingPage,
});

function FashionMarketingPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Fashion marketing"
      breadcrumbName="Fashion Marketing"
      // Figma says "Fashion branding agency" here (copied from the branding page); this is
      // the marketing page, so it reads "marketing". Confirm with the design team.
      heroEyebrow="Fashion marketing agency · Puducherry & India"
      heroTitleLines={["Turn followers", "into buyers"]}
      heroDescription="Cravent helps fashion labels and boutiques find shoppers, run Meta and Google ads that return more than they cost, and bring customers back for the next drop."
      heroPrimaryLabel="Book a Growth Audit"
      ctaPrimaryLabel="Book my Growth Audit"
      heroIllustration={heroIllustration}
      heroArtWidth={572}
      heroIllustrationAlt="Shopper browsing a fashion brand online"
      marqueeItems={["Brand, marketing and tech from one team", "Valonk case study"]}
      challengeTitle="Likes are easy."
      challengeTitleAccent="Orders are not."
      challengeAccentNewLine
      challengeIntro="Many labels grow followers but not sales. Without a clear offer, tracking and follow-up, ad spend leaks into attention that never buys."
      challengeCards={[
        {
          title: "Followers who don't buy",
          copy: "Reach without a path to purchase.",
        },
        {
          title: "Ads that cost more than they earn",
          copy: "No tracking on what each rupee returns.",
        },
        {
          title: "One-time buyers",
          copy: "No plan to bring customers back for the next collection.",
        },
      ]}
      challengeBanner="Track returns. Test creatives. Retain buyers."
      services={[
        {
          title: "Instagram and Meta Ads",
          description: "Creative tests and catalogue ads for the right shoppers.",
          icon: ShoppingBag,
        },
        {
          // Figma reads "Google Shoppers and search"; Google's product is "Shopping".
          title: "Google Shopping and search",
          description: "Capture shoppers already looking for what you sell.",
          icon: ShoppingCart,
        },
        {
          title: "Fashion SEO",
          description: "Category and collection pages that rank.",
          icon: Shirt,
        },
        {
          title: "Content, reels and influencer work",
          description: "Content that shows the pieces in use.",
          icon: Smartphone,
        },
        {
          title: "Email and WhatsApp retention",
          description: "Drop alerts, restocks and reorders.",
          icon: MessagesSquare,
        },
        {
          title: "Tracking and reporting",
          description: "Return on ad spend by channel and collection.",
          icon: ChartNoAxesCombined,
        },
      ]}
      servicesFooter={
        <>
          Need the <strong>brand first?</strong> See{" "}
          <Link to="/industries/fashion-branding-agency">
            <strong>fashion branding.</strong>
          </Link>
          <br />
          Need <strong>a store built?</strong> See{" "}
          <Link to="/web-app-development-fashion">
            <strong>fashion ecommerce development.</strong>
          </Link>
        </>
      }
      audiences={[
        { label: "Fashion labels and designers", icon: Scissors },
        { label: "Apparel startups", icon: Shirt },
        { label: "Boutiques and multi-brand stores", icon: Store },
        { label: "Accessories and jewellery brands", icon: Gem },
        { label: "Direct-to-consumer brands", icon: ShoppingCart },
      ]}
      workFeatured={{
        title: "Valonk",
        tags: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
        description: "Valonk, a fashion brand Cravent built.",
        ctaLabel: "See the Valonk case study",
        slug: "valonk-marketing",
        logo: valonkLogo,
        logoAlt: "Valonk logo",
        invertLogo: true,
      }}
      workFeaturedLogoLeft
      workCards={[]}
      processSteps={[
        {
          title: "UNDERSTAND",
          copy: "Customers, margins and current sales.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "Channels and return targets.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Tracking, catalogue, creatives and campaigns.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Test small and watch returns.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Scale what earns, cut what does not.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Make every rupee of ad", "spend earn its place"]}
      ctaDescription="Tell us about your label and your sales today. We will show you where to start."
    />
  );
}
