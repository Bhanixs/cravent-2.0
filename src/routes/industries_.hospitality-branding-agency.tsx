import { createFileRoute } from "@tanstack/react-router";
import imgHospitality from "@/assets/showcase/industry-hospitality.jpg";
import logoTravellers from "@/assets/logos/travellers triibe.png";
import servicesIllustration from "@/assets/startup-services-illustration.png";
import rocketIllustration from "@/assets/startup-rocket-illustration.png";
import faqCommentsIllustration from "@/assets/startup-faq-comments.png";
import craventImage from "../assets/logos/cravent.png";
import challengeBg from "../assets/bg/branding_startup_challenge_bg.png";
import "@/styles/startup-branding.css";

const services = [
  {
    title: "Positioning and brand story.",
    copy: "The single idea that sets your property, trip or experience apart.",
  },
  {
    title: "Identity and guest-facing system.",
    copy: "Logo, colour, typography and the material guests meet: menus, welcome notes, signage direction and in-stay messaging.",
  },
  {
    title: "Content and campaign direction.",
    copy: "Photography and video direction, seasonal campaigns and a content plan.",
  },
  {
    title: "Website and booking journey.",
    copy: "A short path from first look to confirmed booking.",
  },
  {
    title: "Partnerships.",
    copy: "Tie-ups with travel partners, creators and local businesses that extend your reach.",
  },
  {
    title: "Digital marketing.",
    copy: "Meta, Google and SEO that bring the right guests to the brand.",
  },
  {
    title: "Community brands.",
    copy: "Identity and campaign guidelines for travel groups and experience brands that run on community.",
  },
];

const stages = [
  { title: "Resorts and hotels", copy: "" },
  { title: "Boutique stays", copy: "" },
  { title: "Travel companies", copy: "" },
  { title: "Experience providers", copy: "" },
  { title: "Tourism businesses", copy: "" },
];

const processSteps = [
  {
    title: "Understand.",
    copy: "We study your guests, competitors and reviews, and trace how bookings arrive today.",
  },
  {
    title: "Define.",
    copy: "We choose the position you can own and the guest promise behind it.",
  },
  {
    title: "Build.",
    copy: "We produce the identity, guest-facing material, content direction and booking journey.",
  },
  {
    title: "Launch.",
    copy: "Campaigns, partnerships and content go live.",
  },
  {
    title: "Improve.",
    copy: "We read booking and enquiry data and refine the story and the path to booking.",
  },
];

const pageFaqs = [
  {
    question: "What is hospitality branding?",
    answer:
      "It covers the position, identity, tone and guest-facing material that tell people what a stay or trip with you will feel like.",
  },
  {
    question: "Do you only work with large hotels?",
    answer:
      "No. Size changes the scope and the method stays the same. A boutique stay and a resort both need a clear promise told in one voice.",
  },
  {
    question: "Can you improve our booking journey?",
    answer:
      "Yes. We review the steps guests take from first look to booking, then redesign the ones where they drop off.",
  },
  {
    question: "Can you brand a travel community or an experience instead of a property?",
    answer:
      "Yes. Travellers Tribe is a community brand, and we built its identity, iconography and campaign guidelines.",
  },
];

