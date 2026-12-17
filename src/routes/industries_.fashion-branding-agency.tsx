import { createFileRoute } from "@tanstack/react-router";
import FashionBrandingPage from "@/components/fashion-branding/page";
import { faqs as pageFaqs } from "@/components/fashion-branding/branding";
import "@/styles/fashion-branding.css";

const pageTitle = "Fashion Branding Agency: Labels, Boutiques, Apparel | Cravent";
const pageDescription =
  "Cravent builds identities for fashion labels, boutiques and apparel startups. We shape the name, the look and the story so your collection reads as one brand, in store and online.";

export const Route = createFileRoute("/industries_/fashion-branding-agency")({
  component: FashionBrandingPage,
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/industries/fashion-branding-agency" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/industries/fashion-branding-agency" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Cravent",
          description: pageDescription,
          serviceType: "Fashion branding, identity, packaging and ecommerce",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: pageFaqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }),
      },
    ],
  }),
});
