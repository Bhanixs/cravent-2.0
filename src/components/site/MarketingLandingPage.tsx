import {
  LandingCommentsArt,
  LandingPitchArt,
} from "@/components/service-motion/landing-illustrations";
import { IllustrationMotion, RocketImage } from "@/components/service-motion/illustrations";
import { ProcessPreview } from "@/components/service-motion/process";
import { useProcessSelection } from "@/components/service-motion/use-process-selection";
import { RockingCard } from "@/components/service-motion/rocking-card";
import { Ticker } from "@/components/service-motion/ticker";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { SITE_URL } from "@/lib/seo";
import craventImage from "@/assets/logos/cravent.png";
import processStep1 from "@/assets/process/step-1.jpg";
import processStep2 from "@/assets/process/step-2.jpg";
import processStep3 from "@/assets/process/step-3.jpg";
import processStep4 from "@/assets/process/step-4.jpg";
import processStep5 from "@/assets/process/step-5.jpg";
import { InlineSvg } from "@/components/site/InlineSvg";
import "@/styles/startup-branding.css";
import "@/styles/marketing-landing.css";

/**
 * Marketing landing page, built to the "MARKETING" page of each industry Figma file
 * (Cravent Startup / Fashion / Hospitality / Construction). The Figma marketing layout uses
 * the same building blocks as the branding pages, so it reuses the `sb-*` classes from
 * startup-branding.css. Marketing-only differences live in marketing-landing.css.
 */

const WHATSAPP_URL = "https://wa.me/918778345901";
const DEFAULT_PROCESS_IMAGES = [
  processStep1,
  processStep2,
  processStep3,
  processStep4,
  processStep5,
];

const firstSection = { id: "challenge", label: "The challenge", href: "#challenge" };
const sectionLinks = [
  firstSection,
  { id: "services", label: "Our services", href: "#services" },
  { id: "who-we-work-with", label: "Who we work with", href: "#who-we-work-with" },
  { id: "work", label: "Our work", href: "#work" },
  { id: "process", label: "Our process", href: "#process" },
];

export interface MarketingChallengeCard {
  title: string;
  copy: string;
}

export interface MarketingService {
  title: string;
  description: string;
  /** A lucide icon, or the URL of an icon exported from Figma. */
  icon: LucideIcon | string;
  /** Figma width of an exported icon in px (default 94). */
  iconWidth?: number;
}

export interface MarketingAudience {
  label: string;
  icon: LucideIcon;
}

export interface MarketingWorkItem {
  title: string;
  tags?: string;
  description: string;
  ctaLabel: string;
  /** Case-study slug under /work; omit to link to /work. */
  slug?: string;
  logo?: string;
  logoAlt?: string;
  /** Render a dark logo file in white, as Figma shows logos on the dark cards. */
  invertLogo?: boolean;
  /** Logo width in Figma px (1728 frame), for logos exported from Figma at their exact crop. */
  logoWidth?: number;
}

export interface MarketingStep {
  title: string;
  copy: string;
  image?: string;
  imageAlt?: string;
}

export interface MarketingFaq {
  question: string;
  answer: string;
}

export interface MarketingLandingPageProps {
  // SEO / schema
  canonicalUrl: string;
  pageTitle: string;
  metaDescription: string;
  serviceType: string;
  breadcrumbName: string;

  // 1. Hero
  heroEyebrow: string;
  heroTitleLines: string[];
  heroDescription: string;
  /** Hero primary button text; Figma uses "Book my Growth Audit" except Fashion. */
  heroPrimaryLabel?: string;
  heroIllustration: string;
  heroIllustrationAlt: string;
  /** Figma MARKETING ANIMATION export (raw SVG); when set it replaces heroIllustration and
   *  uses the same drift as the image version. */
  heroArtSvg?: string;
  /** Width of the hero art frame in the 1728px Figma MARKETING page (default 436). */
  heroArtWidth?: number;
  /** Namespace for the IDs in the inline hero illustration. */
  heroArtPrefix?: string;
  marqueeItems: string[];

