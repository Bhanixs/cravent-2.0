import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const serviceLinks = [
  { label: "Branding & Design", to: "/services/branding-design" as const },
  { label: "Marketing & Growth", to: "/services/marketing-growth" as const },
  { label: "Strategy & Business Growth", to: "/services/business-strategy" as const },
  { label: "Digital & Technology", to: "/services/technology-solutions" as const },
];

const industryLinks = [
  { label: "Startups", to: "/branding-agency-for-startups" as const },
  { label: "Hospitality", to: "/industries/hospitality-branding-agency" as const },
  { label: "Construction & Real Estate", to: "/industries/construction-branding-agency" as const },
  { label: "Fashion", to: "/industries/fashion-branding-agency" as const },
];

const companyLinks = [
  { label: "Work", to: "/work" as const },
  { label: "About Cravent", to: "/about" as const },
  { label: "Insights", to: "/insights" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E8EDFF]/12 bg-[#05121F] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Conversion Strip — Relay-inspired dark architectural header */}
        <div className="grid gap-8 border-b border-[#E8EDFF]/12 py-16 md:grid-cols-[1.3fr_auto] md:items-end lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
              Start a Conversation
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Questions, or a new project?
              <br />
              <span className="text-[#A7B2F3]">Let&apos;s build what comes next.</span>
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#E8EDFF]/80">
              <a
                href="mailto:info@cravent.in"
                className="inline-flex min-h-[44px] items-center border-b border-[#A7B2F3]/40 pb-0.5 transition-colors hover:border-white hover:text-white lg:min-h-0"
              >
                info@cravent.in
              </a>
              <a
                href="tel:+918778345901"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-white lg:min-h-0"
              >
                +91 87783 45901
              </a>
              <a
                href="https://wa.me/918778345901?text=Hello%20Cravent"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 text-[#A7B2F3] transition-colors hover:text-white lg:min-h-0"
              >
                <span>WhatsApp</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <Link
              to="/contact"
              className="btn-glass-sweep inline-flex items-center gap-3 bg-[#004CE0] px-7 py-4 text-sm font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#111B4B] border border-[#A7B2F3]/25"
            >
              <span className="relative z-10">Book a Growth Audit</span>
              <ArrowUpRight className="relative z-10 h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Middle Architectural Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-block">
              <img
                src="/cravent-logo-2-312w.png"
                alt="Cravent"
                width={312}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#E8EDFF]/70">
              Branding, digital marketing, strategy, and technology agency in Puducherry—partnering
              with ambitious businesses to turn clarity into measurable growth.
            </p>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-[#A7B2F3]">
              Puducherry, India
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
              Services
            </p>
            <ul className="mt-4 space-y-0.5 lg:mt-5 lg:space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#E8EDFF]/75 transition-colors hover:text-white lg:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
              Industries
            </p>
            <ul className="mt-4 space-y-0.5 lg:mt-5 lg:space-y-3">
              {industryLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#E8EDFF]/75 transition-colors hover:text-white lg:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
              Company
            </p>
            <ul className="mt-4 space-y-0.5 lg:mt-5 lg:space-y-3">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#E8EDFF]/75 transition-colors hover:text-white lg:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Hairline */}
        <div className="flex flex-col gap-4 border-t border-[#E8EDFF]/12 py-7 text-xs text-[#E8EDFF]/55 sm:flex-row sm:items-center sm:justify-between">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Cravent. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-white lg:min-h-0"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-white lg:min-h-0"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
