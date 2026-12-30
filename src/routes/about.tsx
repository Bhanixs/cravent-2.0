import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { AboutImmersivePage } from "@/components/about/AboutImmersivePage";

const title = "About Cravent | Branding & Growth Agency in Puducherry";
const description =
  "Meet Cravent, a Puducherry branding, digital marketing and technology agency. We connect brand, marketing, business development and web into one growth system.";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [canonicalLink("/about")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <AboutImmersivePage />;
}
