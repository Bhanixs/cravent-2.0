import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { serviceSections, services, servicesHeading, work, type WorkItem } from "@/content/cravent";
import { cn } from "@/lib/utils";

import imgBranding from "@/assets/showcase/branding-hero.jpg";
import imgMarketing from "@/assets/showcase/marketing-hero.jpg";
import imgStrategy from "@/assets/showcase/strategy-hero.jpg";
import imgTechnology from "@/assets/showcase/technology-hero.jpg";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ServiceRoutePath =
  | "/services/branding-design"
  | "/services/marketing-growth"
  | "/services/business-strategy"
  | "/services/technology-solutions";

interface DisciplineMeta {
  to: ServiceRoutePath;
  domain: WorkItem["domain"];
  image: string;
  imageAlt: string;
  shortTitle: string;
}

const DISCIPLINE_META: readonly DisciplineMeta[] = [
  {
    to: "/services/branding-design",
    domain: "Branding",
    image: imgBranding,
    imageAlt: "Cravent branding and design studio print proofs, typography, and packaging showcase",
    shortTitle: "Branding & Design",
  },
  {
    to: "/services/marketing-growth",
    domain: "Marketing",
    image: imgMarketing,
    imageAlt: "Cravent marketing and campaign production studio with storyboards and cinema set",
    shortTitle: "Marketing & Growth",
  },
  {
    to: "/services/business-strategy",
    domain: "Business Development",
    image: imgStrategy,
    imageAlt: "Cravent business strategy and market planning architectural boardroom",
    shortTitle: "Business Strategy",
  },
  {
    to: "/services/technology-solutions",
    domain: "Technology",
    image: imgTechnology,
    imageAlt:
      "Cravent digital and technology studio desk with web application and mobile interfaces",
    shortTitle: "Technology Solutions",
  },
];

