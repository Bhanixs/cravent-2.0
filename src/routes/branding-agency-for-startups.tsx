import { createFileRoute } from "@tanstack/react-router";
import brandSystemImage from "@/assets/startup-brand-system.jpg";
import servicesIllustration from "@/assets/startup-services-illustration.png";
import rocketIllustration from "@/assets/startup-rocket-illustration.png";
import faqCommentsIllustration from "@/assets/startup-faq-comments.png";
import erthalokaImage from "../assets/logos/erthaloka2.png";
import craventImage from "../assets/logos/cravent.png";
import "@/styles/startup-branding.css";

const services = [
  { title: "Foundation.", copy: "Positioning, messaging and brand strategy." },
  {
    title: "Identity.",
    copy: "A logo system, colour, typography and guidelines your team can use without us.",
  },
  {
    title: "Pitch and investor material.",
    copy: "A deck that explains the business and carries the brand.",
  },
  {
    title: "Website and product UI/UX.",
    copy: "The first place customers meet you, designed to convert.",
  },
  { title: "Launch marketing.", copy: "Meta, Google and content that win your first customers." },
  { title: "Growth systems.", copy: "CRM, sales process and technology that scale with you." },
];

const stages = [
  {
    title: "Pre-launch.",
    copy: "Positioning, identity and a website that make the idea credible.",
  },
  {
    title: "Launch.",
    copy: "Campaigns, content and pitch material that bring in your first customers and conversations.",
  },
  {
    title: "Growth.",
    copy: "Sales systems, CRM and technology that let you scale without a rebuild.",
  },
];

const evaluationPoints = [
  "They ask about your customers and your constraint before they show logos. If logos come first, keep looking.",
  "Senior people do the work. Ask who will design and write.",
  "The scope fits your stage. A seed-stage startup has no use for an enterprise brand.",
  "Brand, marketing and technology connect. Four vendors mean four briefs and four versions of your story.",
  "They show finished systems. Ask for guidelines, collateral and live work.",
];

