import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import heroIllustration from "@/assets/startup-hero-illustration.png";
import servicesIllustration from "@/assets/startup-services-illustration-v2.png";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import faqCommentsIllustration from "@/assets/startup-faq-comments-v2.png";
import erthalokaImage from "@/assets/logos/erthaloka2.png";
import mofraImage from "@/assets/logos/mofra.png";
import craventImage from "@/assets/logos/cravent.png";
import processStep1 from "@/assets/process/step-1.jpg";
import processStep2 from "@/assets/process/step-2.jpg";
import processStep3 from "@/assets/process/step-3.jpg";
import processStep4 from "@/assets/process/step-4.jpg";
import processStep5 from "@/assets/process/step-5.jpg";
import "@/styles/startup-branding.css";

interface ServiceItem {
  title: string;
  description: ReactNode;
  icon: ReactNode;
}

const services: ServiceItem[] = [
  {
    title: "Brand strategy and positioning",
    description:
      "The one clear idea, audience and message that make your startup easy to remember and easy to explain.",
    icon: (
      <svg viewBox="0 0 64 64" fill="currentColor" width="52" height="52" aria-hidden="true">
        <path d="M27 12a5 5 0 0 1 5 5v3h6a3 3 0 0 1 3 3v8h-4.5a4.5 4.5 0 1 0 0 9H41v8a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V23a3 3 0 0 1 3-3h7v-3a5 5 0 0 1 5-5zm16 14h5a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H39v-5a4.5 4.5 0 1 1 0-9v-10h4z" />
      </svg>
    ),
  },
  {
    title: "Logo and brand identity",
    description:
      "A logo system with colour, typography and guidelines your team can use without calling us.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="52" height="52" aria-hidden="true">
        <path d="M12 18h40M12 46h40M18 12v40M46 12v40" />
        <path d="M25 26h10M30 26v12" />
        <path d="M35 42l14-14 3 3-14 14-5 2 2-5z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Pitch deck and investor material",
    description:
      "A deck that explains the business, the market and the ask the way investors read them.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="52" height="52" aria-hidden="true">
        <rect x="12" y="16" width="40" height="28" rx="3" />
        <path d="M24 52l8-8 8 8M32 44v8M20 35l7-7 6 5 11-11" />
        <path d="M38 22h6v6" />
      </svg>
    ),
  },
  {
    title: "Website and product UI/UX design",
    description:
      "Sites and product screens designed to turn visitors into sign-ups, demos and enquiries.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="52" height="52" aria-hidden="true">
        <rect x="12" y="16" width="38" height="30" rx="4" />
        <path d="M12 24h38" />
        <circle cx="18" cy="20" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="24" cy="20" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="30" cy="20" r="1.5" fill="currentColor" stroke="none" />
        <path d="M32 34l14 14 4-4-14-14-6-2 2 6z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Launch marketing",
    description: (
      <>
        Campaigns that win your first customers. See our{" "}
        <Link to="/marketing-agency-startups" className="sb-service-inline-link">
          digital marketing agency for startups
        </Link>
        .
      </>
    ),
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" width="52" height="52" aria-hidden="true">
        <path d="M14 36l18-10v18L14 36z" />
        <path d="M14 36h-4v6h4M20 39l3 9h4l-2-8" />
        <circle cx="42" cy="22" r="5" fill="currentColor" stroke="none" />
        <circle cx="46" cy="38" r="5" fill="currentColor" stroke="none" />
        <path d="M34 29l4-4M34 36l7 2" />
      </svg>
    ),
  },
  {
    title: "Product and systems build",
    description: (
      <>
        Websites, apps, CRM and ERP built on your brand. See our{" "}
        <Link to="/web-app-development-startups" className="sb-service-inline-link">
          software development company for startups
        </Link>
        .
      </>
    ),
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" width="52" height="52" aria-hidden="true">
        <rect x="12" y="16" width="40" height="32" rx="4" />
        <path d="M12 24h40" />
        <circle cx="18" cy="20" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="24" cy="20" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="30" cy="20" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="27" cy="37" r="4" />
        <circle cx="38" cy="34" r="5" />
      </svg>
    ),
  },
];

const processSteps = [
  {
    num: "1.",
    title: "UNDERSTAND",
    copy: "We study your product, customers, market and competitors before drawing anything.",
    image: processStep1,
    imageAlt: "Team analyzing market research, customer data, and competitor insights",
  },
  {
    num: "2.",
    title: "DEFINE",
    copy: "We set your position and the smallest believable brand for your stage.",
    image: processStep2,
    imageAlt: "Strategists mapping brand foundation and positioning elements on a board",
  },
  {
    num: "3.",
    title: "BUILD",
    copy: "Identity, website, pitch material and launch assets, built as one system.",
    image: processStep3,
    imageAlt: "Brand identity guidelines, colour palettes, and collateral laid out together",
  },
  {
    num: "4.",
    title: "LAUNCH",
    copy: "We take it to customers, investors and partners.",
    image: processStep4,
    imageAlt: "Founder presenting a startup pitch deck to investors and partners",
  },
  {
    num: "5.",
    title: "IMPROVE",
    copy: "We review results and refine what works.",
    image: processStep5,
    imageAlt: "Product and marketing team reviewing launch metrics and refining UI",
  },
];

