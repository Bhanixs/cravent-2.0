import { createFileRoute, Link } from "@tanstack/react-router";
import { Apple, Coffee, House, Plane, TreePalm } from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/hospitality-software-hero.svg";
import iconWebsites from "@/assets/software-hospitality/icon-websites.svg";
import iconBooking from "@/assets/software-hospitality/icon-booking.svg";
import iconOrdering from "@/assets/software-hospitality/icon-ordering.svg";
import iconMobile from "@/assets/software-hospitality/icon-mobile.svg";
import iconCrm from "@/assets/software-hospitality/icon-crm.svg";
import iconIntegrations from "@/assets/software-hospitality/icon-integrations.svg";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import travellersTriibeLogo from "@/assets/logos/travellers-triibe-figma.png";
import divyamLogo from "@/assets/logos/divyam-figma.png";
import processStep1 from "@/assets/software-hospitality/step-1.jpg";
import processStep2 from "@/assets/software-hospitality/step-2.jpg";
import processStep3 from "@/assets/software-hospitality/step-3.jpg";
import processStep4 from "@/assets/software-hospitality/step-4.jpg";
import processStep5 from "@/assets/software-hospitality/step-5.jpg";

// Content follows the "SOFTWARE" page of the Cravent Hospitality Figma file
// (frame "Cravent_Hospitality_Software_Wireframe"). FAQ answers are the FAQ components'
// Description property in Figma.

const canonicalUrl = "/web-app-development-hospitality";
const pageTitle = "Hospitality Web & App Development Agency | Cravent";
const metaDescription =
  "Websites, booking and ordering systems, apps and back-office tools for restaurants, hotels and travel brands, so guests book direct. Cravent, Puducherry & India.";
const keywords =
  "hospitality web and app development agency, hotel website development, restaurant ordering app, custom booking engine, hotel mobile app, restaurant online ordering system";

const faqs: MarketingFaq[] = [
  {
    question: "How much does a restaurant or hotel website cost?",
    answer:
      "It depends on pages, booking features and integrations. The scoping call ends with a written scope and estimate.",
  },
  {
    question: "Can we take bookings without commissions?",
    answer:
      "Yes, with your own booking or ordering system. You can still keep aggregators as an extra channel.",
  },
  {
    question: "Can it connect to our billing or POS?",
    answer: "Often yes. We check your tools during scoping.",
  },
  {
    question: "Do you build ordering apps for restaurants?",
    answer: "Yes, web ordering first, with an app where it makes sense.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer: "Yes, across India.",
  },
  {
    question: "Who owns the code?",
    answer: "You do, with handover and documentation.",
  },
];

export const Route = createFileRoute("/web-app-development-hospitality")({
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
  component: HospitalityWebDevPage,
});

function HospitalityWebDevPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Hospitality web and app development"
      breadcrumbName="Hospitality Web & App Development"
      // Figma's eyebrow reads "Hospitality Branding Agency, Pondicherry & India" (copied from
      // the branding page); this follows the marketing page's corrected pattern.
      heroEyebrow="Hospitality software agency · Puducherry & India"
      heroTitleLines={["Take bookings and orders", "on your own platform"]}
      heroDescription="Cravent builds websites, booking and ordering systems, apps and back-office tools for restaurants, hotels and travel brands, so guests book direct and your team stops juggling sheets."
      heroPrimaryLabel="Book my Scoping Call"
      heroIllustration={heroIllustration}
      heroArtWidth={561}
      heroArtMotion={{ dx: 2, dy: -2.5, hoverScale: 581 / 561 }}
      heroIllustrationAlt="Team building a hospitality booking platform"
      marqueeItems={[
        "Based in Puducherry",
        "Working across India",
        "Divyam and Travellers Tribe case studies",
        "Brand, marketing and technology in one team",
      ]}
      challengeTitle="Guests want to book in a minute."
      challengeTitleAccent="Most make it hard."
      challengeAccentNewLine
      challengeIntro="Slow pages, unclear availability and manual confirmations send guests to aggregators. A simple direct path turns visits into bookings."
      challengeCards={[
        {
          title: "Booking friction",
          copy: "Too many steps or no clear availability lose the guest.",
        },
        {
          title: "Disconnected tools",
          copy: "Orders, rooms, payments and guest data live in separate places.",
        },
        {
          title: "Paying commission on every booking",
          copy: "Without your own channel, every guest costs a share of the sale.",
        },
      ]}
      challengeBanner="Fewer steps for guests. One view for your team."
      services={[
        {
          title: "Hospitality websites",
          description: "Fast, mobile-first sites that show the place and lead to booking.",
          icon: iconWebsites,
        },
        {
          title: "Booking and reservation systems",
          description: "Tables, rooms or experiences with availability and confirmations.",
          icon: iconBooking,
        },
        {
          title: "Online ordering and delivery apps",
          description: "Own-channel ordering for restaurants and food brands.",
          icon: iconOrdering,
        },
        {
          title: "Mobile apps",
          description: "Guest and staff apps for loyalty, orders and services.",
          icon: iconMobile,
          iconWidth: 121,
        },
        {
          title: "CRM and guest data",
          description: "Know guests, preferences and repeat visits.",
          icon: iconCrm,
        },
        {
          title: "Management systems and integrations",
          description: "Inventory, billing, payments and WhatsApp in one flow.",
          icon: iconIntegrations,
        },
      ]}
      // Figma repeats the marketing page's line ("Need ordering or booking built? See software
      // for hospitality"), which would link this page to itself; the second line points to
      // marketing instead.
      servicesFooter={
        <>
          Need the <strong>brand first?</strong> See our{" "}
          <Link to="/industries/hospitality-branding-agency">
            <strong>hospitality branding agency.</strong>
          </Link>
          <br />
          Need <strong>guests to find you?</strong> See{" "}
          <Link to="/marketing-agency-hospitality">
            <strong>marketing</strong> for <strong>hospitality.</strong>
          </Link>
        </>
      }
      audiences={[
        { label: "Restaurants and cafes", icon: Coffee },
        { label: "Homestays and villas", icon: House },
        { label: "Hotels and resorts", icon: TreePalm },
        { label: "Travel and tour operators", icon: Plane },
        { label: "Food brands selling direct", icon: Apple },
      ]}
      workFeatured={{
        title: "Travellers Tribe",
        tags: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
        description: "Cravent delivered technology alongside branding and marketing.",
        ctaLabel: "See the Travellers Tribe case study",
        slug: "travellers-tribe-tech",
        logo: travellersTriibeLogo,
        logoAlt: "Travellers Triibe logo",
        logoWidth: 372,
      }}
      workLayout="stacked"
      workCards={[
        {
          title: "Divyam",
          description:
            "A vegetarian restaurant brand whose identity a site or ordering system can carry.",
          // Figma's button here says "see the TRAVELLERS TRIBE case study" (copy slip).
          ctaLabel: "See the Divyam case study",
          slug: "divyam-branding",
          logo: divyamLogo,
          logoAlt: "Divyam logo",
          logoWidth: 267,
        },
      ]}
      processSteps={[
        {
          title: "UNDERSTAND",
          copy: "How guests book and how your team works today.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "Features, screens and integrations.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Short cycles with demos.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Release, training and handover.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Fixes and features based on real bookings.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Let guests book you directly"]}
      ctaDescription="Tell us how guests book today. We will show you a simpler path."
      ctaPrimaryLabel="Book my Scoping Call"
    />
  );
}
