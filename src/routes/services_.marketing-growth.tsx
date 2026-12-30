import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { ServiceDisciplinePage } from "@/components/services/ServiceDisciplinePage";
import { marketingGrowthConfig } from "@/content/service-pages";

const title = "Marketing & Growth Agency in Puducherry | Performance, SEO & Social | Cravent";
const description =
  "Digital marketing, Meta and Google performance ads, SEO/AEO, WhatsApp marketing, influencer campaigns, and lead generation systems built by Cravent.";

export const Route = createFileRoute("/services_/marketing-growth")({
  head: () => ({
    links: [canonicalLink("/services/marketing-growth")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MarketingGrowthRoute,
});

function MarketingGrowthRoute() {
  return <ServiceDisciplinePage config={marketingGrowthConfig} />;
}
