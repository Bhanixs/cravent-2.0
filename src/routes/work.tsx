import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import type { WorkCategory } from "@/components/sections/Work";
import { WorkHubPage } from "@/components/work/WorkHubPage";

const title = "Branding & Website Portfolio | Cravent, Puducherry";
const description =
  "Branding, digital marketing and website projects by Cravent, a Puducherry agency: brand identities, growth campaigns and web platforms for businesses across India.";

const validDomains: readonly WorkCategory[] = [
  "Branding",
  "Marketing",
  "Business Development",
  "Technology",
];

type WorkSearch = {
  domain?: WorkCategory;
};

export const Route = createFileRoute("/work")({
  validateSearch: (search: Record<string, unknown>): WorkSearch => {
    const raw = search["domain"];
    if (typeof raw === "string" && validDomains.includes(raw as WorkCategory)) {
      return { domain: raw as WorkCategory };
    }
    return {};
  },
  head: () => ({
    links: [canonicalLink("/work")],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { domain } = Route.useSearch();

  useEffect(() => {
    if (!domain) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById("work-portfolio");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [domain]);

  return <WorkHubPage initialCategory={domain} />;
}