const pageFaqs = [
  {
    question: "What does a branding agency for startups do?",
    answer:
      "It defines how a new company positions itself and builds the identity, website and launch material that make it credible. The better agencies also connect that work to marketing and sales.",
  },
  {
    question: "When should a startup invest in branding?",
    answer:
      "Before the first investor meeting or public launch, because people form their first impression then. Start with the foundation and add the rest as you grow.",
  },
  {
    question: "Can we start with the identity alone?",
    answer:
      "Yes. Many startups begin with positioning, identity and a website, then add marketing and systems later. A Growth Audit shows the right order.",
  },
  {
    question: "How is Cravent different from a freelancer or a design studio?",
    answer:
      "One team covers brand, marketing, strategy and technology, so you brief once and tell your story once.",
  },
  {
    question: "How much does startup branding cost in India?",
    answer:
      "Scope and cost depend on your stage. A pre-launch seed startup needs positioning, identity and a launch site rather than an enterprise rebrand. We start with a Growth Audit and scope only what your current stage needs.",
  },
  {
    question: "Do you work with startups outside Puducherry?",
    answer:
      "Yes. We are based in Puducherry (Pondicherry) and work with startups across Bengaluru, Chennai, Mumbai, Delhi NCR and remote teams worldwide.",
  },
];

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

const sectionLinks = [
  { id: "challenge", label: "The challenge", href: "#challenge" },
  { id: "services", label: "Our services", href: "#services" },
  { id: "who-we-work-with", label: "Who we work with", href: "#who-we-work-with" },
  { id: "work", label: "Our work", href: "#work" },
  { id: "process", label: "Our process", href: "#process" },
];

