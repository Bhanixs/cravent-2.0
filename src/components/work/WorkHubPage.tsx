import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";
import { work } from "@/content/cravent";
import type { WorkCategory } from "@/components/sections/Work";
import { cn } from "@/lib/utils";
import { CraventWorkPrismCanvas } from "./CraventWorkPrismCanvas";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FilterKey = "All"| WorkCategory;

interface DomainCollection {
  num: string;
  domain: WorkCategory;
  shortLabel: string;
  tagline: string;
  description: string;
}

const DOMAIN_COLLECTIONS: readonly DomainCollection[] = [
  {
    num: "01",
    domain: "Branding",
    shortLabel: "Branding",
    tagline: "Identity systems & brand books.",
    description:
      "Explore verified brand books, visual identities, and corporate design languages crafted for market distinction.",
  },
  {
    num: "02",
    domain: "Marketing",
    shortLabel: "Marketing",
    tagline: "Performance media & growth engines.",
    description:
      "Explore performance acquisition systems, social momentum campaigns, and full-funnel growth engines.",
  },
  {
    num: "03",
    domain: "Business Development",
    shortLabel: "Business Dev",
    tagline: "GTM roadmaps & commercial strategy.",
    description:
      "Explore institutional expansion roadmaps, investor pitch architectures, and commercial partnership strategies.",
  },
  {
    num: "04",
    domain: "Technology",
    shortLabel: "Technology",
    tagline: "Web platforms & digital ecosystems.",
    description:
      "Explore modern digital platforms, interactive web experiences, and scalable cloud architectures.",
  },
];

const FILTER_OPTIONS: readonly { key: FilterKey; label: string }[] = [
  { key: "All", label: "All"},
  { key: "Branding", label: "Branding"},
  { key: "Marketing", label: "Marketing"},
  { key: "Business Development", label: "Business Dev"},
  { key: "Technology", label: "Technology"},
];

const PROJECT_LOGO_MAP: Record<string, string> = {
  arkisan: "/assets/logos/arkisan.png",
  cravent: "/assets/logos/cravent.png",
  divyam: "/assets/logos/divyam.png",
  erthaloka: "/assets/logos/erthaloka.png",
  "honey pop": "/assets/logos/Honey Pop.png",
  jeevarasai: "/assets/logos/jeevarasi.png",
  jeevarasi: "/assets/logos/jeevarasi.png",
  "kh international": "/assets/logos/KH International.png",
  "lycée français international": "/assets/logos/lycee franchis.png",
  "lycee francais international": "/assets/logos/lycee franchis.png",
  "lycee francais": "/assets/logos/lycee franchis.png",
  "travellers tribe": "/assets/logos/travellers triibe.png",
  "travellers triibe": "/assets/logos/travellers triibe.png",
  valonk: "/assets/logos/valonk.png",
  vivium: "/assets/logos/vivium.png",
  sparc: "/assets/logos/sparc.png",
  vedashrama: "/assets/logos/vedhasramam.png",
  xplored: "/assets/logos/xplored.png",
  "akshara vidyaashram": "/assets/logos/akshara_vidyaashram.png",
  mofra: "/assets/logos/mofra.png",
};

function getProjectLogo(projectName: string): string | undefined {
  const norm = projectName.toLowerCase().trim();
  if (PROJECT_LOGO_MAP[norm]) return PROJECT_LOGO_MAP[norm];
  for (const [key, path] of Object.entries(PROJECT_LOGO_MAP)) {
    if (norm.includes(key) || key.includes(norm)) {
      return path;
    }
  }
  return undefined;
}

const UNIQUE_BRAND_COUNT = new Set(work.map((w) => w.name)).size;

