import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { ServiceDisciplinePage } from "@/components/services/ServiceDisciplinePage";
import { businessStrategyConfig } from "@/content/service-pages";

const title = "Strategy & Business Growth Agency | GTM, Pitch Decks & Sales Systems | Cravent";
const description =
  "Business development strategy, market research, go-to-market planning, investor pitch decks, revenue models, and CRM sales systems built by Cravent.";

export const Route = createFileRoute("/services_/business-strategy")({
  head: () => ({
    links: [canonicalLink("/services/business-strategy")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessStrategyRoute,
});

function BusinessStrategyRoute() {
  return <ServiceDisciplinePage config={businessStrategyConfig} />;
}
