import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { ServicesHubPage } from "@/components/services/ServicesHubPage";

const title = "Branding, Digital Marketing & Web Development Services | Cravent";
const description =
  "Branding and design, digital marketing, website and app development, and business strategy from one Puducherry agency. Explore Cravent's services.";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [canonicalLink("/services")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const hashRouteMap: Record<
      string,
      | "/services/branding-design"
      | "/services/marketing-growth"
      | "/services/business-strategy"
      | "/services/technology-solutions"
    > = {
      "#branding-design": "/services/branding-design",
      "#marketing-growth": "/services/marketing-growth",
      "#business-strategy": "/services/business-strategy",
      "#technology-solutions": "/services/technology-solutions",
    };
    const target = hashRouteMap[window.location.hash];
    if (target) {
      void navigate({ to: target, replace: true });
    }
  }, [navigate]);

  return <ServicesHubPage />;
}