const processSteps = [
  {
    title: "Understand.",
    copy: "We study your product, customers, market and competitors, and find what holds growth back.",
  },
  {
    title: "Define.",
    copy: "We choose the position and the smallest brand that makes it believable.",
  },
  { title: "Build.", copy: "We produce the identity, website, pitch material and launch assets." },
  { title: "Launch.", copy: "We take the brand to customers, investors and partners." },
  { title: "Improve.", copy: "We read the results and add what the next stage needs." },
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
    question: "How does a connected practice differ from a freelancer or a design studio?",
    answer:
      "One team covers brand, marketing, strategy and technology, so you brief once and tell your story once.",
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
    links: [{ rel: "canonical", href: "/branding-agency-for-startups" }],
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

function StartupBrandingPage() {
  return (
    <div className="startup-page" id="top">
      <main>
        <section className="startup-hero" aria-labelledby="page-title">
          <div className="hero-inner">
            <nav className="section-jumps" aria-label="On this page">
              <a href="#challenge">The challenge</a>
              <a href="#services">Our services</a>
              <a href="#stages">Who we work with</a>
              <a href="#work">Our work</a>
              <a href="#process">Our process</a>
            </nav>

            <div className="hero-grid">
              <div className="hero-copy">
                <p className="eyebrow hero-eyebrow">BRANDING AGENCY FOR STARTUPS</p>
                <h1 id="page-title">
                  A branding agency for startups that need credibility from day one.
                </h1>
                <p className="hero-subhead">
                  Cravent builds the brand, pitch material, website and launch plan for startups.
                  Senior people do the work, and we build what your stage requires.
                </p>
                <div className="hero-actions">
                  <a className="button button-light" href="#contact">
                    Book a Growth Audit <span aria-hidden="true">↗</span>
                  </a>
                  <a className="button button-outline" href="#work">
                    See our work
                  </a>
                </div>
              </div>

              <div className="hero-image-card">
                <img
                  src={brandSystemImage}
                  alt="A startup brand identity system with blue and navy printed materials and a mobile product interface"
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
          <div className="content-wrap">
            <p className="eyebrow section-eyebrow challenge-eyebrow">The challenge</p>
            <h2>
              Your product runs ahead <span className="challenge-accent">of your brand</span>
            </h2>

            <div className="challenge-cards-stage">
              <svg
                className="challenge-squiggle challenge-squiggle-left"
                viewBox="0 0 120 56"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 38C18 14 34 14 32 34C30 48 16 42 26 24C36 8 56 10 54 30C52 46 38 40 48 22C58 6 78 8 76 28C74 44 62 38 72 20C82 6 102 10 114 26"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                className="challenge-squiggle challenge-squiggle-right"
                viewBox="0 0 120 56"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 38C18 14 34 14 32 34C30 48 16 42 26 24C36 8 56 10 54 30C52 46 38 40 48 22C58 6 78 8 76 28C74 44 62 38 72 20C82 6 102 10 114 26"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <div className="challenge-cards-grid">
                <article className="challenge-card">
                  <span className="challenge-card-num">1.</span>
                  <p>
                    Early customers, investors, partners and first hires judge a startup in seconds,
                    from its name, logo and website. A template logo and a half-built site make a
                    good idea look unfinished.
                  </p>
                </article>
                <article className="challenge-card">
                  <span className="challenge-card-num">2.</span>
                  <p>
                    Too much brand costs you as well: you spend budget before the market has shown
                    you what works. A startup needs the amount of brand that fits its stage.
                  </p>
                </article>
              </div>
            </div>

            <div className="challenge-banner">
              A startup needs the amount of brand that fits its stage.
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
            <div className="service-grid">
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
            <p className="services-bottom-note">Built to your stage.</p>
          </div>
        </section>

        <section className="stages-section section-pad" id="stages">
          <div className="content-wrap">
            <p className="eyebrow section-eyebrow">Who we work with</p>
            <h2>Built to your stage</h2>
            <div className="stage-pills-stage">
              {stages.map((stage, index) => (
                <article className={`stage-pill stage-pill-${index + 1}`} key={stage.title}>
                  <span className="stage-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                      <path d="M12 22v-8m0 0c0-4 3-7 7-7-1 4-3 7-7 7zm0 0c0-4-3-7-7-7 1 4 3 7 7 7z" />
                    </svg>
                  </span>
                  <div className="stage-pill-text">
                    <h3>{stage.title}</h3>
                    <p>{stage.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="choosing-section section-pad" id="choosing">
          <div className="content-wrap choosing-layout">
            <div className="choosing-intro">
              <p className="eyebrow section-eyebrow">Before you hire</p>
              <h2>Choosing a branding agency for your startup</h2>
              <p className="choosing-lead">Check five things before you hire.</p>
            </div>
            <ol className="check-list">
              {evaluationPoints.map((point, index) => (
                <li key={point}>
                  <span className="check-number">0{index + 1}</span>
                  <p>{point}</p>
                </li>
              ))}
              <li className="working-note">
                <span className="check-number" aria-hidden="true">
                  06.
                </span>
                <p>
                  We work this way: diagnosis first, senior execution and one connected practice
                  across branding, marketing, strategy and technology.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="content-wrap">
            <p className="eyebrow section-eyebrow section-eyebrow-light">Proof from our work</p>
            <h2>Erthaloka</h2>
            <div className="work-card">
              <div className="work-card-mark" aria-hidden="true">
                <img
                  src={erthalokaImage}
                  alt="Erthaloka Image"
                  className="w-full h-full object-contain p-8"
                />
              </div>
              <div className="work-card-copy">
                <p className="work-lead">
                  Erthaloka, a planetary performance platform that makes nature's economic value
                  measurable and actionable.
                </p>
                <p>
                  The branding blends nature, technology, and finance through a modern, credible
                  visual system—covering strategy, logo, identity, digital assets, and motion
                  storytelling. The result positions Erthaloka as a forward-looking deep-tech
                  platform for natural-capital intelligence and sustainable decision-making.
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
                <h2>FAQs</h2>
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
              <p className="eyebrow hero-eyebrow">Let's make it happen</p>
              <h2>Build a brand your startup can grow into.</h2>
              <p>
                Tell us what you are building and where you are stuck. We start with a Growth Audit.
              </p>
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
