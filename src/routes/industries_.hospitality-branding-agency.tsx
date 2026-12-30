import {
  LandingCommentsArt,
  LandingPitchArt,
} from "@/components/service-motion/landing-illustrations";
import { IllustrationMotion, RocketImage } from "@/components/service-motion/illustrations";
import { ProcessPreview } from "@/components/service-motion/process";
import { useProcessSelection } from "@/components/service-motion/use-process-selection";
import { RockingCard } from "@/components/service-motion/rocking-card";
import { Ticker } from "@/components/service-motion/ticker";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import heroIllustration from "@/assets/hospitality-hero-illustration.png";
import servicesIllustration from "@/assets/startup-services-illustration-v2.png";
import rocketIllustration from "@/assets/startup-rocket-illustration-v2.png";
import faqCommentsIllustration from "@/assets/startup-faq-comments-v2.png";
import divyamImage from "@/assets/logos/divyam.png";
import travellersTriibeImage from "@/assets/logos/travellers triibe.png";
import craventImage from "@/assets/logos/cravent.png";
import processStep1 from "@/assets/process-hospitality/step-1.jpg";
import processStep2 from "@/assets/process-hospitality/step-2.jpg";
import processStep3 from "@/assets/process-hospitality/step-3.jpg";
import processStep4 from "@/assets/process-hospitality/step-4.jpg";
import processStep5 from "@/assets/process-hospitality/step-5.jpg";
import iconHosp1 from "@/assets/icons/hospitality-1.png";
import iconHosp2 from "@/assets/icons/hospitality-2.png";
import iconHosp3 from "@/assets/icons/hospitality-3.png";
import iconHosp4 from "@/assets/icons/hospitality-4.png";
import iconHosp5 from "@/assets/icons/hospitality-5.png";
import iconHosp6 from "@/assets/icons/hospitality-6.png";
import whowe_restaurant from "@/assets/icons/whowe/restaurant.svg";
import whowe_resort from "@/assets/icons/whowe/resort.svg";
import whowe_hotel from "@/assets/icons/whowe/hotel.svg";
import whowe_travel from "@/assets/icons/whowe/travel.svg";
import whowe_beverage from "@/assets/icons/whowe/beverage.svg";
import "@/styles/startup-branding.css";

interface ServiceItem {
  title: string;
  description: ReactNode;
  iconSrc: string;
  iconW: number;
  iconH: number;
}

const services: ServiceItem[] = [
  {
    title: "Positioning and strategy",
    description: "Who you are for, what you stand for and why a guest picks you.",
    iconSrc: iconHosp1,
    iconW: 139,
    iconH: 127,
  },
  {
    title: "Naming and identity",
    description: "A name, logo and visual system that suit the place and the crowd.",
    iconSrc: iconHosp2,
    iconW: 149,
    iconH: 143,
  },
  {
    title: "Menus, packaging and signage",
    description: "The printed and physical touchpoints guests actually hold.",
    iconSrc: iconHosp3,
    iconW: 138,
    iconH: 120,
  },
  {
    title: "Brand guidelines",
    description: "Rules your team can follow so every outlet and every post looks like you.",
    iconSrc: iconHosp4,
    iconW: 117,
    iconH: 124,
  },
  {
    title: "Digital marketing",
    description: (
      <>
        Get found by guests searching for where to eat or stay. See our{" "}
        <Link to="/marketing-agency-hospitality" className="sb-service-inline-link">
          digital marketing for hospitality
        </Link>
        .
      </>
    ),
    iconSrc: iconHosp5,
    iconW: 123,
    iconH: 139,
  },
  {
    title: "Website and booking journey",
    description: (
      <>
        Sites, ordering and booking built for the way guests decide. See our{" "}
        <Link to="/web-app-development-hospitality" className="sb-service-inline-link">
          software development for hospitality
        </Link>
        .
      </>
    ),
    iconSrc: iconHosp6,
    iconW: 124,
    iconH: 138,
  },
];