  // 2. The challenge
  challengeTitle: string;
  challengeTitleAccent: string;
  /** Start the blue half of the headline on its own line (Hospitality, Fashion). */
  challengeAccentNewLine?: boolean;
  challengeIntro: string;
  /** Exactly three cards, in Figma numbering order (1, 2, 3). */
  challengeCards: [MarketingChallengeCard, MarketingChallengeCard, MarketingChallengeCard];
  challengeBanner: string;

  // 3. What we do
  services: MarketingService[];
  /** Cross-link copy under the service cards (branding + software pages); omit if Figma has none. */
  servicesFooter?: ReactNode;

  // 4. Who we work with (Figma layout: 2 / 1 / 2)
  audiences: MarketingAudience[];

  // 5. Our work
  workTitle?: string;
  workFeatured: MarketingWorkItem;
  /** Put the featured card's logo on the left (Fashion Figma). */
  workFeaturedLogoLeft?: boolean;
  workCards: MarketingWorkItem[];
  /**
   * "grid": featured card, then the other cards side by side (Startup Figma).
   * "stacked": featured card, then each card full size with its logo on the left,
   * offset to the right (Hospitality Figma).
   */
  workLayout?: "grid" | "stacked";

  // 6. Process
  processSteps: MarketingStep[];
  rocketIllustration: string;

  // 7. FAQs
  faqs: MarketingFaq[];

  // 8. Closing CTA
  ctaTitleLines: string[];
  ctaDescription: string;
  /** Closing CTA button text; defaults to the hero button text. */
  ctaPrimaryLabel?: string;
}

interface WindowWithGtag extends Window {
  gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
}

