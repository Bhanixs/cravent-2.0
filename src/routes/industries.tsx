import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { IndustriesHubPage } from "@/components/industries/IndustriesHubPage";

const title = "Industries We Serve | Branding & Marketing Agency | Cravent";
const description =
  "Branding and marketing for construction and real estate, fashion, hospitality, education, sustainability and wellness businesses, from Puducherry, India.";

export const Route = createFileRoute("/industries")({
  head: () => ({
    links: [canonicalLink("/industries")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return <IndustriesHubPage />;
}

