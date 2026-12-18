import { createFileRoute, Link } from "@tanstack/react-router";
import { Gem, Scissors, Shirt, ShoppingCart, Store } from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/fashion-software-hero.svg";
import iconShopify from "@/assets/software-fashion/icon-shopify.svg";
import iconCustom from "@/assets/software-fashion/icon-custom.svg";
import iconSpeed from "@/assets/software-fashion/icon-speed.svg";
import iconMobile from "@/assets/software-fashion/icon-mobile.svg";
import iconInventory from "@/assets/software-fashion/icon-inventory.svg";
import iconIntegrations from "@/assets/software-fashion/icon-integrations.svg";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import valonkLogo from "@/assets/logos/valonk.png";
import processStep1 from "@/assets/software-fashion/step-1.jpg";
import processStep2 from "@/assets/software-fashion/step-2.jpg";
import processStep3 from "@/assets/software-fashion/step-3.jpg";
import processStep4 from "@/assets/software-fashion/step-4.jpg";
import processStep5 from "@/assets/software-fashion/step-5.jpg";

// Content follows the "SOFTWARE" page of the Cravent Fashion Figma file
// (frame "Cravent_Fashion_Software_Wireframe").
// FAQ answers 2-6 are from the Figma prototype. TODO: answer 1 ("Shopify or a custom
// store?") is a draft; confirm it against Figma.

const canonicalUrl = "/web-app-development-fashion";
const pageTitle = "Fashion Ecommerce Development Agency | Cravent";
const metaDescription =
  "Fast, mobile-first online stores, apps and inventory systems for fashion labels and boutiques. Shopify and custom builds by Cravent, Puducherry & India.";
const keywords =
  "fashion ecommerce development, shopify store development for fashion brands, custom fashion ecommerce website, boutique online store, fashion app development, inventory management for clothing brands";

const faqs: MarketingFaq[] = [
  {
    question: "Shopify or a custom store?",
    answer:
      "Shopify suits most labels. We go custom when your range, pricing or checkout needs something a template cannot do, and we say which during scoping.",
  },
  {
    question: "How much does a fashion store cost?",
    answer:
      "It depends on the platform, products and features. The scoping call ends with a written scope and estimate.",
  },
  {
    question: "Can you fix our existing store?",
    answer: "Yes. Speed, product pages and checkout are common starting points.",
  },
  {
    question: "Can you connect inventory across channels?",
    answer: "Often yes. We check your tools during scoping.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer: "Yes, across India.",
  },
  {
    question: "Who owns the store and code?",
    answer: "You do, with documentation and handover.",
  },
];

export const Route = createFileRoute("/web-app-development-fashion")({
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
  component: FashionWebDevPage,
});

function FashionWebDevPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Fashion ecommerce development"
      breadcrumbName="Fashion Ecommerce Development"
      heroEyebrow="Fashion ecommerce development · Puducherry & India"
      heroTitleLines={["A store that sells the", "way your label looks"]}
      heroDescription="Cravent builds fast, mobile-first online stores, apps and inventory systems for fashion labels and boutiques, so browsing is easy, checkout is short and your brand feels the same on every screen."
      heroPrimaryLabel="Book my Scoping Call"
      heroIllustration={heroIllustration}
      heroArtWidth={750}
      // Figma: "Shopping illustration • gentle drift + hover". The view-only file hides the
      // variant offsets, so this uses the same drift as the Hospitality software hero.
      heroArtMotion={{ dx: 2, dy: -2.5, hoverScale: 1.035 }}
      heroIllustrationAlt="Shopper browsing a fashion store on a phone"
      marqueeItems={["Brand, marketing and tech from one team", "Valonk case study"]}
      challengeTitle="Shoppers leave stores that are"
      challengeTitleAccent="slow, plain or hard to pay on."
      challengeAccentNewLine
      challengeIntro="Most fashion traffic is on mobile. Slow pages, weak product views and long checkouts lose orders you already paid to attract."
      challengeCards={[
        {
          title: "Slow, template-looking stores",
          copy: "The store does not feel like the brand.",
        },
        {
          title: "Checkout drop-off",
          copy: "Too many steps or limited payment options lose the sale.",
        },
        {
          title: "Stock and orders by hand",
          copy: "Inventory across channels causes oversells and delays.",
        },
      ]}
      challengeBanner="Mobile first. Short checkout. One view of stock."
      services={[
        {
          title: "Shopify store development",
          description: "Branded themes, collections, filters and checkout set up properly.",
          icon: iconShopify,
        },
        {
          title: "Custom ecommerce builds",
          description: "When a template cannot do what your label needs.",
          icon: iconCustom,
        },
        {
          title: "Store fixes and speed",
          description: "Faster pages, cleaner product views and shorter checkout.",
          icon: iconSpeed,
        },
        {
          title: "Mobile apps",
          description: "Shopping, loyalty and drop alerts in an app.",
          icon: iconMobile,
        },
        {
          title: "Inventory and order systems",
          description: "Stock across store, site and marketplaces.",
          icon: iconInventory,
        },
        {
          title: "Integrations",
          description: "Payments, shipping, WhatsApp and accounting.",
          icon: iconIntegrations,
        },
      ]}
      servicesFooter={
        <>
          Need the <strong>brand first?</strong> See{" "}
          <Link to="/industries/fashion-branding-agency">
            <strong>fashion branding.</strong>
          </Link>
          <br />
          Need <strong>shoppers?</strong> See{" "}
          <Link to="/marketing-agency-fashion">
            <strong>fashion marketing.</strong>
          </Link>
        </>
      }
      audiences={[
        { label: "Fashion labels and designers", icon: Scissors },
        { label: "Boutiques and multi-brand stores", icon: Store },
        { label: "Accessories and jewellery brands", icon: Gem },
        { label: "Apparel startups", icon: Shirt },
        { label: "Direct-to-consumer brands", icon: ShoppingCart },
      ]}
      workFeatured={{
        title: "Valonk",
        tags: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
        description: "Valonk, a fashion brand Cravent built.",
        ctaLabel: "See the Valonk case study",
        slug: "valonk-branding",
        logo: valonkLogo,
        logoAlt: "Valonk logo",
        invertLogo: true,
      }}
      workFeaturedLogoLeft
      workCards={[]}
      processSteps={[
        {
          title: "UNDERSTAND",
          copy: "Your range, customers and current store.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "Pages, features and integrations.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Short cycles with demos.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Release, test orders and training.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Speed and conversion fixes from real data.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Build a store worth", "coming back to"]}
      ctaDescription="Tell us about your label and your store. We will show you what to build first."
      ctaPrimaryLabel="Book my Scoping Call"
    />
  );
}
