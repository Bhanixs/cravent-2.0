import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Apple,
  CalendarPlus,
  ChartPie,
  Coffee,
  House,
  MapPin,
  MessageSquareQuote,
  MessagesSquare,
  Plane,
  Smartphone,
  TreePalm,
} from "lucide-react";
import { canonicalLink } from "@/lib/seo";
import { MarketingLandingPage, type MarketingFaq } from "@/components/site/MarketingLandingPage";
import heroIllustration from "@/assets/marketing-motion/hospitality-hero.svg";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import travellersTriibeLogo from "@/assets/logos/travellers-triibe-figma.png";
import divyamLogo from "@/assets/logos/divyam-figma.png";
import processStep1 from "@/assets/process-hospitality/step-1.jpg";
import processStep2 from "@/assets/process-hospitality/step-2.jpg";
import processStep3 from "@/assets/process-hospitality/step-3.jpg";
import processStep4 from "@/assets/process-hospitality/step-4.jpg";
import processStep5 from "@/assets/process-hospitality/step-5.jpg";

// Content follows the "MARKETING" page of the Cravent Hospitality Figma file.

const canonicalUrl = "/marketing-agency-hospitality";
const pageTitle = "Hospitality Marketing Agency for Hotels & Restaurants | Cravent";
const metaDescription =
  "Custom marketing for hotels, resorts, restaurants and cafes: SEO, performance ads, social and brand. Planned around your property. Cravent, Pondicherry & worldwide.";
const keywords =
  "hospitality marketing agency, hotel marketing agency, restaurant marketing services, resort digital marketing, hotel SEO, direct booking marketing, food and beverage social media marketing";

// FAQ answers are the FAQ components' Description property on the Figma MARKETING page.
const faqs: MarketingFaq[] = [
  {
    question: "How can a restaurant get more customers online?",
    answer:
      "Start with a complete Google Business Profile, good photos and reviews, then add local search and a small ad test.",
  },
  {
    question: "Is it better to use Zomato and booking sites or our own marketing?",
    answer:
      "Both can work. Your own channels bring guests you keep and pay no commission, so we build those alongside.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "Local profile and ads can bring calls within weeks. Search takes longer. We set honest timelines.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer:
      "Yes. Cravent is based in Puducherry (Pondicherry) and works with hospitality brands across India.",
  },
  {
    question: "Can you run social media for us?",
    answer: "Yes, as part of a package or on its own.",
  },
];

export const Route = createFileRoute("/marketing-agency-hospitality")({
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
  component: HospitalityMarketingPage,
});

function HospitalityMarketingPage() {
  return (
    <MarketingLandingPage
      canonicalUrl={canonicalUrl}
      pageTitle={pageTitle}
      metaDescription={metaDescription}
      serviceType="Hospitality marketing"
      breadcrumbName="Hospitality Marketing"
      heroEyebrow="Hospitality marketing agency · Puducherry & India"
      heroTitleLines={[
        "Fill more tables and rooms",
        "without paying a marketplace",
        "for every guest",
      ]}
      heroDescription="Cravent helps restaurants, hotels and travel brands get found on Google and Maps, run ads that bring bookings, and keep guests coming back."
      heroIllustration={heroIllustration}
      heroArtWidth={488}
      heroIllustrationAlt="Guest reviewing a hospitality brand online"
      marqueeItems={[
        "Brand, marketing and tech from one team",
        "Travellers Tribe and Divyam case studies",
      ]}
      challengeTitle="Guests search before they book."
      challengeTitleAccent="Most places are hard to find."
      challengeAccentNewLine
      challengeIntro="Marketplaces and aggregators take a cut and own the guest. Your own search, maps and social presence is the part you control."
      challengeCards={[
        {
          title: "Invisible on Google and Maps",
          copy: "A weak profile and few reviews send guests to the next result.",
        },
        {
          title: "Dependence on aggregators",
          copy: "Commission eats margin and you never learn who your guests are.",
        },
        {
          title: "Posts that don't fill seats",
          copy: "Content without an offer or a booking path does not turn into visits.",
        },
      ]}
      challengeBanner="Be found. Make booking easy. Bring guests back."
      services={[
        {
          title: "Local SEO and Google Business Profile",
          description: "Show up in the map pack and search for the places guests look for.",
          icon: MapPin,
        },
        {
          title: "Google and Meta ads",
          description: "Campaigns for bookings, tables and events.",
          icon: CalendarPlus,
        },
        {
          title: "Social media and reels",
          description: "Content that shows the place and the plate.",
          icon: Smartphone,
        },
        {
          title: "Reviews and reputation",
          description: "A steady process to collect and answer reviews.",
          icon: MessageSquareQuote,
        },
        {
          title: "Email and WhatsApp campaigns",
          description: "Offers and reminders to bring guests back.",
          icon: MessagesSquare,
        },
        {
          title: "Tracking and reporting",
          description: "See bookings and calls that came from each channel.",
          icon: ChartPie,
        },
      ]}
      servicesFooter={
        <>
          Need the <strong>brand first?</strong> See our{" "}
          <Link to="/industries/hospitality-branding-agency">
            <strong>hospitality branding agency.</strong>
          </Link>
          <br />
          Need <strong>ordering</strong> or <strong>booking built?</strong> See{" "}
          <Link to="/web-app-development-hospitality">
            <strong>software</strong> for <strong>hospitality.</strong>
          </Link>
        </>
      }
      audiences={[
        { label: "Restaurants and cafes", icon: Coffee },
        { label: "Homestays and villas", icon: House },
        { label: "Hotels and resorts", icon: TreePalm },
        { label: "Travel and experience brands", icon: Plane },
        { label: "Food and beverage brands", icon: Apple },
      ]}
      workFeatured={{
        title: "Travellers Tribe",
        tags: "Branding and marketing services",
        description: "Cravent delivered marketing alongside branding and technology.",
        ctaLabel: "See the Travellers Tribe case study",
        slug: "travellers-tribe-marketing",
        logo: travellersTriibeLogo,
        logoAlt: "Travellers Triibe logo",
        logoWidth: 372,
      }}
      workLayout="stacked"
      workCards={[
        {
          title: "Divyam",
          description:
            "A vegetarian restaurant brand Cravent branded, with a presence that marketing now builds on.",
          ctaLabel: "See the Divyam case study",
          slug: "divyam-marketing",
          logo: divyamLogo,
          logoAlt: "Divyam logo",
          logoWidth: 267,
        },
      ]}
      processSteps={[
        {
          title: "UNDERSTAND",
          copy: "Your guests, season and capacity.",
          image: processStep1,
        },
        {
          title: "DEFINE",
          copy: "The channels and the booking target.",
          image: processStep2,
        },
        {
          title: "BUILD",
          copy: "Profile, tracking, pages and campaigns.",
          image: processStep3,
        },
        {
          title: "LAUNCH",
          copy: "Go live and watch the first bookings.",
          image: processStep4,
        },
        {
          title: "IMPROVE",
          copy: "Review weekly and shift budget.",
          image: processStep5,
        },
      ]}
      rocketIllustration={rocketIllustration}
      faqs={faqs}
      ctaTitleLines={["Turn searches", "into reservations"]}
      ctaDescription="Tell us your place and your goal. We will show you where to start."
    />
  );
}
