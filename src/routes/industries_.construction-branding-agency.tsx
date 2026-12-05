import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import heroIllustration from "@/assets/construction-hero-illustration.png";
import servicesIllustration from "@/assets/startup-services-illustration-v2.png";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import faqCommentsIllustration from "@/assets/startup-faq-comments-v2.png";
import arkisanImage from "@/assets/logos/arkisan-mark.png";
import lemurianImage from "@/assets/logos/lemurian.png";
import craventImage from "@/assets/logos/cravent.png";
import processStep1 from "@/assets/process-construction/step-1.jpg";
import processStep2 from "@/assets/process-construction/step-2.jpg";
import processStep3 from "@/assets/process-construction/step-3.jpg";
import processStep4 from "@/assets/process-construction/step-4.jpg";
import processStep5 from "@/assets/process-construction/step-5.jpg";
import icon1 from "@/assets/icons/construction-1.png";
import icon2 from "@/assets/icons/construction-2.png";
import icon3 from "@/assets/icons/construction-3.png";
import icon4 from "@/assets/icons/construction-4.png";
import icon5 from "@/assets/icons/construction-5.png";
import icon6 from "@/assets/icons/construction-6.png";
import whowe_builders from "@/assets/icons/whowe/builders.svg";
import whowe_interior from "@/assets/icons/whowe/interior.svg";
import whowe_architects from "@/assets/icons/whowe/architects.svg";
import whowe_landscape from "@/assets/icons/whowe/landscape.svg";
import whowe_materials from "@/assets/icons/whowe/materials.svg";
import "@/styles/startup-branding.css";

interface ServiceItem {
  title: string;
  description: ReactNode;
  iconSrc: string;
}

const services: ServiceItem[] = [
  {
    title: "Positioning and strategy",
    description: "What you build or design, for whom and why you are different.",
    iconSrc: icon1,
  },
  {
    title: "Identity and brand book",
    description: "Name, logo and a visual system your whole team can use.",
    iconSrc: icon2,
  },
  {
    title: "Project naming and launch branding",
    description: "Names and identities for new projects, townships and collections.",
    iconSrc: icon3,
  },
  {
    title: "Sales, project and portfolio material",
    description: "Brochures, site boards, decks and portfolios that carry your standard.",
    iconSrc: icon4,
  },
  {
    title: "Digital marketing",
    description: (
      <>
        Turn the brand into enquiries and site visits. See our{" "}
        <Link to="/marketing-agency-construction-architecture" className="sb-service-inline-link">
          marketing for construction and real estate
        </Link>
        .
      </>
    ),
    iconSrc: icon5,
  },
  {
    title: "Websites and systems",
    description: (
      <>
        Sites, CRMs and project tools. See our{" "}
        <Link
          to="/web-app-development-construction-architecture"
          className="sb-service-inline-link"
        >
          software for construction and real estate
        </Link>
        .
      </>
    ),
    iconSrc: icon6,
  },
];

const processSteps = [
  {
    num: "1.",
    title: "UNDERSTAND",
    copy: "Your work, clients and competitors.",
    image: processStep1,
    imageAlt: "Reviewing construction plans and site details",
  },
  {
    num: "2.",
    title: "DEFINE",
    copy: "The positioning and the proof you can show.",
    image: processStep2,
    imageAlt: "Architectural materials and drawings laid out for positioning work",
  },
  {
    num: "3.",
    title: "BUILD",
    copy: "Identity, material and templates.",
    image: processStep3,
    imageAlt: "Brand identity applied to construction sales material",
  },
  {
    num: "4.",
    title: "LAUNCH",
    copy: "Roll out across site, print and digital.",
    image: processStep4,
    imageAlt: "Completed building project showing the brand on site",
  },
  {
    num: "5.",
    title: "IMPROVE",
    copy: "Refine as projects and enquiries grow.",
    image: processStep5,
    imageAlt: "Team reviewing project progress and enquiries",
  },
];

const pageFaqs = [
  {
    question: "What does branding for a construction or real estate company include?",
    answer:
      "Strategy and positioning, a logo and identity system, a brand book, project and sales material, and a website. Marketing follows once the foundation is set.",
  },
  {
    question: "Do you work with architects and interior designers?",
    answer:
      "Yes. Architects, interior designers and decorators need a portfolio that shows how they think. We build identities, portfolio material and websites for design practices as well as builders.",
  },
  {
    question: "Can you brand a stone, tile or material supplier?",
    answer:
      "Yes. Lemurian Designers, a stone design company, is one of our clients. Suppliers need catalogues, showroom material and a website that architects and buyers trust.",
  },
  {
    question: "Can you name and brand a new project or township?",
    answer:
      "Yes. We name projects, townships and collections, then build the identity, hoardings, brochures and launch material around the name.",
  },
  {
    question: "We are a small contractor. Is this for us?",
    answer:
      "Maybe not all of it. We start with a Growth Audit to find what holds back your enquiries, then recommend the work that fixes it. For a small contractor that often means an identity, one strong brochure and a better website.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer:
      "Yes. We are based in Puducherry and work with builders, developers, architects and suppliers across India.",
  },
];

