import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { ServiceDisciplinePage } from "@/components/services/ServiceDisciplinePage";
import { technologySolutionsConfig } from "@/content/service-pages";

const title = "Digital & Technology Solutions | Websites, Web Apps & CRM Automation | Cravent";
const description =
  "Custom websites, e-commerce platforms, web and mobile applications, CRM integrations, WhatsApp Business automation, and internal tools engineered by Cravent.";

export const Route = createFileRoute("/services_/technology-solutions")({
  head: () => ({
    links: [canonicalLink("/services/technology-solutions")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TechnologySolutionsRoute,
});

function TechnologySolutionsRoute() {
  return <ServiceDisciplinePage config={technologySolutionsConfig} />;
}