function useJumpBar() {
  const [activeSectionId, setActiveSectionId] = useState<string>(firstSection.id);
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
        if (visible?.target.id) setActiveSectionId(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return { activeSectionId, setActiveSectionId, navMenuOpen, setNavMenuOpen, jumpBarRef };
}

/* Scroll reveal: each section after the hero fades up the first time it enters the screen. */
/* Desktop hero: shrink the headline only if its longest line is wider than the content column,
   and keep the illustration below the headline so white art never sits behind white text. */
function useHeroFit() {
  useEffect(() => {
    const grid = document.querySelector<HTMLElement>(".mk-page .sb-hero-grid");
    const title = grid?.querySelector<HTMLElement>(".sb-hero-title");
    if (!grid || !title) return;
    const fit = () => {
      grid.style.removeProperty("--mk-hero-fit");
      if (window.innerWidth < 901) return;
      const width = grid.clientWidth;
      if (title.scrollWidth > width) {
        const size = parseFloat(getComputedStyle(title).fontSize);
        grid.style.setProperty(
          "--mk-hero-fit",
          `${Math.floor((size * width * 0.98) / title.scrollWidth)}px`,
        );
      }
    };
    fit();
    void document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
}

function WorkLink({ item }: { item: MarketingWorkItem }) {
  return item.slug ? (
    <Link className="sb-work-btn" to="/work/$slug" params={{ slug: item.slug }}>
      {item.ctaLabel}
    </Link>
  ) : (
    <Link className="sb-work-btn" to="/work">
      {item.ctaLabel}
    </Link>
  );
}

function AudiencePill({ audience }: { audience: MarketingAudience }) {
  const Icon = audience.icon;
  return (
    <div className="sb-whowe-pill">
      <span className="sb-whowe-pill-icon" aria-hidden="true">
        <Icon size={40} strokeWidth={1.8} />
      </span>
      <span>{audience.label}</span>
    </div>
  );
}

export function MarketingLandingPage(props: MarketingLandingPageProps) {
  const {
    canonicalUrl,
    pageTitle,
    metaDescription,
    serviceType,
    breadcrumbName,
    heroEyebrow,
    heroTitleLines,
    heroDescription,
    heroPrimaryLabel = "Book my Growth Audit",
    ctaPrimaryLabel,
    heroIllustration,
    heroIllustrationAlt,
    heroArtSvg,
    heroArtWidth = 436,
    heroArtPrefix = "mkh",
    marqueeItems,
    challengeTitle,
    challengeTitleAccent,
    challengeAccentNewLine = false,
    challengeIntro,
    challengeCards,
    challengeBanner,
    services,
    servicesFooter,
    audiences,
    workTitle = "Hear from our partners",
    workFeatured,
    workFeaturedLogoLeft = false,
    workCards,
    workLayout = "grid",
    processSteps,
    rocketIllustration,
    faqs,
    ctaTitleLines,
    ctaDescription,
  } = props;

  const featuredLogo = workFeatured.logo ? (
    <div className="sb-work-logo-box">
      <img
        className={`mk-work-logo-featured${workFeatured.invertLogo ? " mk-logo-invert" : ""}${workFeatured.logoWidth ? " mk-work-logo-sized" : ""}`}
        style={
          workFeatured.logoWidth
            ? ({ "--mk-logo-w": workFeatured.logoWidth } as CSSProperties)
            : undefined
        }
        src={workFeatured.logo}
        alt={workFeatured.logoAlt ?? ""}
      />
    </div>
  ) : null;

  const { activeSectionId, setActiveSectionId, navMenuOpen, setNavMenuOpen, jumpBarRef } =
    useJumpBar();
  useHeroFit();
  const { current, stepProps } = useProcessSelection();

  const activeSection = sectionLinks.find((s) => s.id === activeSectionId) ?? firstSection;
  const otherSections = sectionLinks.filter((s) => s.id !== activeSection.id);

  const track = (action: string) => {
    if (typeof window === "undefined") return;
    (window as unknown as WindowWithGtag).gtag?.("event", action, {
      event_category: "engagement",
      event_label: pageTitle,
      page_location: window.location.href,
    });
  };
  const trackGrowthAudit = () => track("start_brief_click");
  const trackWhatsAppClick = () => track("whatsapp_click");

  const [card1, card2, card3] = challengeCards;
  const audienceRows = [audiences.slice(0, 2), audiences.slice(2, 3), audiences.slice(3)];

  const areaServed = [
    { "@type": "City", name: "Pondicherry" },
    { "@type": "Country", name: "India" },
  ];
  const address = {
    "@type": "PostalAddress",
    addressLocality: "Puducherry",
    addressRegion: "Pondicherry",
    addressCountry: "IN",
  };
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Cravent",
      url: `${SITE_URL}${canonicalUrl}`,
      description: metaDescription,
      telephone: "+91 87783 45901",
      email: "info@cravent.in",
      address,
      areaServed,
      serviceType,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        {
          "@type": "ListItem",
          position: 3,
          name: breadcrumbName,
          item: `${SITE_URL}${canonicalUrl}`,
        },
      ],
    },
  ];

  return (
    <div className="startup-page mk-page service-page" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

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

      <main>
        {/* 1. HERO */}
        <section className="sb-hero" aria-labelledby="page-title">
          <div className="sb-wrap">
            <div className="sb-hero-grid">
              <div className="mk-hero-copy">
                <p className="sb-hero-eyebrow">{heroEyebrow}</p>
                <h1 className="sb-hero-title" id="page-title">
                  {heroTitleLines.map((line, i) => (
                    <span className="sb-hero-line" key={line}>
                      {i > 0 && <br />}
                      <span>{line}</span>
                    </span>
                  ))}
                </h1>
                <p className="sb-hero-desc">{heroDescription}</p>
                <div className="sb-hero-actions">
                  <Link className="sb-btn-primary" to="/contact" onClick={trackGrowthAudit}>
                    {heroPrimaryLabel}
                  </Link>
                  <a className="sb-btn-outline" href="#work">
                    See our work
                  </a>
                </div>
              </div>

              <div
                className="sb-hero-illustration"
                style={{ "--mk-hero-w": heroArtWidth } as CSSProperties}
              >
                <IllustrationMotion className="mk-hero-art motion-hero" decorative={false}>
                  {heroArtSvg ? (
                    <InlineSvg
                      svg={heroArtSvg}
                      prefix={heroArtPrefix}
                      className="hero-drift"
                      label={heroIllustrationAlt}
                    />
                  ) : (
                    <img
                      className="hero-drift"
                      src={heroIllustration}
                      alt={heroIllustrationAlt}
                      width={heroArtWidth}
                      height={heroArtWidth}
                      fetchPriority="high"
                    />
                  )}
                </IllustrationMotion>
              </div>
            </div>

            <Ticker>
              {[0, 1].map((dup) => (
                <div className="sb-marquee-item" key={dup} aria-hidden={dup === 1}>
                  {marqueeItems.flatMap((item) => [
                    <span key={item}>{item}</span>,
                    <span key={`${item}-dot`}>•</span>,
                  ])}
                </div>
              ))}
            </Ticker>
          </div>
        </section>

        {/* 2. THE CHALLENGE */}
        <section className="sb-challenge" id="challenge">
          <div className="sb-wrap">
            <div className="sb-challenge-header mk-challenge-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-blue">THE CHALLENGE</p>
                <h2 className="sb-challenge-title">
                  {challengeTitle}
                  {challengeAccentNewLine ? <br /> : " "}
                  <span className="sb-challenge-title-accent mk-accent-inline">
                    {challengeTitleAccent}
                  </span>
                </h2>
              </div>
              <p className="sb-challenge-intro">{challengeIntro}</p>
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
                    <h3>{card1.title}</h3>
                    <p>{card1.copy}</p>
                  </div>
                </RockingCard>
                <RockingCard
                  as="article"
                  className="sb-challenge-card sb-challenge-card--3"
                  surfaceClassName="sb-challenge-surface"
                >
                  <span className="sb-challenge-num">3.</span>
                  <div className="sb-challenge-card-body">
                    <h3>{card3.title}</h3>
                    <p>{card3.copy}</p>
                  </div>
                </RockingCard>
                <RockingCard
                  as="article"
                  className="sb-challenge-card sb-challenge-card--2"
                  surfaceClassName="sb-challenge-surface"
                >
                  <span className="sb-challenge-num">2.</span>
                  <div className="sb-challenge-card-body">
                    <h3>{card2.title}</h3>
                    <p>{card2.copy}</p>
                  </div>
                </RockingCard>
              </div>
            </div>

            <div className="sb-challenge-banner">
              <strong>{challengeBanner}</strong>
            </div>
          </div>
        </section>

        {/* 3. WHAT WE DO */}
        <section className="sb-services" id="services">
          <div className="sb-wrap">
            <div className="sb-services-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-light">OUR SERVICES</p>
                <h2 className="sb-services-title">WHAT WE DO</h2>
              </div>
              <LandingPitchArt />
            </div>

            <div className="sb-services-grid">
              {services.map(({ title, description, icon: Icon, iconWidth }) => (
                <article className="sb-service-card" key={title}>
                  <div className="service-card-surface">
                    <div className="sb-service-card-top">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <div className="sb-service-icon-box" aria-hidden="true">
                      {typeof Icon === "string" ? (
                        <img
                          src={Icon}
                          alt=""
                          style={{ width: iconWidth ?? 94, height: "auto", maxHeight: 130 }}
                        />
                      ) : (
                        <Icon strokeWidth={1.6} />
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {servicesFooter && <p className="mk-services-footer">{servicesFooter}</p>}
          </div>
        </section>

        {/* 4. WHO WE WORK WITH */}
        <section className="sb-whowe" id="who-we-work-with">
          <div className="sb-wrap">
            <p className="sb-eyebrow sb-eyebrow-blue">WHO WE WORK WITH</p>
            <h2 className="sb-whowe-title">WHO WE WORK WITH</h2>

            <div className="sb-whowe-rows">
              {audienceRows.map((row, i) =>
                row.length ? (
                  <div
                    className={`sb-whowe-row${row.length === 1 ? " sb-whowe-row--center" : ""}`}
                    key={i}
                  >
                    {row.map((audience) => (
                      <AudiencePill audience={audience} key={audience.label} />
                    ))}
                  </div>
                ) : null,
              )}
            </div>
          </div>
        </section>

        {/* 5. OUR WORK */}
        <section className="sb-work" id="work">
          <div className="sb-wrap">
            <p className="sb-eyebrow sb-eyebrow-light">OUR WORK</p>
            <h2 className="sb-work-title">{workTitle}</h2>

            <article
              className={`sb-work-featured${workFeaturedLogoLeft ? " sb-work-featured--reversed" : ""}${workLayout === "stacked" ? " mk-work-lead" : ""}`}
            >
              {workFeaturedLogoLeft && featuredLogo}
              <div>
                <h3 className="sb-work-card-title">{workFeatured.title}</h3>
                {workFeatured.tags && <p className="sb-work-tags">{workFeatured.tags}</p>}
                <p className="sb-work-desc">{workFeatured.description}</p>
                <WorkLink item={workFeatured} />
              </div>
              {!workFeaturedLogoLeft && featuredLogo}
            </article>

            {workLayout === "stacked" ? (
              workCards.map((item) => (
                <article
                  className="sb-work-featured sb-work-featured--reversed mk-work-stacked"
                  key={item.title}
                >
                  <div className="sb-work-logo-box">
                    {item.logo && (
                      <img
                        className={`mk-work-logo-featured${item.invertLogo ? " mk-logo-invert" : ""}${item.logoWidth ? " mk-work-logo-sized" : ""}`}
                        style={
                          item.logoWidth
                            ? ({ "--mk-logo-w": item.logoWidth } as CSSProperties)
                            : undefined
                        }
                        src={item.logo}
                        alt={item.logoAlt ?? ""}
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="sb-work-card-title">{item.title}</h3>
                    {item.tags && <p className="sb-work-tags">{item.tags}</p>}
                    <p className="sb-work-desc">{item.description}</p>
                    <WorkLink item={item} />
                  </div>
                </article>
              ))
            ) : (
              <div className="sb-work-grid-2">
                {workCards.map((item) => (
                  <article
                    className={`sb-work-card${item.logo ? "" : " sb-work-card--single"}`}
                    key={item.title}
                  >
                    {item.logo ? (
                      <>
                        <img
                          className={`mk-work-logo-card${item.invertLogo ? " mk-logo-invert" : ""}`}
                          src={item.logo}
                          alt={item.logoAlt ?? ""}
                        />
                        <div>
                          <h3 className="sb-work-card-title">{item.title}</h3>
                          <p className="sb-work-desc">{item.description}</p>
                          <WorkLink item={item} />
                        </div>
                      </>
                    ) : (
                      <>
                        <h3 className="sb-work-card-title">{item.title}</h3>
                        <p className="sb-work-desc">{item.description}</p>
                        <WorkLink item={item} />
                      </>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 6. HOW WE DO IT */}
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
                      <span className="sb-process-num">{index + 1}.</span>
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
                  <img src={craventImage} alt="Cravent" />
                </div>
                {processSteps.map((step, index) => {
                  const image = step.image ?? DEFAULT_PROCESS_IMAGES[index];
                  return image ? (
                    <img
                      key={step.title}
                      src={image}
                      alt={step.imageAlt ?? step.title}
                      className="sb-process-step-img"
                      data-active={current === index}
                      aria-hidden={current !== index}
                    />
                  ) : null;
                })}
              </ProcessPreview>
            </div>
          </div>
        </section>

        {/* 7. FAQS */}
        <section className="sb-faqs" id="faq">
          <div className="sb-wrap">
            <div className="sb-faqs-header">
              <div>
                <p className="sb-eyebrow sb-eyebrow-light">QUESTIONS</p>
                <h2 className="sb-faqs-title">FAQS</h2>
              </div>
              <LandingCommentsArt />
            </div>

            <div className="sb-faq-list">
              {faqs.map(({ question, answer }) => (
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

        {/* 8. CLOSING CTA */}
        <section className="sb-cta" id="contact">
          <div className="sb-wrap">
            <p className="sb-eyebrow sb-eyebrow-light">LET'S MAKE IT HAPPEN</p>
            <h2 className="sb-cta-title">
              {ctaTitleLines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
            <p className="sb-cta-desc">{ctaDescription}</p>
            <div className="sb-hero-actions">
              <Link className="sb-btn-primary" to="/contact" onClick={trackGrowthAudit}>
                {ctaPrimaryLabel ?? heroPrimaryLabel}
              </Link>
              <a
                className="sb-btn-outline"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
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