const sectionLinks = [
  { id: "challenge", label: "The challenge", href: "#challenge" },
  { id: "services", label: "Our services", href: "#services" },
  { id: "who-we-work-with", label: "Who we work with", href: "#who-we-work-with" },
  { id: "work", label: "Our work", href: "#work" },
  { id: "process", label: "Our process", href: "#process" },
];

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

function ConstructionBrandingPage() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>("challenge");
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const jumpBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (jumpBarRef.current && !jumpBarRef.current.contains(e.target as Node)) {
        setNavMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavMenuOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sections = sectionLinks
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const activeSection =
    sectionLinks.find((s) => s.id === activeSectionId) ?? sectionLinks[0]!;
  const otherSections = sectionLinks.filter((s) => s.id !== activeSection.id);

  return (
    <div className="startup-page" id="top">
      <div className="sb-jump-bar-wrap" ref={jumpBarRef}>
        <nav className="sb-jump-bar sb-jump-bar--desktop" aria-label="On this page">
          {sectionLinks.map((sec) => (
            <a key={sec.id} className="sb-jump-pill" href={sec.href}>
              {sec.label}
            </a>
          ))}
        </nav>

        <nav className="sb-jump-bar sb-jump-bar--mobile" aria-label="On this page">
          <a
            className="sb-jump-pill"
            href={activeSection.href}
            onClick={() => setNavMenuOpen(false)}
          >
            {activeSection.label}
          </a>
          <button
            type="button"
            className={`sb-jump-toggle${navMenuOpen ? " is-open" : ""}`}
            aria-expanded={navMenuOpen}
            aria-haspopup="menu"
            aria-label="Select another section"
            onClick={() => setNavMenuOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13" aria-hidden="true">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </button>
        </nav>

        {navMenuOpen && (
          <div className="sb-jump-dropdown" role="menu" aria-label="Other sections">
            {otherSections.map((sec) => (
              <a
                key={sec.id}
                role="menuitem"
                className="sb-jump-dropdown-item"
                href={sec.href}
                onClick={() => {
                  setActiveSectionId(sec.id);
                  setNavMenuOpen(false);
                }}
              >
                {sec.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <main>
        {/* 1. HERO SECTION */}
        <section className="sb-hero" aria-labelledby="page-title">
          <div className="sb-wrap">
            <div className="sb-hero-grid sb-hero-grid--hospitality">
              <div className="sb-hero-copy--hospitality">
                <p className="sb-hero-eyebrow">
                  BRANDING FOR CONSTRUCTION, REAL ESTATE AND DESIGN · PUDUCHERRY &amp; INDIA
                </p>
                <h1 className="sb-hero-title" id="page-title">
                  EARN BUYER TRUST
                  <br />
                  BEFORE THE SITE VISIT
                </h1>
                <p className="sb-hero-desc">
                  Cravent builds brands for builders, developers, architects, interior and exterior
                  design firms and material suppliers. We make the quality of your work visible
                  before anyone meets you.
                </p>
                <div className="sb-hero-actions">
                  <Link className="sb-btn-primary" to="/contact">
                    Book a Growth Audit
                  </Link>
                  <a className="sb-btn-outline" href="#work">
                    See our work
                  </a>
                </div>
              </div>

              <div className="sb-hero-illustration sb-hero-illustration--hospitality">
                <img
                  className="sb-motion"
                  src={heroIllustration}
                  alt="A builder holding up a brand board with the Cravent mark"
                  width={928}
                  height={928}
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className="sb-marquee-box" aria-label="Agency highlights">
              <div className="sb-marquee-track">
                {[0, 1].map((dup) => (
                  <div className="sb-marquee-item" key={dup} aria-hidden={dup === 1}>
                    <span>BASED IN PUDUCHERRY</span>
                    <span>•</span>
                    <span>WORKING ACROSS INDIA</span>
                    <span>•</span>
                    <span>ARKISAN AND LEMURIAN DESIGNERS CASE STUDIES</span>
                    <span>•</span>
                    <span>BRAND, MARKETING AND TECHNOLOGY IN ONE TEAM</span>
                    <span>•</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. THE CHALLENGE SECTION */}
        <section className="sb-challenge" id="challenge">
          <div className="sb-wrap">
            <div className="sb-challenge-header" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <p className="sb-eyebrow sb-eyebrow-blue">THE CHALLENGE</p>
                <h2 className="sb-challenge-title">
                  BUYERS CAN&apos;T INSPECT YOUR STANDARDS
                  <span className="sb-challenge-title-accent">SO THEY JUDGE YOUR BRAND</span>
                </h2>
                <p className="sb-challenge-intro" style={{ maxWidth: "680px" }}>
                  A home, a design or a building is a big, slow decision. Clients look for proof
                  of quality and honesty before they ever visit.
                </p>
              </div>
            </div>

            <div className="sb-challenge-stage">
              <svg
                className="sb-squiggle-left"
                viewBox="0 0 110 70"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M8 58c16-4 24-22 14-28-9-5-14 9-2 13 15 5 30-13 22-24-7-9-17 4-6 12 13 9 32-8 28-23" />
              </svg>

              <svg
                className="sb-squiggle-right"
                viewBox="0 0 110 70"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M10 12c4 16 22 24 28 14 5-9-9-14-13-2-5 15 13 30 24 22 9-7-4-17-12-6-9 13 8 32 23 28" />
              </svg>

              <div className="sb-challenge-grid">
                <article className="sb-challenge-card sb-challenge-card--1">
                  <span className="sb-challenge-num">1.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Strong work, weak presentation</h3>
                    <p>Good projects hidden behind dated brochures and sites.</p>
                  </div>
                </article>

                <article className="sb-challenge-card sb-challenge-card--3">
                  <span className="sb-challenge-num">3.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Hard to stand out</h3>
                    <p>
                      Many firms say &quot;quality&quot; and &quot;trust&quot;; few show what
                      makes them different.
                    </p>
                  </div>
                </article>

                <article className="sb-challenge-card sb-challenge-card--2">
                  <span className="sb-challenge-num">2.</span>
                  <div className="sb-challenge-card-body">
                    <h3>One firm, many looks</h3>
                    <p>Cards, site boards, decks and social look unrelated.</p>
                  </div>
                </article>
              </div>
            </div>

            <div className="sb-challenge-banner">
              <strong>SHOW THE STANDARD.</strong>{" "}
              <span>MAKE IT CONSISTENT. KEEP IT SIMPLE.</span>
            </div>
          </div>
        </section>

        {/* 3. WHAT WE DO SECTION */}
        <section className="sb-services" id="services">
          <div className="sb-wrap">
            <div className="sb-services-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-light">OUR SERVICES</p>
                <h2 className="sb-services-title">WHAT WE DO</h2>
              </div>
              <img
                className="sb-services-illustration sb-motion"
                src={servicesIllustration}
                alt=""
                aria-hidden="true"
                width={382}
                height={382}
              />
            </div>

            <div className="sb-services-grid">
              {services.map((service) => (
                <article className="sb-service-card" key={service.title}>
                  <div className="sb-service-card-top">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <div className="sb-service-icon-box" aria-hidden="true">
                    <img src={service.iconSrc} alt="" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHO WE WORK WITH SECTION */}
        <section className="sb-whowe" id="who-we-work-with">
          <div className="sb-wrap">
            <p className="sb-eyebrow sb-eyebrow-blue">WHO WE WORK WITH</p>
            <h2 className="sb-whowe-title">WHO WE WORK WITH</h2>

            <div className="sb-whowe-rows">
              <div className="sb-whowe-row">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_builders} alt="" width={48} height={48} />
                  </span>
                  <span>Builders and developers</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_interior} alt="" width={48} height={48} />
                  </span>
                  <span>Interior designers and decorators</span>
                </div>
              </div>

              <div className="sb-whowe-row sb-whowe-row--center">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_architects} alt="" width={48} height={48} />
                  </span>
                  <span>Architects and design consultancies</span>
                </div>
              </div>

              <div className="sb-whowe-row">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_landscape} alt="" width={48} height={48} />
                  </span>
                  <span>Exterior, facade and landscape firms</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_materials} alt="" width={48} height={48} />
                  </span>
                  <span>Stone, tile and building-material suppliers</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. OUR WORK SECTION */}
        <section className="sb-work" id="work">
          <div className="sb-wrap">
            <p className="sb-eyebrow sb-eyebrow-light">OUR WORK</p>
            <h2 className="sb-work-title">OUR WORK</h2>

            <article className="sb-work-featured sb-work-featured--reversed">
              <div className="sb-work-logo-box">
                <img
                  className="sb-work-logo-erthaloka"
                  style={{ maxWidth: "260px" }}
                  src={arkisanImage}
                  alt="Arkisan logo"
                />
              </div>
              <div>
                <h3 className="sb-work-card-title">ARKISAN</h3>
                <p className="sb-work-tags">
                  STRATEGY, LOGO, IDENTITY, DIGITAL ASSETS, UI/UX, MOTION STORYTELLING
                </p>
                <p className="sb-work-desc">
                  Arkisan, an identity built around engineering precision and transparency for a
                  home construction and engineering firm.
                </p>
                <Link
                  className="sb-work-btn"
                  to="/work/$slug"
                  params={{ slug: "arkisan-branding" }}
                >
                  SEE THE ARKISAN CASE STUDY
                </Link>
              </div>
            </article>

            <article className="sb-work-featured">
              <div>
                <h3 className="sb-work-card-title">LEMURIAN DESIGNERS</h3>
                <p className="sb-work-desc">
                  A stone design company that also does some interior and exterior work.
                </p>
                {/* shortcut: no Lemurian case study page exists yet, link to /work/$slug once it does */}
                <Link className="sb-work-btn" to="/work">
                  SEE THE LEMURIAN DESIGNERS CASE STUDY
                </Link>
              </div>
              <div className="sb-work-logo-box">
                <img
                  className="sb-work-logo-erthaloka"
                  style={{ maxWidth: "180px" }}
                  src={lemurianImage}
                  alt="Lemurian Designers logo"
                />
              </div>
            </article>
          </div>
        </section>

        {/* 6. HOW WE DO IT SECTION */}
        <section className="sb-process" id="process">
          <div className="sb-wrap">
            <div className="sb-process-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-blue">OUR PROCESS</p>
                <h2 className="sb-process-title">
                  HOW <span>WE DO IT</span>
                </h2>
              </div>
              <div className="sb-rocket-wrap" aria-hidden="true">
                <img
                  className="sb-rocket-img"
                  src={rocketIllustration}
                  alt=""
                  width={152}
                  height={194}
                />
              </div>
            </div>

            <div className="sb-process-split">
              <ol className="sb-process-list" onMouseLeave={() => setHoveredStep(null)}>
                {processSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className={`sb-process-card${hoveredStep === index ? " is-active" : ""}`}
                    onMouseEnter={() => setHoveredStep(index)}
                    onFocus={() => setHoveredStep(index)}
                    onBlur={() => setHoveredStep(null)}
                    onClick={() => setHoveredStep(hoveredStep === index ? null : index)}
                    tabIndex={0}
                  >
                    <span className="sb-process-num">{step.num}</span>
                    <div className="sb-process-card-body">
                      <h3>{step.title}</h3>
                      <p>{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="sb-process-preview" aria-live="polite">
                <div className={`sb-process-default${hoveredStep !== null ? " is-hidden" : ""}`}>
                  <img src={craventImage} alt="Cravent" />
                </div>
                {processSteps.map((step, index) => (
                  <img
                    key={step.title}
                    src={step.image}
                    alt={step.imageAlt}
                    className={`sb-process-step-img${hoveredStep === index ? " is-visible" : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQS SECTION */}
        <section className="sb-faqs" id="faq">
          <div className="sb-wrap">
            <div className="sb-faqs-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-light">QUESTIONS</p>
                <h2 className="sb-faqs-title">FAQS</h2>
              </div>
              <img
                className="sb-faqs-comments-img sb-motion"
                src={faqCommentsIllustration}
                alt=""
                aria-hidden="true"
                width={402}
                height={245}
              />
            </div>

            <div className="sb-faq-list">
              {pageFaqs.map(({ question, answer }) => (
                <details className="sb-faq-item" key={question}>
                  <summary>
                    <span>{question}</span>
                    <span className="sb-faq-plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="sb-faq-answer">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. BOTTOM CTA SECTION */}
        <section className="sb-cta" id="contact">
          <div className="sb-wrap">
            <p className="sb-eyebrow sb-eyebrow-light">LET&apos;S MAKE IT HAPPEN</p>
            <h2 className="sb-cta-title">
              MAKE YOUR STANDARD
              <br />
              VISIBLE
            </h2>
            <p className="sb-cta-desc">
              Tell us what you build or design. We will show you how to earn trust faster.
            </p>
            <div className="sb-hero-actions">
              <Link className="sb-btn-primary" to="/contact">
                Book a Growth Audit
              </Link>
              <a
                className="sb-btn-outline"
                href="https://wa.me/918778345901"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us, call +91 87783 45901
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
