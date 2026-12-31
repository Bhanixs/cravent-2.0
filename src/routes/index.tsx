import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeScrollStory } from "@/components/home/HomeScrollStory";
import { HomeApproachShowcase } from "@/components/home/HomeApproachShowcase";
import { HomeWork } from "@/components/home/HomeWork";
import { HomeDisciplines } from "@/components/home/HomeDisciplines";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomeAboutInsights } from "@/components/home/HomeAboutInsights";
import { HomeCta } from "@/components/home/HomeCta";

const title = "Branding & Digital Marketing Agency in Puducherry | Cravent";
const description =
  "Branding, digital marketing and website development agency in Puducherry, India. Cravent helps startups and growing businesses build brands that grow.";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [canonicalLink("/")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HomeHero />
      <HomeScrollStory />
      <HomeApproachShowcase />
      <HomeWork />
      <HomeDisciplines />
      <HomeIndustries />
      <HomeAboutInsights />
      <HomeCta />
    </>
  );
}
