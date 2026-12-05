import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import heroIllustration from "@/assets/fashion-hero-illustration.png";
import servicesIllustration from "@/assets/startup-services-illustration-v2.png";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import faqCommentsIllustration from "@/assets/startup-faq-comments-v2.png";
import valonkImage from "@/assets/logos/valonk.png";
import craventImage from "@/assets/logos/cravent.png";
import processStep1 from "@/assets/process-fashion/step-1.jpg";
import processStep2 from "@/assets/process-fashion/step-2.jpg";
import processStep3 from "@/assets/process-fashion/step-3.jpg";
import processStep4 from "@/assets/process-fashion/step-4.jpg";
import processStep5 from "@/assets/process-fashion/step-5.jpg";
import icon1 from "@/assets/icons/fashion-1.png";
import icon2 from "@/assets/icons/fashion-2.png";
import icon3 from "@/assets/icons/fashion-3.png";
import icon4 from "@/assets/icons/fashion-4.png";
import icon5 from "@/assets/icons/fashion-5.png";
import icon6 from "@/assets/icons/fashion-6.png";
import whowe_label from "@/assets/icons/whowe/fashion-label.svg";
import whowe_apparel from "@/assets/icons/whowe/apparel.svg";
import whowe_boutique from "@/assets/icons/whowe/boutique.svg";
import whowe_jewellery from "@/assets/icons/whowe/jewellery.svg";
import whowe_d2c from "@/assets/icons/whowe/d2c.svg";
import "@/styles/startup-branding.css";

interface ServiceItem {
  title: string;
  description: ReactNode;
  iconSrc: string;
}