const processSteps = [
  {
    num: "1.",
    title: "UNDERSTAND",
    copy: "Your guests, your place and your competitors.",
    image: processStep1,
    imageW: 311,
    imageH: 364,
    imageAlt: "Guests checking in at a warm hospitality reception desk",
  },
  {
    num: "2.",
    title: "DEFINE",
    copy: "The positioning and the personality.",
    image: processStep2,
    imageW: 312,
    imageH: 364,
    imageAlt: "Hospitality interior materials moodboard with marble, wood, and brass",
  },
  {
    num: "3.",
    title: "BUILD",
    copy: "Name, identity, menu and touchpoints.",
    image: processStep3,
    imageW: 311,
    imageH: 364,
    imageAlt: "Printed minibar menu and branded room keychain touchpoint",
  },
  {
    num: "4.",
    title: "LAUNCH",
    copy: "Roll out across venue, print and digital.",
    image: processStep4,
    imageW: 311,
    imageH: 365,
    imageAlt: "Boutique property entrance featuring clean exterior brand signage",
  },
  {
    num: "5.",
    title: "IMPROVE",
    copy: "Review how guests respond and refine.",
    image: processStep5,
    imageW: 312,
    imageH: 365,
    imageAlt: "Hospitality host delivering attentive dining service",
  },
];

const pageFaqs = [
  {
    question: "What does hospitality branding include?",
    answer:
      "It covers positioning, naming, visual identity, menus, packaging, signage direction, brand guidelines, and the website and booking journey that show guests what a stay or meal with you will feel like.",
  },
  {
    question: "Do you brand vegetarian and specialty restaurants?",
    answer:
      "Yes. We have branded vegetarian dining concepts like Divyam as well as cafes, specialty kitchens, and boutique food and beverage brands.",
  },
  {
    question: "Can you help a new restaurant before it opens?",
    answer:
      "Yes. Starting before launch lets us align the name, logo, menus, signage, social presence, and reservation or ordering flow so opening day feels cohesive from the first guest.",
  },
  {
    question: "Do you work outside Puducherry?",
    answer:
      "Yes. We are based in Puducherry and work with restaurants, resorts, hotels, and travel brands across India.",
  },
  {
    question: "Do you also handle marketing and the website?",
    answer:
      "Yes. Cravent brings brand, digital marketing, and website and booking technology under one team so your story and guest journey stay consistent.",
  },
  {
    question: "How long does a branding project take?",
    answer:
      "Timelines depend on scope—from a focused identity and menu system to a full multi-touchpoint launch with website and campaigns. We map the exact schedule during your Growth Audit.",
  },
];

const sectionLinks = [
  { id: "challenge", label: "The challenge", href: "#challenge" },
  { id: "services", label: "Our services", href: "#services" },
  { id: "who-we-work-with", label: "Who we work with", href: "#who-we-work-with" },
  { id: "work", label: "Our work", href: "#work" },
  { id: "process", label: "Our process", href: "#process" },
] as const;

const pageTitle = "Hospitality Branding Agency: Hotels, Resorts, Travel | Cravent";
const pageDescription =
  "Cravent builds brands for restaurants, cafes, hotels, resorts and travel businesses. Guests decide from a photo, a menu and a name, so we make those work together.";

