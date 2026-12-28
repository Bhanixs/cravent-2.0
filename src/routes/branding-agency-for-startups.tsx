import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { audiences, faqs, problems, projects, services } from "@/components/startup-branding/data";
import { figmaAssets } from "@/components/startup-branding/figma-assets";
import { CommentsArt, HeroArt, PitchArt, RocketArt } from "@/components/startup-branding/figma-art";
import {
  AuditButton,
  ContactButton,
  FaqList,
  ProcessSteps,
  SectionNav,
  Ticker,
  WorkButton,
} from "@/components/startup-branding/interactions";
import { RockingCard } from "@/components/service-motion/rocking-card";
import "@/styles/startup-branding-page.css";

const pageTitle = "Branding Agency for Startups: Identity to Launch | Cravent";
const pageDescription =
  "A branding agency for startups: positioning, identity, pitch material, website and launch marketing, built to your stage by senior people.";

export const Route = createFileRoute("/branding-agency-for-startups")({
  component: StartupBrandingPage,
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/branding-agency-for-startups" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/branding-agency-for-startups" },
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
          serviceType: "Startup branding, identity and launch marketing",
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
    "Based in Puducherry · Working with startups across India · Senior-led · Branding, marketing and technology in one team ·";
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="frame">
        <div className="hero-copy">
          <p className="hero-label">Branding agency for startups · Puducherry &amp; India</p>
          <h1 id="hero-title" className="hero-title">
            <span>Make your startup brand</span> <br className="desktop-break" />
            <span>impossible to ignore</span>
          </h1>
          <p className="hero-summary">
            Investors, customers and early hires judge a startup in seconds. Cravent, a branding
            agency based in Puducherry (Pondicherry), builds the positioning, identity, pitch deck,
            website and launch plan that make founders look as ready as their product is, wherever
            they are. Senior people do the work on every project.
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
    <section className="challenge" id="challenge">
      <div className="frame">
        <SectionHeading label="The challenge">
          Your product runs
          <br />
          <em>ahead of your brand</em>
        </SectionHeading>
        <p className="challenge-summary">
          Customers, investors, partners and first hires judge a startup by its name, logo and
          website before they ever use the product. Generic branding makes a good idea look
          unfinished. Spending too much too early burns runway before the market has validated you.
        </p>
        <img
          src={figmaAssets.spiralLeft}
          alt=""
          width={165}
          height={60}
          className="spiral spiral-left"
          loading="lazy"
          decoding="async"
        />
        <img
          src={figmaAssets.spiralRight}
          alt=""
          width={165}
          height={60}
          className="spiral spiral-right"
          loading="lazy"
          decoding="async"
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
        <p className="challenge-banner">
          Diagnose first, then build only the brand your stage needs, with
          <br className="desktop-break" /> branding, marketing and technology in one connected
          practice.
        </p>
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
          {services.map(({ title, description, icon }, index) => (
            <li className="sb-service-card" key={title}>
              <div className="service-card-surface">
                <div className="sb-service-card-top">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div
                  className={`sb-service-icon-box${index === 0 ? " service-icon-original" : ""}`}
                  aria-hidden="true"
                >
                  <img
                    src={icon}
                    alt=""
                    width={index === 0 ? 205 : 94}
                    height={index === 0 ? 180 : 94}
                    loading="lazy"
                    decoding="async"
                  />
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
              <img src={icon} alt="" width={48} height={48} loading="lazy" decoding="async" />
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
                <h3>{project.slug === "erthaloka" ? "Earthloka" : project.name}</h3>
                {project.services && <p className="work-tags">{project.services}</p>}
                <p className="work-description">{project.description}</p>
                <WorkButton project={project} />
              </div>
              {project.image && (
                <div className="work-image">
                  <img
                    src={project.image}
                    alt={`${project.name} visual identity`}
                    className="fill-image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StartupBrandingPage() {
  return (
    <div className="sb-page service-page" id="top">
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
            Build a brand your startup
            <br className="desktop-break" /> can grow into
          </SectionHeading>
          <p className="closing-description">
            Tell us what you are building and where you are stuck. We start with a Growth Audit and
            tell you plainly what to build first.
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