const services: ServiceItem[] = [
  {
    title: "Positioning and brand strategy",
    description: "Who you dress, what you stand for and where you sit in the market.",
    iconSrc: icon1,
  },
  {
    title: "Naming and identity",
    description: "Name, logo, colours and type that suit your pieces.",
    iconSrc: icon2,
  },
  {
    title: "Packaging, tags and labels",
    description: "The details a customer holds and photographs.",
    iconSrc: icon3,
  },
  {
    title: "Lookbooks and brand photography direction",
    description: "A consistent visual language for every collection.",
    iconSrc: icon4,
  },
  {
    title: "Digital marketing",
    description: (
      <>
        Reach and convert the right shoppers. See our{" "}
        <Link to="/marketing-agency-fashion" className="sb-service-inline-link">
          fashion marketing
        </Link>
        .
      </>
    ),
    iconSrc: icon5,
  },
  {
    title: "Ecommerce and website",
    description: (
      <>
        A store that carries the brand. See our{" "}
        <Link to="/web-app-development-fashion" className="sb-service-inline-link">
          fashion ecommerce development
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
    copy: "Your customer, pieces and competitors.",
    image: processStep1,
    imageAlt: "Studying garments and the customer they are made for",
  },
  {
    num: "2.",
    title: "DEFINE",
    copy: "The point of view and personality.",
    image: processStep2,
    imageAlt: "Fashion moodboard of fabrics and references",
  },
  {
    num: "3.",
    title: "BUILD",
    copy: "Name, identity and touchpoints.",
    image: processStep3,
    imageAlt: "Branded tags and labels for a clothing collection",
  },
  {
    num: "4.",
    title: "LAUNCH",
    copy: "Tags, packaging, social and store.",
    image: processStep4,
    imageAlt: "Branded packaging ready for a collection launch",
  },
  {
    num: "5.",
    title: "IMPROVE",
    copy: "Refine as collections grow.",
    image: processStep5,
    imageAlt: "A new collection on the rail as the label grows",
  },
];

const pageFaqs = [
  {
    question: "What does fashion branding include?",
    answer:
      "Positioning, naming, logo and identity, tags, labels and packaging, lookbook and photography direction, and the online store, so every piece reads as one label.",
  },
  {
    question: "Can you help a new label before the first collection?",
    answer:
      "Yes. Starting before the first drop lets us set the name, identity, tags, packaging and store together, so the label launches looking complete.",
  },
  {
    question: "Do you work with boutiques and multi-brand stores?",
    answer:
      "Yes. Boutiques need a store identity, signage, bags and a social presence that draw people in, whichever labels they stock.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer:
      "Yes. We are based in Puducherry and work with fashion labels, boutiques and apparel startups across India.",
  },
  {
    question: "Can you also run our marketing and online store?",
    answer:
      "Yes. Brand, marketing and ecommerce sit in one team, so your campaigns and your store use the same identity and message.",
  },
  {
    question: "How long does it take?",
    answer:
      "It depends on scope, from a focused identity and tag system to a full launch with packaging, lookbook and store. We map the exact schedule during your Growth Audit.",
  },
];

const sectionLinks = [
  { id: "challenge", label: "The challenge", href: "#challenge" },
  { id: "services", label: "Our services", href: "#services" },
  { id: "who-we-work-with", label: "Who we work with", href: "#who-we-work-with" },
  { id: "work", label: "Our work", href: "#work" },
  { id: "process", label: "Our process", href: "#process" },
];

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

function FashionBrandingPage() {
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
                  FASHION BRANDING AGENCY · PUDUCHERRY &amp; INDIA
                </p>
                <h1 className="sb-hero-title" id="page-title">
                  TURN A COLLECTION
                  <br />
                  INTO A LABEL PEOPLE REMEMBER
                </h1>
                <p className="sb-hero-desc">
                  Cravent builds identities for fashion labels, boutiques and apparel startups. We
                  shape the name, the look and the story so your collection reads as one brand, in
                  store and online.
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
                  alt="A designer hanging a shirt beside a phone showing an online clothing store"
                  width={1024}
                  height={986}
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
                    <span>VALONK CASE STUDY</span>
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
                  GOOD CLOTHES DON&apos;T SELL THEMSELVES.
                  <span className="sb-challenge-title-accent">A CLEAR LABEL DOES.</span>
                </h2>
                <p className="sb-challenge-intro" style={{ maxWidth: "680px" }}>
                  Shoppers scroll past dozens of labels a day. A distinct name, look and story is
                  what makes them stop, remember and come back.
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
                    <h3>Looks like every other label</h3>
                    <p>Similar logos and photos make it hard to be remembered.</p>
                  </div>
                </article>

                <article className="sb-challenge-card sb-challenge-card--3">
                  <span className="sb-challenge-num">3.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Inconsistent everywhere</h3>
                    <p>Tags, packaging, social and website do not match.</p>
                  </div>
                </article>

                <article className="sb-challenge-card sb-challenge-card--2">
                  <span className="sb-challenge-num">2.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Collection without a story</h3>
                    <p>Pieces sell once but do not build a following.</p>
                  </div>
                </article>
              </div>
            </div>

            <div className="sb-challenge-banner">
              <strong>ONE POINT OF VIEW.</strong> <span>CARRIED FROM TAG TO TIMELINE.</span>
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
                    <img src={whowe_label} alt="" width={48} height={48} />
                  </span>
                  <span>Fashion labels and designers</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_apparel} alt="" width={48} height={48} />
                  </span>
                  <span>Apparel startups</span>
                </div>
              </div>

              <div className="sb-whowe-row sb-whowe-row--center">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_boutique} alt="" width={48} height={48} />
                  </span>
                  <span>Boutiques and multi-brand stores</span>
                </div>
              </div>

              <div className="sb-whowe-row">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_jewellery} alt="" width={48} height={48} />
                  </span>
                  <span>Accessories and jewellery brands</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_d2c} alt="" width={48} height={48} />
                  </span>
                  <span>Direct-to-consumer brands</span>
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
                  style={{
                    maxWidth: "300px",
                    aspectRatio: "2 / 1",
                    objectFit: "cover",
                    background: "#f0f1f3",
                    borderRadius: "10px",
                  }}
                  src={valonkImage}
                  alt="Valonk logo"
                />
              </div>
              <div>
                <h3 className="sb-work-card-title">VALONK</h3>
                <p className="sb-work-tags">
                  STRATEGY, LOGO, IDENTITY, DIGITAL ASSETS, UI/UX, MOTION STORYTELLING
                </p>
                <p className="sb-work-desc">Valonk, a fashion brand Cravent built.</p>
                <Link
                  className="sb-work-btn"
                  to="/work/$slug"
                  params={{ slug: "valonk-branding" }}
                >
                  SEE THE VALONK CASE STUDY
                </Link>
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
              GIVE YOUR LABEL
              <br />
              A POINT OF VIEW
            </h2>
            <p className="sb-cta-desc">
              Tell us about your collection. We will show you how to make it a brand.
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