export const Route = createFileRoute("/industries_/hospitality-branding-agency")({
  component: HospitalityBrandingPage,
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/industries/hospitality-branding-agency" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/industries/hospitality-branding-agency" },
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
          serviceType: "Hospitality branding, identity, menus and booking journeys",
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

function HospitalityBrandingPage() {
  const { current, stepProps } = useProcessSelection();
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

  const activeSection = sectionLinks.find((s) => s.id === activeSectionId) ?? sectionLinks[0];
  const otherSections = sectionLinks.filter((s) => s.id !== activeSection.id);

  return (
    <div className="startup-page service-page" id="top">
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
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="13"
              height="13"
              aria-hidden="true"
            >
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

      <div>
        {/* 1. HERO SECTION */}
        <section className="sb-hero" aria-labelledby="page-title">
          <div className="sb-wrap">
            <div className="sb-hero-grid sb-hero-grid--hospitality">
              <div className="sb-hero-copy--hospitality">
                <p className="sb-hero-eyebrow">
                  HOSPITALITY BRANDING AGENCY · PUDUCHERRY &amp; INDIA
                </p>
                <h1 className="sb-hero-title" id="page-title">
                  GIVE GUESTS A REASON
                  <br />
                  <span>TO CHOOSE YOU BEFORE THEY ARRIVE</span>
                </h1>
                <p className="sb-hero-desc">
                  Cravent builds brands for restaurants, cafes, hotels, resorts and travel
                  businesses. Guests decide from a photo, a menu and a name, so we make those work
                  together.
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
                <IllustrationMotion className="motion-hero" decorative={false}>
                  <img
                    className="hero-drift"
                    src={heroIllustration}
                    alt="Guests and hospitality founders connecting through brand touchpoints"
                    width={1024}
                    height={964}
                    fetchPriority="high"
                  />
                </IllustrationMotion>
              </div>
            </div>

            <Ticker>
              {[0, 1].map((dup) => (
                <div className="sb-marquee-item" key={dup} aria-hidden={dup === 1}>
                  <span>BASED IN PUDUCHERRY</span>
                  <span>•</span>
                  <span>WORKING ACROSS INDIA</span>
                  <span>•</span>
                  <span>DIVYAM AND TRAVELLERS TRIIBE CASE STUDIES</span>
                  <span>•</span>
                  <span>BRAND, MARKETING AND TECHNOLOGY IN ONE TEAM</span>
                  <span>•</span>
                </div>
              ))}
            </Ticker>
          </div>
        </section>

        {/* 2. THE CHALLENGE SECTION */}
        <section className="sb-challenge" id="challenge">
          <div className="sb-wrap">
            <div className="sb-challenge-header" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <p className="sb-eyebrow sb-eyebrow-blue">THE CHALLENGE</p>
                <h2 className="sb-challenge-title">
                  GUESTS JUDGE YOU IN SECONDS,
                  <span className="sb-challenge-title-accent">LONG BEFORE THEY TASTE OR STAY.</span>
                </h2>
                <p className="sb-challenge-intro" style={{ maxWidth: "680px" }}>
                  In hospitality, the brand is the first thing a guest experiences. If it looks like
                  every other place, price becomes the only reason to choose you.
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
                <RockingCard
                  as="article"
                  className="sb-challenge-card sb-challenge-card--1"
                  surfaceClassName="sb-challenge-surface"
                >
                  <span className="sb-challenge-num">1.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Looks like everyone else</h3>
                    <p>Similar names, logos and menus make it easy to scroll past.</p>
                  </div>
                </RockingCard>

                <RockingCard
                  as="article"
                  className="sb-challenge-card sb-challenge-card--3"
                  surfaceClassName="sb-challenge-surface"
                >
                  <span className="sb-challenge-num">3.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Inconsistent across touchpoints</h3>
                    <p>
                      Menus, signage, packaging, social and website each tell a different story.
                    </p>
                  </div>
                </RockingCard>

                <RockingCard
                  as="article"
                  className="sb-challenge-card sb-challenge-card--2"
                  surfaceClassName="sb-challenge-surface"
                >
                  <span className="sb-challenge-num">2.</span>
                  <div className="sb-challenge-card-body">
                    <h3>Experience and brand don&apos;t match:</h3>
                    <p>A strong venue with a weak identity loses guests who never walk in.</p>
                  </div>
                </RockingCard>
              </div>
            </div>

            <div className="sb-challenge-banner">
              <strong>ONE CLEAR IDEA.</strong> <span>CARRIED THROUGH EVERY GUEST TOUCHPOINT</span>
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
              <LandingPitchArt stillImage={servicesIllustration} />
            </div>

            <div className="sb-services-grid">
              {services.map((service) => (
                <article className="sb-service-card" key={service.title}>
                  <div className="service-card-surface">
                    <div className="sb-service-card-top">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <div className="sb-service-icon-box" aria-hidden="true">
                      <img src={service.iconSrc} alt="" width={service.iconW} height={service.iconH} />
                    </div>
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
                    <img src={whowe_restaurant} alt="" width={48} height={48} />
                  </span>
                  <span>Restaurants and cafes</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_resort} alt="" width={48} height={48} />
                  </span>
                  <span>Resorts and homestays</span>
                </div>
              </div>

              <div className="sb-whowe-row sb-whowe-row--center">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_hotel} alt="" width={48} height={48} />
                  </span>
                  <span>Hotels</span>
                </div>
              </div>

              <div className="sb-whowe-row">
                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_travel} alt="" width={48} height={48} />
                  </span>
                  <span>Travel and experience brands</span>
                </div>

                <div className="sb-whowe-pill">
                  <span className="sb-whowe-pill-icon" aria-hidden="true">
                    <img src={whowe_beverage} alt="" width={48} height={48} />
                  </span>
                  <span>Food and beverage brands</span>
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
                  style={{ maxWidth: "190px", filter: "brightness(0) invert(1)" }}
                  src={divyamImage}
                  alt="Divyam logo"
                  width={684}
                  height={820}
                />
              </div>
              <div>
                <h3 className="sb-work-card-title">DIVYAM</h3>
                <p className="sb-work-tags">
                  STRATEGY, LOGO, IDENTITY, DIGITAL ASSETS, UI/UX, MOTION STORYTELLING
                </p>
                <p className="sb-work-desc">
                  Divyam, a vegetarian restaurant brand. Cravent shaped its identity.
                </p>
                <Link className="sb-work-btn" to="/work/$slug" params={{ slug: "divyam-branding" }}>
                  SEE THE DIVYAM CASE STUDY
                </Link>
              </div>
            </article>

            <article className="sb-work-featured">
              <div>
                <h3 className="sb-work-card-title">TRAVELLERS TRIIBE</h3>
                <p className="sb-work-desc">
                  A travel brand where Cravent delivered branding, marketing and technology.
                </p>
                <Link
                  className="sb-work-btn"
                  to="/work/$slug"
                  params={{ slug: "travellers-tribe-branding" }}
                >
                  SEE THE TRAVELLERS TRIIBE CASE STUDY
                </Link>
              </div>
              <div className="sb-work-logo-box">
                <img
                  className="sb-work-logo-erthaloka"
                  style={{ maxWidth: "240px", borderRadius: "10px" }}
                  src={travellersTriibeImage}
                  alt="Travellers Triibe logo"
                  width={268}
                  height={346}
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
              <RocketImage src={rocketIllustration} />
            </div>

            <div className="sb-process-split">
              <ol className="sb-process-list">
                {processSteps.map((step, index) => (
                  <li key={step.title}>
                    <button type="button" className="sb-process-card" {...stepProps(index)}>
                      <span className="sb-process-num">{step.num}</span>
                      <span className="sb-process-card-body">
                        <strong>{step.title}</strong>
                        <span>{step.copy}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <ProcessPreview className="sb-process-preview" active={current !== null}>
                <div
                  className="sb-process-default"
                  data-active={current === null}
                  aria-hidden={current !== null}
                >
                  <img src={craventImage} alt="Cravent" width={1232} height={1184} />
                </div>
                {processSteps.map((step, index) => (
                  <img
                    key={step.title}
                    src={step.image}
                    alt={step.imageAlt}
                    width={step.imageW}
                    height={step.imageH}
                    className="sb-process-step-img"
                    data-active={current === index}
                    aria-hidden={current !== index}
                  />
                ))}
              </ProcessPreview>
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
              <LandingCommentsArt stillImage={faqCommentsIllustration} />
            </div>

            <div className="sb-faq-list">
              {pageFaqs.map(({ question, answer }) => (
                <details className="sb-faq-item" name="branding-faq" key={question}>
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
              MAKE YOUR NAME
              <br />
              THE ONE GUESTS REMEMBER
            </h2>
            <p className="sb-cta-desc">
              Tell us about your place. We will show you how to stand out.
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
      </div>
    </div>
  );
}
