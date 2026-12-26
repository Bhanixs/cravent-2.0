import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  audiences,
  faqs,
  problems,
  projects,
  services,
} from "@/components/construction-branding/data";
import { figmaAssets } from "@/components/construction-branding/figma-assets";
import {
  CommentsArt,
  HeroArt,
  PitchArt,
  RocketArt,
} from "@/components/construction-branding/figma-art";
import {
  AuditButton,
  ContactButton,
  FaqList,
  ProcessSteps,
  SectionNav,
  Ticker,
  WorkButton,
} from "@/components/construction-branding/interactions";
import { RockingCard } from "@/components/service-motion/rocking-card";
import "@/styles/construction-branding.css";

const pageTitle = "Branding for Construction, Real Estate & Architecture | Cravent";
const pageDescription =
  "Cravent builds brands for builders, developers, architects, interior and exterior design firms and material suppliers. We make the quality of your work visible before anyone meets you.";

export const Route = createFileRoute("/industries_/construction-branding-agency")({
  component: ConstructionBrandingPage,
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/industries/construction-branding-agency" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/industries/construction-branding-agency" },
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
          serviceType: "Construction, real estate and architecture branding",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }),
      },
    ],
  }),
});

function SectionHeading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
    </div>
  );
}

function Hero() {
  const ticker =
    "Based in Puducherry · Working across India · Arkisan and Lemurian Designers case studies. Brand, marketing and technology in one team · ";
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="frame">
        <div className="hero-copy">
          <p className="hero-label">
            Branding for construction, real estate and design · Puducherry &amp; India
          </p>
          <h1 id="hero-title" className="hero-title">
            <span>Earn buyer trust</span> <br className="desktop-break" />
            <span>before the site visit</span>
          </h1>
          <p className="hero-summary">
            Cravent builds brands for builders, developers, architects, interior and exterior design
            firms and material suppliers. We make the quality of your work visible before anyone
            meets you.
          </p>
          <div className="actions">
            <AuditButton />
            <a className="action action-outline" href="#work">
              See our work
            </a>
          </div>
        </div>
        <HeroArt />
        <Ticker text={ticker} />
      </div>
    </section>
  );
}

function Challenge() {
  return (
    <section className="challenge branding-challenge" id="challenge">
      <div className="frame">
        <SectionHeading label="The challenge">
          Buyers can&apos;t inspect your standards
          <br />
          <em>so they judge your brand</em>
        </SectionHeading>
        <p className="challenge-summary">
          A home, a design or a building is a big, slow decision. Clients look for proof of quality
          and honesty before they ever visit.
        </p>
        <div className="challenge-stage">
          <img
            decoding="async"
            loading="lazy"
            src={figmaAssets.spiralLeft}
            alt=""
            width={165}
            height={60}
            className="spiral spiral-left"
          />
          <img
            decoding="async"
            loading="lazy"
            src={figmaAssets.spiralRight}
            alt=""
            width={165}
            height={60}
            className="spiral spiral-right"
          />
          <ol className="problems">
            {problems.map(([title, description], index) => (
              <RockingCard key={title}>
                <span className="problem-number" aria-hidden="true">
                  {index + 1}.
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </RockingCard>
            ))}
          </ol>
        </div>
        <p className="challenge-banner">Show the standard. Make it consistent. Keep it simple.</p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services dark-section" id="services">
      <div className="frame">
        <SectionHeading label="Our services">What we do</SectionHeading>
        <PitchArt />
        <ul className="service-grid sb-services-grid">
          {services.map(({ title, description, icon }) => (
            <li className="sb-service-card" key={title}>
              <div className="service-card-surface">
                <div className="sb-service-card-top">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="sb-service-icon-box" aria-hidden="true">
                  <img decoding="async" loading="lazy" src={icon} alt="" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="frame">
        <SectionHeading label="Who we work with">Who we work with</SectionHeading>
        <ul className="audience-grid">
          {audiences.map(({ label, icon }) => (
            <li className="audience" key={label}>
              <img decoding="async" loading="lazy" src={icon} alt="" width={48} height={48} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="work dark-section" id="work">
      <div className="frame">
        <SectionHeading label="Our work">Our work</SectionHeading>
        <div className="work-grid">
          {projects.map((project) => (
            <article className={`work-card work-${project.slug}`} key={project.slug}>
              <div className="work-copy">
                <h3>{project.name}</h3>
                {project.services && <p className="work-tags">{project.services}</p>}
                <p className="work-description">{project.description}</p>
                <WorkButton project={project} />
              </div>
              <div className="work-image">
                <img
                  decoding="async"
                  loading="lazy"
                  src={project.image}
                  className="fill-image"
                  alt=""
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConstructionBrandingPage() {
  return (
    <div className="cb-page service-page" id="top">
      <SectionNav />
      <Hero />
      <Challenge />
      <Services />
      <Industries />
      <Work />
      <section className="process branding-process" id="process">
        <div className="frame">
          <div className="process-heading">
            <SectionHeading label="Our process">
              How <em>we do it</em>
            </SectionHeading>
            <RocketArt />
          </div>
          <ProcessSteps />
        </div>
      </section>
      <section className="faq dark-section" id="faq">
        <div className="frame">
          <SectionHeading label="Questions">FAQs</SectionHeading>
          <CommentsArt />
          <FaqList />
        </div>
      </section>
      <section className="closing dark-section" id="contact">
        <div className="frame">
          <SectionHeading label="Let’s make it happen">
            Make your standard
            <br className="desktop-break" /> visible
          </SectionHeading>
          <p className="closing-description">
            Tell us what you build or design. We will show you how to earn trust faster.
          </p>
          <div className="actions">
            <AuditButton />
            <ContactButton />
          </div>
        </div>
      </section>
    </div>
  );
}
