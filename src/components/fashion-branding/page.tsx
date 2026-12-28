import { Link } from "@tanstack/react-router";
import { ResponsiveImage } from "./responsive-image";
import type { ReactNode } from "react";
import { assets } from "./figma-assets";
import { audiences, problems, projects, services } from "./branding";
import { CommentsArt, HeroArt, PitchArt, RocketArt } from "./figma-art";
import { RockingCard } from "@/components/service-motion/rocking-card";
import {
  AuditButton,
  ContactButton,
  FaqList,
  ProcessSteps,
  SectionNav,
  Ticker,
  WorkButton,
} from "./branding-interactions";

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
    "Based in Puducherry. Working across India. Valonk case study. Brand, marketing and technology in one team.";
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="frame">
        <div className="hero-copy">
          <p className="hero-label">Fashion branding agency · Puducherry & India</p>
          <h1 id="hero-title" className="hero-title">
            <span>Turn a collection</span> <br className="desktop-break" />
            <span>into a label people remember</span>
          </h1>
          <p className="hero-summary">
            Cravent builds identities for fashion labels, boutiques and apparel startups. We shape
            the name, the look and the story so your collection reads as one brand, in store and
            online.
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
          Good clothes don’t sell themselves.
          <br />
          <em>A clear label does.</em>
        </SectionHeading>
        <p className="challenge-summary">
          Shoppers scroll past dozens of labels a day. A distinct name, look and story is what makes
          them stop, remember and come back.
        </p>
        <div className="challenge-stage">
          <img
            loading="lazy"
            decoding="async"
            src={assets.spiralLeft}
            alt=""
            width={165}
            height={60}
            className="spiral spiral-left"
          />
          <img
            loading="lazy"
            decoding="async"
            src={assets.spiralRight}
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
        <p className="challenge-banner">One point of view. Carried from tag to timeline.</p>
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
                  <p>
                    {description}
                    {index === 4 && (
                      <>
                        {" "}
                        See our <Link to="/marketing-agency-fashion">fashion marketing</Link>.
                      </>
                    )}
                    {index === 5 && (
                      <>
                        {" "}
                        See our{" "}
                        <Link to="/web-app-development-fashion">fashion ecommerce development</Link>
                        .
                      </>
                    )}
                  </p>
                </div>
                <div
                  className={`sb-service-icon-box${index === 0 ? " service-icon-original" : ""}`}
                  aria-hidden="true"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={icon}
                    alt=""
                    width={index === 0 ? 205 : 94}
                    height={index === 0 ? 180 : 94}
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
    <section className="industries" id="who-we-work-with">
      <div className="frame">
        <SectionHeading label="Who we work with">Who we work with</SectionHeading>
        <ul className="audience-grid">
          {audiences.map(({ label, icon }) => (
            <li className="audience" key={label}>
              <img loading="lazy" decoding="async" src={icon} alt="" width={48} height={48} />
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
              {project.image && (
                <div className="work-image">
                  <ResponsiveImage
                    src={project.image}
                    widths={[384, 429]}
                    sizes="(min-width: 1200px) 28vw, (min-width: 700px) 34vw, 90vw"
                    alt={`${project.name} visual identity`}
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

export default function BrandingPage() {
  return (
    <div className="fb-page service-page" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SectionNav />
      <div id="main" tabIndex={-1}>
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
              Give your label
              <br className="desktop-break" /> a point of view
            </SectionHeading>
            <p className="closing-description">
              Tell us about your collection. We will show you how to make it a brand.
            </p>
            <div className="actions">
              <AuditButton />
              <ContactButton />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