export function ServicesHubPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const currentService = services[activeIdx] ?? services[0]!;
  const currentSection = serviceSections[activeIdx] ?? serviceSections[0]!;
  const currentMeta = DISCIPLINE_META[activeIdx] ?? DISCIPLINE_META[0]!;
  const currentWorkCount = work.filter((item) => item.domain === currentMeta.domain).length;

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown"|| e.key === "ArrowRight") {
      nextIdx = (idx + 1) % services.length;
    } else if (e.key === "ArrowUp"|| e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + services.length) % services.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = services.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
      {/* 1. EDITORIAL SPLIT HERO — Positioning Left + Direct 4-Discipline Architectural Mosaic Right */}
      <section
        aria-labelledby="services-hero-heading"
        className="relative overflow-x-clip bg-[#F0F0F0] text-[#05121F] transition-colors duration-300 lg:flex lg:min-h-[100svh] lg:max-h-[960px] lg:flex-col lg:justify-center"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-14 pt-[118px] sm:px-8 sm:pb-16 sm:pt-[120px] lg:px-12 lg:pb-12 lg:pt-[96px]">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Verified Positioning Column */}
            <div className="flex flex-col lg:col-span-5">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-2 text-xs font-medium"
              >
                <Link
                  to="/"
                  className="text-[#05121F]/62 transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  Home
                </Link>
                <span aria-hidden="true"className="text-[#05121F]/35">
                  /
                </span>
                <span className="text-[#004CE0]">Services</span>
              </nav>

              <h1
                id="services-hero-heading"
                className="font-display text-[clamp(2.35rem,4.6vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#05121F] text-balance"
              >
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? { y: "0%"} : { y: "100%"}}
                    animate={{ y: "0%"}}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.65,
                      delay: 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    One partner for your{""}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-[0.18em] -mb-[0.14em]">
                  <motion.span
                    className="block text-[#004CE0]"
                    initial={prefersReducedMotion ? { y: "0%"} : { y: "100%"}}
                    animate={{ y: "0%"}}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.65,
                      delay: 0.14,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    next stage of growth.
                  </motion.span>
                </span>
              </h1>

              <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#05121F]/76">
                {servicesHeading.lead} Based in Puducherry, we deliver branding, digital marketing,
                website development and business strategy for clients across India.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="btn-glass-sweep inline-flex min-h-[48px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-6 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                >
                  <span className="relative z-10">Book a Growth Audit</span>
                  <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                </Link>

                <a
                  href="#services-disciplines"
                  className="group inline-flex min-h-[48px] touch-manipulation items-center gap-1.5 px-1 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                >
                  <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                    Explore Disciplines
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              <div className="mt-9 grid grid-cols-3 gap-6 border-t border-[#05121F]/14 pt-5">
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums text-[#05121F]">
                    0{services.length}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#05121F]/65">
                    Disciplines
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums text-[#004CE0]">
                    {serviceSections.reduce((acc, s) => acc + s.items.length, 0)}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#05121F]/65">
                    Core services
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums text-[#05121F]">
                    {work.length}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#05121F]/65">
                    Case studies
                  </span>
                </div>
              </div>
            </div>

            {/* Right: 2×2 Direct Clickable Discipline Mosaic (Every Tile Opens Its Dedicated Service Page) */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((service, idx) => {
                  const meta = DISCIPLINE_META[idx]!;
                  const section = serviceSections[idx]!;
                  return (
                    <Link
                      key={service.num}
                      to={meta.to}
                      className="group flex flex-col overflow-hidden border border-[#05121F]/14 bg-white transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-[#004CE0] hover:shadow-[0_18px_36px_-22px_rgba(0,76,224,0.28)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#05121F]/10 bg-[#05121F]">
                        <img
                          src={meta.image}
                          alt={meta.imageAlt}
                          width={1376}
                          height={774}
                          fetchPriority={idx < 2 ? "high": "auto"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-3 top-3 bg-[#05121F]/92 px-2 py-0.5 font-display text-[11px] font-semibold tabular-nums text-white">
                          {service.num}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="font-display text-base font-bold leading-snug tracking-[-0.02em] text-[#05121F] transition-colors group-hover:text-[#004CE0]">
                            {service.title}
                          </h2>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#05121F]/40 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#004CE0]"
                          />
                        </div>
                        <p className="mt-1.5 text-xs font-medium text-[#05121F]/62">
                          {section.heading} · {section.items.length} capabilities
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE DISCIPLINE EXPLORER — Single-Viewport Dark Studio Workspace */}
      <section
        id="services-disciplines"
        aria-labelledby="services-explorer-heading"
        className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#E8EDFF]/14 bg-[#05121F] text-white lg:flex lg:h-[100svh] lg:min-h-[680px] lg:max-h-[920px] lg:flex-col"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pb-12 pt-[92px] sm:px-8 sm:pb-10 lg:min-h-0 lg:px-12 lg:pb-8 lg:pt-[92px] [@media(max-height:780px)]:lg:pb-5 [@media(max-height:780px)]:lg:pt-[84px]">
          <div className="flex flex-col gap-2.5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 lg:shrink-0 lg:pb-5 [@media(max-height:780px)]:lg:pb-3.5">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                Discipline Navigator
              </p>
              <h2
                id="services-explorer-heading"
                className="mt-2 font-display text-[clamp(1.65rem,3vw,2.7rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance"
              >
                Connected Growth <span className="text-[#A7B2F3]">Disciplines.</span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 self-start text-sm font-medium text-[#A7B2F3] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05121F] sm:self-end"
            >
              <span className="border-b border-[#A7B2F3]/40 pb-0.5 transition-colors duration-200 group-hover:border-white">
                Explore All Work
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="flex flex-1 flex-col border border-[#E8EDFF]/14 bg-[#05121F] lg:grid lg:min-h-0 lg:grid-cols-12">
            {/* Left Vertical Discipline Selector */}
            <div
              role="tablist"
              aria-label="Cravent service disciplines"
              className="grid shrink-0 grid-cols-2 border-b border-[#E8EDFF]/14 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-4 lg:border-b-0 lg:border-r"
            >
              {services.map((service, idx) => {
                const isSelected = activeIdx === idx;
                const meta = DISCIPLINE_META[idx]!;
                const section = serviceSections[idx]!;
                return (
                  <button
                    key={service.num}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`services-tab-${section.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`services-panel-${section.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={cn(
                      "group relative flex min-h-[56px] cursor-pointer touch-manipulation items-center justify-between gap-3 px-4 py-3 text-left transition-[color,transform] duration-150 ease-out active:scale-[0.985] focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A7B2F3] lg:px-6 lg:py-4",
                      idx % 2 === 0 && "border-r border-[#E8EDFF]/14 sm:border-r-0",
                      idx < 2 && "border-b border-[#E8EDFF]/14 sm:border-b-0",
                      idx < 3 && "sm:border-r sm:border-[#E8EDFF]/14 lg:border-b lg:border-r-0",
                      isSelected
                        ? "text-white"
                        : "text-[#E8EDFF]/72 hover:bg-[#111B4B]/45 hover:text-white",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="services-hub-tab-surface"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", duration: 0.28, bounce: 0.05 }
                        }
                        className="pointer-events-none absolute inset-0 z-0 bg-[#111B4B]"
                      />
                    )}

                    <div className="relative z-10 flex min-w-0 flex-1 items-baseline gap-2.5 lg:items-start lg:gap-3.5">
                      <span
                        className={cn(
                          "shrink-0 text-xs font-semibold tabular-nums tracking-[0.08em] lg:pt-0.5",
                          isSelected
                            ? "text-[#A7B2F3]"
                            : "text-[#E8EDFF]/60 group-hover:text-[#A7B2F3]",
                        )}
                      >
                        {service.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block font-display text-sm font-semibold leading-tight tracking-[-0.015em] lg:text-base xl:text-[17px]">
                          <span className="lg:hidden">{meta.shortTitle}</span>
                          <span className="hidden lg:inline">{service.title}</span>
                        </span>
                        <span
                          className={cn(
                            "mt-1 hidden truncate text-xs leading-snug lg:block [@media(max-height:760px)]:lg:hidden",
                            isSelected ? "text-[#E8EDFF]/82": "text-[#E8EDFF]/62",
                          )}
                        >
                          {section.heading}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "relative z-10 hidden h-4 w-4 shrink-0 transition-[transform,color] duration-200 ease-out lg:block",
                        isSelected
                          ? "translate-x-0 text-[#A7B2F3]"
                          : "-translate-x-1 text-[#E8EDFF]/40 group-hover:translate-x-0 group-hover:text-[#A7B2F3]",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Discipline Workspace */}
            <div
              id={`services-panel-${currentSection.id}`}
              role="tabpanel"
              aria-labelledby={`services-tab-${currentSection.id}`}
              className="flex flex-1 flex-col lg:col-span-8 lg:min-h-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8EDFF]/14 bg-[#05121F] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-auto lg:min-h-0 lg:flex-1">
                {DISCIPLINE_META.map((meta, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <img
                      key={meta.to}
                      src={meta.image}
                      alt={meta.imageAlt}
                      width={1376}
                      height={774}
                      loading={idx === 0 ? "eager": "lazy"}
                      decoding="async"
                      aria-hidden={!isCurrent}
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform]",
                        isCurrent
                          ? "z-10 scale-100 opacity-100"
                          : "pointer-events-none z-0 scale-[1.03] opacity-0",
                      )}
                    />
                  );
                })}
              </div>

              <div className="shrink-0 bg-[#111B4B]/40 p-5 sm:p-6 lg:px-8 lg:py-5 xl:px-9 xl:py-6 [@media(max-height:780px)]:lg:py-4">
                <AnimatePresence mode="wait"initial={false}>
                  <motion.div
                    key={currentSection.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.2,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="flex flex-col gap-4 [@media(max-height:780px)]:lg:gap-3"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-white sm:text-2xl [@media(max-height:780px)]:lg:text-xl">
                          {currentSection.heading}
                        </h3>
                        <span className="shrink-0 text-xs font-semibold tabular-nums tracking-[0.12em] text-[#A7B2F3]">
                          {currentService.num} / 04
                        </span>
                      </div>
                      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#E8EDFF]/82">
                        {currentSection.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {currentService.points.slice(0, 6).map((point) => (
                        <span
                          key={point}
                          className="border border-[#E8EDFF]/18 bg-[#05121F]/70 px-2.5 py-1 text-xs font-medium text-[#E8EDFF]/88"
                        >
                          {point}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EDFF]/14 pt-4">
                      <Link
                        to="/work"
                        search={{ domain: currentMeta.domain }}
                        className="group inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 text-xs font-medium text-[#A7B2F3] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3]"
                      >
                        <span className="border-b border-[#A7B2F3]/40 pb-0.5 group-hover:border-white">
                          View {currentWorkCount} {currentMeta.domain} projects
                        </span>
                        <ArrowUpRight aria-hidden="true"className="h-3.5 w-3.5"/>
                      </Link>

                      <Link
                        to={currentMeta.to}
                        className="btn-glass-sweep inline-flex min-h-[44px] touch-manipulation items-center gap-2 bg-[#004CE0] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3]"
                      >
                        <span className="relative z-10">Explore {currentMeta.shortTitle}</span>
                        <ArrowUpRight aria-hidden="true"className="relative z-10 h-3.5 w-3.5"/>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE CAPABILITIES DIRECTORY — Single-Viewport 4-Column Architectural Ledger */}
      <section
        id="services-matrix"
        aria-labelledby="services-matrix-heading"
        className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#05121F]/12 bg-white text-[#05121F] lg:flex lg:h-[100svh] lg:min-h-[660px] lg:max-h-[880px] lg:flex-col"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 py-14 sm:px-8 sm:py-16 lg:min-h-0 lg:px-12 lg:pb-7 lg:pt-[86px] [@media(max-height:780px)]:lg:pb-4 [@media(max-height:780px)]:lg:pt-[78px]">
          <div className="flex shrink-0 flex-col gap-2 pb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 lg:pb-4 [@media(max-height:780px)]:lg:pb-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                Full Scope Directory
              </p>
              <h2
                id="services-matrix-heading"
                className="mt-1.5 font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#05121F] text-balance"
              >
                Every discipline,{""}
                <span className="text-[#004CE0]">under one roof.</span>
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-5 self-start sm:self-end">
              <span className="hidden text-xs font-medium tabular-nums text-[#05121F]/55 md:inline">
                {serviceSections.reduce((acc, s) => acc + s.items.length, 0)} capabilities · 04
                disciplines
              </span>

              <Link
                to="/industries"
                className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
              >
                <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                  Explore Industries
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 border border-[#05121F]/14 bg-white sm:grid-cols-2 lg:min-h-0 lg:grid-cols-4 lg:grid-rows-[auto_1fr_auto]">
            {serviceSections.map((section, idx) => {
              const meta = DISCIPLINE_META[idx]!;
              return (
                <div
                  key={section.id}
                  className={cn(
                    "group/col relative flex flex-col lg:row-span-3 lg:grid lg:grid-rows-subgrid",
                    idx < 3 &&
                      "border-b border-[#05121F]/14 lg:border-b-0 lg:border-r",
                    idx % 2 === 0 &&
                      "sm:border-r sm:border-[#05121F]/14",
                    idx === 1 && "sm:border-r-0 lg:border-r",
                    idx >= 2 && "sm:border-b-0",
                  )}
                >
                  {/* Quiet Top Cobalt Accent Rule on Hover / Focus */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-[#004CE0] transition-transform duration-200 ease-out group-hover/col:scale-x-100 group-focus-within/col:scale-x-100"
                  />

                  {/* Row 1: Column Header */}
                  <div className="border-b border-[#05121F]/12 bg-[#F0F0F0]/55 px-4 py-3 xl:px-5 xl:py-3.5 [@media(max-height:780px)]:lg:py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold tabular-nums tracking-[0.12em] text-[#004CE0]">
                        {section.num}
                      </span>
                      <span className="text-[11px] font-medium tabular-nums text-[#05121F]/55">
                        {section.items.length} capabilities
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-[15px] font-bold leading-snug tracking-[-0.02em] text-[#05121F] transition-colors duration-200 group-hover/col:text-[#004CE0] xl:text-base">
                      <Link
                        to={meta.to}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                      >
                        {section.discipline}
                      </Link>
                    </h3>

                    <p className="mt-0.5 text-xs text-[#05121F]/66">
                      {section.heading}
                    </p>
                  </div>

                  {/* Row 2: Compact Vertical Capability Ledger */}
                  <ul
                    aria-label={`${section.discipline} capabilities`}
                    className="flex flex-col divide-y divide-[#05121F]/[0.07] px-4 py-1.5 lg:min-h-0 xl:px-5"
                  >
                    {section.items.map((item, itemIdx) => (
                      <li key={item}>
                        <Link
                          to={meta.to}
                          className="group/item flex min-h-[44px] touch-manipulation items-center justify-between gap-2 py-[5px] text-[12.5px] font-medium leading-[1.3] text-[#05121F]/82 transition-colors duration-150 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] lg:min-h-0 xl:py-[6px] xl:text-[13px] [@media(max-height:780px)]:lg:py-[3.5px] [@media(min-height:860px)]:lg:py-[7.5px]"
                        >
                          <span className="flex min-w-0 items-baseline gap-2">
                            <span className="shrink-0 font-display text-[10px] font-semibold tabular-nums text-[#05121F]/40">
                              {String(itemIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="truncate">{item}</span>
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0 -translate-x-1 text-[#004CE0] opacity-0 transition-[opacity,transform] duration-150 ease-out group-hover/item:translate-x-0 group-hover/item:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Row 3: Full-Width Footer CTA Bar */}
                  <Link
                    to={meta.to}
                    className="group/cta flex min-h-[42px] touch-manipulation items-center justify-between border-t border-[#05121F]/12 bg-[#F0F0F0]/35 px-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#111B4B] transition-[background-color,color,transform] duration-150 ease-out hover:bg-[#004CE0] hover:text-white active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] xl:px-5"
                  >
                    <span>Explore {meta.shortTitle}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                    />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CONTACT BAND — Exact Verified Copy from Contact.tsx */}
      <section
        id="contact"
        aria-labelledby="services-cta-heading"
        className="relative border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="services-cta-heading"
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
                  to="/work"
                  className="inline-flex min-h-[48px] touch-manipulation items-center gap-2 border border-[#05121F]/20 bg-[#F0F0F0] px-7 py-3.5 text-sm font-medium text-[#05121F] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#004CE0] hover:bg-[#E8EDFF] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  <span>Explore Work</span>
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
