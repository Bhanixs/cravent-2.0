import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { ServiceDisciplinePage } from "@/components/services/ServiceDisciplinePage";
import { brandingDesignConfig } from "@/content/service-pages";

const title = "Branding & Design Agency in Puducherry | Brand Identity Systems | Cravent";
const description =
  "Brand strategy, visual identity systems, logo design, packaging, pitch decks, and UI/UX design systems by Cravent—a Puducherry branding agency working globally.";

export const Route = createFileRoute("/services_/branding-design")({
  head: () => ({
    links: [canonicalLink("/services/branding-design")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrandingDesignRoute,
});

function BrandingDesignRoute() {
  return <ServiceDisciplinePage config={brandingDesignConfig} />;
}