const pageTitle = "Hospitality Branding Agency: Hotels, Resorts, Travel | Cravent";
const pageDescription =
  "Branding for hotels, resorts, travel companies and tourism businesses: positioning, identity, content and booking journeys that win guests.";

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
    links: [{ rel: "canonical", href: "/industries/hospitality-branding-agency" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Cravent",
          description: pageDescription,
          serviceType: "Hospitality branding, identity, content and booking journeys",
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
  return (
    <div className="startup-page" id="top">
      <main>
        <section className="startup-hero" aria-labelledby="page-title">
          <div className="hero-inner">
            <nav className="section-jumps" aria-label="On this page">
              <a href="#challenge">The stay starts on a screen</a>
              <a href="#services">What we build</a>
              <a href="#stages">Who this is for</a>
              <a href="#work">Proof from our work</a>
              <a href="#process">Our process</a>
            </nav>

            <div className="hero-grid">
              <div className="hero-copy">
                <p className="eyebrow hero-eyebrow">HOSPITALITY BRANDING AGENCY</p>
                <h1 id="page-title">
                  Hospitality branding that makes guests choose you before they arrive.
                </h1>
                <p className="hero-subhead">
                  Cravent supports resorts, hotels, travel companies, experience providers and
                  tourism businesses with positioning, brand identity, content and booking journeys.
                </p>
                <div className="hero-actions">
                  <a className="button button-light" href="#contact">
                    Book a Growth Audit <span aria-hidden="true">↗</span>
                  </a>
                  <a className="button button-outline" href="#work">
                    See Travellers Tribe
                  </a>
                </div>
              </div>

              <div className="hero-image-card">
                <img
                  src={imgHospitality}
                  alt="Hospitality branding for hotels, resorts, and travel companies"
                  width={1504}
                  height={1104}
                  fetchPriority="high"
                />
              </div>
            </div>

            <a className="scroll-hint" href="#challenge">
              Scroll for more <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="challenge-section section-pad" id="challenge">
          <div
            className="content-wrap bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url(${challengeBg})` }}
          >
            <p className="eyebrow section-eyebrow challenge-eyebrow">The challenge</p>
            <h2>
              The stay starts <span className="challenge-accent">on a screen</span>
            </h2>

            <div className="challenge-cards-stage">
              <div className="challenge-cards-grid">
                <article className="challenge-card">
                  <span className="challenge-card-num">1.</span>
                  <p>
                    Guests can&apos;t test a room or a trip in advance. They judge you from photos,
                    a name, reviews and the ease of booking. Until they arrive, the brand is all
                    they have to go on.
                  </p>
                </article>
                <article className="challenge-card">
                  <span className="challenge-card-num">2.</span>
                  <p>
                    Many hospitality businesses have a property or an itinerary worth talking about
                    and a tone that changes between the website, the listing and social media.
                    Guests notice the mismatch.
                  </p>
                </article>
              </div>
            </div>

            <div className="challenge-banner">
              Until they arrive, the brand is all they have to go on.
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="content-wrap">
            <div className="section-heading-row services-heading-row">
              <div>
                <p className="eyebrow section-eyebrow section-eyebrow-light">Our services</p>
                <h2>What we build</h2>
              </div>
              <img
                className="services-illustration"
                src={servicesIllustration}
                alt=""
                aria-hidden="true"
                width={382}
                height={382}
              />
            </div>
            <div className="service-grid service-grid-7">
              {services.map((service) => (
                <article className="service-tile" key={service.title}>
                  <div className="service-tile-body">
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                  </div>
                  <div className="service-tile-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                      <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5a2.5 2.5 0 0 1 0 5H2V20c0 1.1.9 2 2 2h3.8v-1.5a2.5 2.5 0 0 1 5 0V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z" />
                    </svg>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="stages-section section-pad" id="stages">
          <div className="content-wrap">
            <p className="eyebrow section-eyebrow">Who this is for</p>
            <h2>Who this is for</h2>
            <div className="stage-pills-stage">
              {stages.map((stage, index) => (
                <article className={`stage-pill stage-pill-${(index % 3) + 1}`} key={stage.title}>
                  <span className="stage-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                      <path d="M12 22v-8m0 0c0-4 3-7 7-7-1 4-3 7-7 7zm0 0c0-4-3-7-7-7 1 4 3 7 7 7z" />
                    </svg>
                  </span>
                  <div className="stage-pill-text">
                    <h3>{stage.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="content-wrap">
            <p className="eyebrow section-eyebrow section-eyebrow-light">Proof from our work</p>
            <h2>Travellers Tribe</h2>
            <div className="work-card">
              <div className="work-card-mark" aria-hidden="true">
                <img
                  src={logoTravellers}
                  alt="Travellers Tribe"
                  style={{ maxWidth: "180px", height: "auto", objectFit: "contain" }}
                />
              </div>
              <div className="work-card-copy">
                <p className="work-lead">
                  Travellers Tribe, travel, adventure and tourism. Travellers Tribe brings together
                  explorers, wanderers and cultural curators.
                </p>
                <p>
                  We developed an energetic, adventurous identity with custom iconography and
                  community campaign guidelines, and Cravent also worked on its marketing and
                  technology. Branding | Marketing | Technology
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="process">
          <div className="content-wrap">
            <div className="process-header">
              <div>
                <p className="eyebrow section-eyebrow">Our process</p>
                <h2>
                  How <span className="process-accent">we do it</span>
                </h2>
              </div>
              <div className="rocket-stage" aria-hidden="true">
                <img
                  className="rocket-img"
                  src={rocketIllustration}
                  alt=""
                  width={152}
                  height={415}
                />
              </div>
            </div>

            <div className="process-split">
              <ol className="process-list">
                {processSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="process-number">{index + 1}.</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="process-brand-panel" aria-hidden="true">
                <img src={craventImage} className="process-brand-wordmark" alt="Cravent Image" />
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="content-wrap">
            <div className="faq-heading">
              <div>
                <p className="eyebrow section-eyebrow section-eyebrow-light">Questions</p>
                <h2>FAQ</h2>
              </div>
              <img
                className="faq-comments-img"
                src={faqCommentsIllustration}
                alt=""
                aria-hidden="true"
                width={402}
                height={245}
              />
            </div>
            <div className="faq-list">
              {pageFaqs.map(({ question, answer }) => (
                <details className="faq-item" key={question}>
                  <summary>
                    <span>{question}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div>
              <p className="eyebrow hero-eyebrow">Let’s make it happen</p>
              <h2>Give guests a reason to choose you.</h2>
              <p>Tell us about your property, trip or experience. We start with a Growth Audit.</p>
            </div>
            <a className="button button-light" href="#contact">
              Book a Growth Audit <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