function StartupBrandingPage() {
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
    sectionLinks.find((s) => s.id === activeSectionId) ?? sectionLinks[0];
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
            <div className="sb-hero-grid">
              <div>
                <p className="sb-hero-eyebrow">
                  BRANDING AGENCY FOR STARTUPS · PUDUCHERRY &amp; INDIA
                </p>
                <h1 className="sb-hero-title" id="page-title">
                  MAKE YOUR STARTUP BRAND
                  <br />
                  IMPOSSIBLE TO IGNORE
                </h1>
                <p className="sb-hero-desc">
                  Investors, customers and early hires judge a startup in seconds. Cravent, a
                  branding agency based in Puducherry (Pondicherry), builds the positioning,
                  identity, pitch deck, website and launch plan that make founders look as ready as
                  their product is, wherever they are. Senior people do the work on every project.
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

              <div className="sb-hero-illustration">
                <img
                  src={heroIllustration}
                  alt="Founder organizing brand identity and digital product interface"
                  width={528}
                  height={528}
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
                    <span>WORKING WITH STARTUPS ACROSS INDIA</span>
                    <span>•</span>
                    <span>SENIOR-LED</span>
                    <span>•</span>
                    <span>BRANDING, MARKETING AND TECHNOLOGY IN ONE TEAM</span>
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
            <div className="sb-challenge-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-blue">THE CHALLENGE</p>
                <h2 className="sb-challenge-title">
                  YOUR PRODUCT RUNS
                  <span className="sb-challenge-title-accent">AHEAD OF YOUR BRAND</span>
                </h2>
              </div>
              <p className="sb-challenge-intro">
                Customers, investors, partners and first hires judge a startup by its name, logo and
                website before they ever use the product. Generic branding makes a good idea look
                unfinished. Spending too much too early burns runway before the market has validated
                you.
              </p>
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
                    <h3>Generic looks unfinished</h3>
                    <p>Template logos and stock layouts make investors doubt a strong product.</p>
                  </div>
                </article>

                <article className="sb-challenge-card sb-challenge-card--3">
                  <span className="sb-challenge-num">3.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Everything says something different</h3>
                    <p>
                      Deck, site and ads made by separate vendors confuse the people you need to
                      convince.
                    </p>
                  </div>
                </article>

                <article className="sb-challenge-card sb-challenge-card--2">
                  <span className="sb-challenge-num">2.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Wrong-sized spend</h3>
                    <p>
                      An enterprise rebrand too early wastes runway. No brand at all stalls your
                      first sales.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            <div className="sb-challenge-banner">
              <strong>DIAGNOSE</strong> <span>FIRST, THEN</span>{" "}
              <strong>BUILD ONLY THE BRAND YOUR STAGE NEEDS,</strong> <span>WITH</span>{" "}
              <strong>BRANDING, MARKETING</strong> <span>AND</span> <strong>TECHNOLOGY</strong>{" "}
              <span>IN</span> <strong>ONE CONNECTED PRACTICE.</strong>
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
                className="sb-services-illustration"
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
                    {service.icon}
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
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                      <path d="M12 22v-8m0 0c0-4.2 3.2-7.2 7.5-7.2-1 4.2-3.2 7.2-7.5 7.2zm0 0c0-4.2-3.2-7.2-7.5-7.2 1 4.2 3.2 7.2 7.5 7.2z" />
                      <path d="M7 20h10v2H7z" />
                    </svg>
                  </span>
                  <span>Pre-launch founders (seed and angel)</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                      <path d="M4 20h3v-6H4v6zm5 0h3V11H9v9zm5 0h3V8h-3v12zm5 0h3V5h-3v15zM3 11l6-5 4 2 7-5v3l-7 5-4-2-6 4z" />
                    </svg>
                  </span>
                  <span>Growth-stage companies</span>
                </div>
              </div>

              <div className="sb-whowe-row sb-whowe-row--center">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                      <path d="M12 2c3.5 2.5 5 6.5 5 10l3 3v2l-4-1.5L14 18h-4l-2-2.5L4 17v-2l3-3c0-3.5 1.5-7.5 5-10zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 19l-2 3h3l1-2-2-1zm10 0l-2 1 1 2h3l-2-3z" />
                    </svg>
                  </span>
                  <span>Launch-stage startups</span>
                </div>
              </div>

              <div className="sb-whowe-row">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                      <rect x="3" y="4" width="18" height="12" rx="2" />
                      <path d="M8 20h8M12 16v4" />
                    </svg>
                  </span>
                  <span>Tech and deep-tech ventures</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                      <path d="M3 5h18v3H3V5zm1 4h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9zm5 4v2h6v-2H9z" />
                    </svg>
                  </span>
                  <span>Consumer and D2C startups, including food and wellness brands</span>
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

            <article className="sb-work-featured">
              <div>
                <h3 className="sb-work-card-title">EARTHLOKA</h3>
                <p className="sb-work-tags">
                  STRATEGY, LOGO, IDENTITY, DIGITAL ASSETS, UI/UX, MOTION STORYTELLING
                </p>
                <p className="sb-work-desc">
                  Erthaloka, a sustainability and deep-tech platform for measuring and acting on
                  natural-capital value. Cravent shaped the strategy, identity, interface and motion
                  story that make a complex idea easy to grasp.
                </p>
                <Link
                  className="sb-work-btn"
                  to="/work/$slug"
                  params={{ slug: "erthaloka-branding" }}
                >
                  SEE THE ERTHALOKA CASE STUDY
                </Link>
              </div>
              <div className="sb-work-logo-box">
                <img
                  className="sb-work-logo-erthaloka"
                  src={erthalokaImage}
                  alt="Erthaloka logo"
                />
              </div>
            </article>

            <div className="sb-work-grid-2">
              <article className="sb-work-card">
                <img className="sb-work-logo-mofra" src={mofraImage} alt="MOFRA logo" />
                <div>
                  <h3 className="sb-work-card-title">MOFRA</h3>
                  <p className="sb-work-desc">
                    Mofra, a wellness brand for organic food and wellness products.
                  </p>
                  <Link
                    className="sb-work-btn"
                    to="/work/$slug"
                    params={{ slug: "mofra-branding" }}
                  >
                    SEE THE MOFRA CASE STUDY
                  </Link>
                </div>
              </article>

              <article className="sb-work-card sb-work-card--single">
                <h3 className="sb-work-card-title">KHOD&amp; CO</h3>
                <p className="sb-work-desc">KHOD&amp;CO, an organic food brand.</p>
                <Link className="sb-work-btn" to="/work">
                  SEE THE KHOD&amp; CO CASE STUDY
                </Link>
              </article>
            </div>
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
              <ol
                className="sb-process-list"
                onMouseLeave={() => setHoveredStep(null)}
              >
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
                className="sb-faqs-comments-img"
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
            <p className="sb-eyebrow sb-eyebrow-light">LET'S MAKE IT HAPPEN</p>
            <h2 className="sb-cta-title">
              BUILD A BRAND YOUR STARTUP
              <br />
              CAN GROW INTO
            </h2>
            <p className="sb-cta-desc">
              Tell us what you are building and where you are stuck. We start with a Growth Audit
              and tell you plainly what to build first.
            </p>
            <div className="sb-cta-pill">
              <Link to="/contact">BOOK A GROWTH AUDIT</Link>
              <span aria-hidden="true">·</span>
              <span>ALSO:</span>
              <a
                href="https://wa.me/918778345901"
                target="_blank"
                rel="noopener noreferrer"
              >
                WHATSAPP US
              </a>
              <span>,</span>
              <a href="tel:+918778345901">CALL +91 87783 45901</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