export function WorkHubPage({
  initialCategory,
}: {
  initialCategory?: WorkCategory | undefined;
}) {
  const [filter, setFilter] = useState<FilterKey>(initialCategory ?? "Branding");
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (initialCategory) {
      setFilter(initialCategory);
    }
  }, [initialCategory]);

  const filteredItems =
    filter === "All"? work : work.filter((item) => item.domain === filter);

  const activeCollection =
    filter === "All"
      ? undefined
      : DOMAIN_COLLECTIONS.find((c) => c.domain === filter);

  return (
    <div className="bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
      {/* 1. ATMOSPHERIC WEBGL PRISM HERO — Airy Editorial Typography Over Refractive Cobalt Light Field */}
      <section
        aria-labelledby="work-hero-heading"
        className="relative isolate flex min-h-[100svh] max-h-[960px] flex-col justify-between overflow-hidden bg-[#F0F0F0] text-[#05121F] transition-colors duration-300"
      >
        <CraventWorkPrismCanvas reducedMotion={prefersReducedMotion} />

        {/* Subtle Left Reading Scrim for Guaranteed Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(240,240,240,0.76) 0%, rgba(240,240,240,0.36) 48%, rgba(240,240,240,0) 78%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-10 pt-[116px] sm:px-8 sm:pt-[124px] lg:px-12 lg:pb-12 lg:pt-[120px]">
          <div className="max-w-4xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex items-center gap-2 text-xs font-medium"
            >
              <Link
                to="/"
                className="text-[#05121F]/68 transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
              >
                Home
              </Link>
              <span aria-hidden="true"className="text-[#05121F]/35">
                /
              </span>
              <span className="text-[#004CE0]">Work</span>
            </nav>

            <h1
              id="work-hero-heading"
              className="font-display text-[clamp(2.5rem,5.8vw,5.15rem)] font-bold leading-[1.04] tracking-[-0.04em] text-[#05121F] text-balance"
            >
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? { y: "0%"} : { y: "100%"}}
                  animate={{ y: "0%"}}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.72,
                    delay: 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  Work that connects
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.18em] -mb-[0.14em]">
                <motion.span
                  className="block text-[#004CE0]"
                  initial={prefersReducedMotion ? { y: "0%"} : { y: "100%"}}
                  animate={{ y: "0%"}}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.72,
                    delay: 0.14,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  ideas to outcomes.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: 0.24,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-7 max-w-[54ch] text-base leading-relaxed text-[#05121F]/80 sm:text-lg"
            >
              Brand systems, performance marketing engines, business development strategies, and
              robust digital platforms built for organisations leading their markets.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: 0.32,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <Link
                to="/contact"
                className="btn-glass-sweep inline-flex min-h-[48px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-7 py-3.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
              >
                <span className="relative z-10">Start a Project</span>
                <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
              </Link>

              <a
                href="#work-portfolio"
                className="group inline-flex min-h-[48px] touch-manipulation items-center gap-1.5 px-1 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
              >
                <span className="border-b border-[#111B4B]/40 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                  Explore Showcases
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Verified Portfolio Horizon Bar */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-7 sm:px-8 lg:px-12 lg:pb-9">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-[#05121F]/14 pt-5 text-xs font-medium text-[#05121F]/68">
            <span className="tabular-nums">{work.length} Verified Showcases</span>
            <span className="hidden sm:inline">
              {UNIQUE_BRAND_COUNT} Partner Brands · Brand Books, Growth Engines &amp; Web Platforms
            </span>
            <span>Puducherry, India</span>
          </div>
        </div>
      </section>

      {/* 2. COMPLETE PORTFOLIO ARCHIVE — Sharp Architectural Grid With Filter Bar */}
      <section
        id="work-portfolio"
        aria-labelledby="work-portfolio-heading"
        className="relative scroll-mt-[72px] border-t border-[#05121F]/12 bg-white text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
            <div className="min-w-0 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                Portfolio Archive
              </p>
              <h2
                id="work-portfolio-heading"
                className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#05121F] text-balance"
              >
                {filter === "All"? "All": filter}{""}
                <span className="text-[#004CE0]">Showcases.</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#05121F]/72 sm:text-[15px]">
                {activeCollection
                  ? activeCollection.description
                  : "Browse the complete archive across brand systems, performance marketing, commercial strategy, and web platforms."}
              </p>
            </div>

            {/* Sharp Architectural Segmented Filter Bar */}
            <div
              role="group"
              aria-label="Filter portfolio by discipline"
              className="flex flex-wrap border border-[#05121F]/16 bg-[#F0F0F0]/60 lg:shrink-0"
            >
              {FILTER_OPTIONS.map((option, idx) => {
                const isActive = filter === option.key;
                const count =
                  option.key === "All"
                    ? work.length
                    : work.filter((item) => item.domain === option.key).length;
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(option.key)}
                    className={cn(
                      "inline-flex min-h-[44px] flex-1 cursor-pointer touch-manipulation items-center justify-center gap-2 whitespace-nowrap px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.09em] transition-[background-color,color] duration-150 ease-out focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] sm:flex-initial sm:px-4",
                      idx < FILTER_OPTIONS.length - 1 &&
                        "border-r border-[#05121F]/12",
                      isActive
                        ? "bg-[#004CE0] text-white"
                        : "text-[#05121F]/74 hover:bg-[#E8EDFF] hover:text-[#004CE0]",
                    )}
                  >
                    <span>{option.label}</span>
                    <span
                      className={cn(
                        "font-display text-[11px] font-bold tabular-nums",
                        isActive ? "text-white/80": "text-[#05121F]/45",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait"initial={false}>
            <motion.div
              key={filter}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: EASE_OUT_EXPO,
              }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredItems.map((item, idx) => {
                const logoUrl = getProjectLogo(item.name);
                const primaryScope = item.scope.split("·")[0]?.trim() || item.scope;

                return (
                  <Link
                    key={item.slug}
                    to="/work/$slug"
                    params={{ slug: item.slug }}
                    className="group relative flex flex-col overflow-hidden border border-[#05121F]/14 bg-white transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-[#004CE0] hover:shadow-[0_18px_36px_-22px_rgba(0,76,224,0.28)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                  >
                    {/* Top Logo Stage — Pure White for Consistent PNG Contrast */}
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#05121F]/10 bg-white p-6">
                      <span className="absolute left-3 top-3 z-10 font-display text-[11px] font-bold tabular-nums tracking-[0.1em] text-[#05121F]/42">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      {item.pdf ? (
                        <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 border border-[#05121F]/12 bg-[#F0F0F0]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#05121F]/70">
                          <FileText aria-hidden="true"className="h-3 w-3"/>
                          <span>Deck</span>
                        </span>
                      ) : filter === "All"? (
                        <span className="absolute right-3 top-3 z-10 border border-[#05121F]/12 bg-[#F0F0F0]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#05121F]/70">
                          {item.domain === "Business Development"? "Strategy": item.domain}
                        </span>
                      ) : null}

                      {logoUrl ? (
                        <img
                          src={logoUrl}
                          alt={`${item.name} logo`}
                          loading="lazy"
                          decoding="async"
                          className="max-h-[64%] max-w-[68%] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06]"
                        />
                      ) : (
                        <span className="font-display text-lg font-bold tracking-tight text-[#05121F]/55">
                          {item.name}
                        </span>
                      )}
                    </div>

                    {/* Bottom Dossier Panel */}
                    <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#004CE0] transition-transform duration-200 ease-out group-hover:scale-x-100"
                      />

                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="min-w-0 truncate font-display text-base font-bold leading-snug tracking-[-0.02em] text-[#05121F] transition-colors duration-200 group-hover:text-[#004CE0]">
                            {item.name}
                          </h3>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#05121F]/35 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#004CE0]"
                          />
                        </div>
                        <p className="mt-1 truncate text-xs text-[#05121F]/62">
                          {item.industry}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#05121F]/10 pt-3">
                        <span className="min-w-0 truncate text-[11px] font-medium text-[#05121F]/54">
                          {primaryScope}
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111B4B] transition-colors duration-150 group-hover:text-[#004CE0]">
                          Open Showcase
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. CLOSING CONTACT BAND — Exact Verified Copy from Contact.tsx */}
      <section
        id="contact"
        aria-labelledby="work-cta-heading"
        className="relative border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="work-cta-heading"
                className="font-display text-[clamp(1.9rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.038em] text-[#05121F] text-balance"
              >
                Ready to build{""}
                <span className="text-[#004CE0]">what comes next?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#05121F]/76">
                Tell us what you are building, where you are stuck, and what growth would look like
                for your business.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/contact"
                  className="btn-glass-sweep inline-flex min-h-[48px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-7 py-3.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <span className="relative z-10">Start a Conversation</span>
                  <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                </Link>

                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] touch-manipulation items-center gap-2 border border-[#05121F]/20 bg-[#F0F0F0] px-7 py-3.5 text-sm font-medium text-[#05121F] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#004CE0] hover:bg-[#E8EDFF] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  <span>Explore Services</span>
                </Link>
              </div>

              <p className="mt-10 flex flex-col items-center justify-center gap-y-1 border-t border-[#05121F]/12 pt-6 text-xs font-medium tracking-[0.06em] text-[#05121F]/62 sm:flex-row sm:gap-x-3">
                <span>Puducherry, India</span>
                <span aria-hidden="true"className="hidden sm:inline">·</span>
                <a href="mailto:info@cravent.in"className="inline-flex min-h-[44px] items-center hover:text-[#004CE0] sm:min-h-0">info@cravent.in</a>
                <span aria-hidden="true"className="hidden sm:inline">·</span>
                <a href="tel:+918778345901"className="inline-flex min-h-[44px] items-center hover:text-[#004CE0] sm:min-h-0">+91 87783 45901</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
