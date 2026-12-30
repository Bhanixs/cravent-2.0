import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { industries, work } from "@/content/cravent";
import { cn } from "@/lib/utils";

import imgStartups from "@/assets/showcase/industry-startups.jpg";
import imgRealEstate from "@/assets/showcase/industry-realestate.jpg";
import imgFashion from "@/assets/showcase/industry-fashion.jpg";
import imgHospitality from "@/assets/showcase/industry-hospitality.jpg";
import imgEducation from "@/assets/showcase/industry-education.jpg";
import imgSustainability from "@/assets/showcase/industry-sustainability.jpg";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type SectorRoutePath =
  | "/branding-agency-for-startups"
  | "/marketing-agency-startups"
  | "/web-app-development-startups"
  | "/industries/construction-branding-agency"
  | "/marketing-agency-construction-architecture"
  | "/web-app-development-construction-architecture"
  | "/industries/fashion-branding-agency"
  | "/marketing-agency-fashion"
  | "/web-app-development-fashion"
  | "/industries/hospitality-branding-agency"
  | "/marketing-agency-hospitality"
  | "/web-app-development-hospitality"
  | "/work"
  | "/contact";

interface PlaybookLink {
  label: string;
  to: SectorRoutePath;
}

interface SectorConfig {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  body: string;
  image: string;
  imageAlt: string;
  primaryTo: SectorRoutePath;
  playbooks: readonly PlaybookLink[];
  tags: readonly string[];
  partners: readonly string[];
}

const SECTORS: readonly SectorConfig[] = [
  {
    id: "startups",
    num: "01",
    title: "Startups & Founders",
    shortTitle: "Startups",
    tagline: "Positioning, identity & launch systems.",
    body: "A branding agency for startups: positioning, identity, pitch material, website and launch marketing, built to your stage by senior people.",
    image: imgStartups,
    imageAlt:
      "Two startup founders reviewing product wireframes and brand systems at an oak studio table in morning daylight",
    primaryTo: "/branding-agency-for-startups",
    playbooks: [
      { label: "Branding", to: "/branding-agency-for-startups"},
      { label: "Marketing", to: "/marketing-agency-startups"},
      { label: "Web & App", to: "/web-app-development-startups"},
    ],
    tags: ["Brand Foundations", "Pitch Architecture", "Launch Websites", "Growth Marketing"],
    partners: ["Honey Pop", "Erthaloka", "MOFRA"],
  },
  {
    id: "construction-real-estate",
    num: "02",
    title: industries[0]!.name,
    shortTitle: "Real Estate",
    tagline: "Trust, 3D visualization & high-intent leads.",
    body: industries[0]!.body,
    image: imgRealEstate,
    imageAlt:
      "Contemporary board-formed concrete, warm teak timber, and glass residence overlooking a calm reflecting court",
    primaryTo: "/industries/construction-branding-agency",
    playbooks: [
      { label: "Branding", to: "/industries/construction-branding-agency"},
      { label: "Marketing", to: "/marketing-agency-construction-architecture"},
      { label: "Web & App", to: "/web-app-development-construction-architecture"},
    ],
    tags: ["Architectural Systems", "3D Visualization", "Investor Decks", "Sales Infrastructure"],
    partners: ["Arkisan", "Divyam"],
  },
  {
    id: "fashion-lifestyle",
    num: "03",
    title: industries[1]!.name,
    shortTitle: "Fashion",
    tagline: "Distinctive identities & digital storefronts.",
    body: industries[1]!.body,
    image: imgFashion,
    imageAlt:
      "Minimalist travertine fashion atelier showing tailored ivory, charcoal, and cobalt-blue garments with linen swatches",
    primaryTo: "/industries/fashion-branding-agency",
    playbooks: [
      { label: "Branding", to: "/industries/fashion-branding-agency"},
      { label: "Marketing", to: "/marketing-agency-fashion"},
      { label: "Web & App", to: "/web-app-development-fashion"},
    ],
    tags: ["Distinctive Identity", "Digital Storefronts", "Influencer Media", "Campaign Production"],
    partners: ["Valonk", "Vivium"],
  },
  {
    id: "hospitality-travel",
    num: "04",
    title: industries[2]!.name,
    shortTitle: "Hospitality",
    tagline: "Destination positioning & booking journeys.",
    body: industries[2]!.body,
    image: imgHospitality,
    imageAlt:
      "Sunlit coastal boutique luxury resort terrace with natural limestone infinity plunge pool overlooking the ocean horizon",
    primaryTo: "/industries/hospitality-branding-agency",
    playbooks: [
      { label: "Branding", to: "/industries/hospitality-branding-agency"},
      { label: "Marketing", to: "/marketing-agency-hospitality"},
      { label: "Web & App", to: "/web-app-development-hospitality"},
    ],
    tags: ["Destination Positioning", "Booking Systems", "Experience Content", "Guest Journey"],
    partners: ["Travellers Tribe", "Vedashrama"],
  },
  {
    id: "education",
    num: "05",
    title: industries[3]!.name,
    shortTitle: "Education",
    tagline: "Institutional clarity & admissions marketing.",
    body: industries[3]!.body,
    image: imgEducation,
    imageAlt:
      "Sun-drenched architectural university library and tiered oak learning commons with students studying in natural daylight",
    primaryTo: "/work",
    playbooks: [
      { label: "Case Studies", to: "/work"},
      { label: "Book Audit", to: "/contact"},
    ],
    tags: ["Stakeholder Clarity", "Admissions Marketing", "Digital Portals", "Institutional Trust"],
    partners: ["Lycée Français International", "XplorED"],
  },
  {
    id: "sustainability-wellness",
    num: "06",
    title: industries[4]!.name,
    shortTitle: "Sustainability",
    tagline: "Impact clarity & responsible growth systems.",
    body: industries[4]!.body,
    image: imgSustainability,
    imageAlt:
      "Contemporary sustainable wellness and circular design pavilion surrounded by natural stone, timber, and daylight greenery",
    primaryTo: "/work",
    playbooks: [
      { label: "Case Studies", to: "/work"},
      { label: "Book Audit", to: "/contact"},
    ],
    tags: [
      "Impact Transparency",
      "Clean Tech Storytelling",
      "Circular Brand Systems",
      "Responsible Marketing",
    ],
    partners: ["Erthaloka", "Honey Pop", "Jeevarasai"],
  },
];

const HERO_SECTORS = SECTORS.slice(0, 4);

export function IndustriesHubPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const currentSector = SECTORS[activeIdx] ?? SECTORS[0]!;

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown"|| e.key === "ArrowRight") {
      nextIdx = (idx + 1) % SECTORS.length;
    } else if (e.key === "ArrowUp"|| e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + SECTORS.length) % SECTORS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = SECTORS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
      {/* 1. EDITORIAL SPLIT HERO — Positioning Left + Direct 4-Sector Architectural Mosaic Right */}
      <section
        aria-labelledby="industries-hero-heading"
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
                <span className="text-[#004CE0]">Industries</span>
              </nav>

              <h1
                id="industries-hero-heading"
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
                    Sectors we{""}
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
                    build growth in.
                  </motion.span>
                </span>
              </h1>

              <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#05121F]/76">
                Deep market immersion across high-growth, capital-intensive, and purpose-driven
                industries. Different markets, one method: understand the business, define the
                opportunity, build the system.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="btn-glass-sweep inline-flex min-h-[48px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-6 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                >
                  <span className="relative z-10">Book a Sector Audit</span>
                  <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                </Link>

                <a
                  href="#industries-explorer"
                  className="group inline-flex min-h-[48px] touch-manipulation items-center gap-1.5 px-1 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                >
                  <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                    Explore Sectors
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
                    0{SECTORS.length}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#05121F]/65">
                    Sectors
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums text-[#004CE0]">
                    12
                  </span>
                  <span className="mt-0.5 block text-xs text-[#05121F]/65">
                    Playbooks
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

            {/* Right: 2×2 Direct Clickable Flagship Sector Mosaic */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {HERO_SECTORS.map((sector, idx) => (
                  <Link
                    key={sector.id}
                    to={sector.primaryTo}
                    className="group flex flex-col overflow-hidden border border-[#05121F]/14 bg-white transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-[#004CE0] hover:shadow-[0_18px_36px_-22px_rgba(0,76,224,0.28)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#05121F]/10 bg-[#05121F]">
                      <img
                        src={sector.image}
                        alt={sector.imageAlt}
                        width={1376}
                        height={774}
                        fetchPriority={idx < 2 ? "high": "auto"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 bg-[#05121F]/92 px-2 py-0.5 font-display text-[11px] font-semibold tabular-nums text-white">
                        {sector.num}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-display text-base font-bold leading-snug tracking-[-0.02em] text-[#05121F] transition-colors group-hover:text-[#004CE0]">
                          {sector.title}
                        </h2>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#05121F]/40 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#004CE0]"
                        />
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-[#05121F]/62">
                        {sector.tagline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SECTOR NAVIGATOR — Single-Viewport Dark Studio Workspace */}
      <section
        id="industries-explorer"
        aria-labelledby="industries-explorer-heading"
        className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#E8EDFF]/14 bg-[#05121F] text-white lg:flex lg:h-[100svh] lg:min-h-[680px] lg:max-h-[920px] lg:flex-col"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pb-12 pt-[92px] sm:px-8 sm:pb-10 lg:min-h-0 lg:px-12 lg:pb-8 lg:pt-[92px] [@media(max-height:780px)]:lg:pb-5 [@media(max-height:780px)]:lg:pt-[84px]">
          <div className="flex flex-col gap-2.5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 lg:shrink-0 lg:pb-5 [@media(max-height:780px)]:lg:pb-3.5">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                Sector Navigator
              </p>
              <h2
                id="industries-explorer-heading"
                className="mt-2 font-display text-[clamp(1.65rem,3vw,2.7rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance"
              >
                Market <span className="text-[#A7B2F3]">Specialization.</span>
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
            {/* Left Vertical 6-Sector Selector */}
            <div
              role="tablist"
              aria-label="Industries Cravent specializes in"
              className="grid shrink-0 grid-cols-2 border-b border-[#E8EDFF]/14 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-6 lg:border-b-0 lg:border-r"
            >
              {SECTORS.map((sector, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={sector.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`industries-tab-${sector.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`industries-panel-${sector.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={cn(
                      "group relative flex min-h-[52px] cursor-pointer touch-manipulation items-center justify-between gap-3 px-4 py-2.5 text-left transition-[color,transform] duration-150 ease-out active:scale-[0.985] focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A7B2F3] lg:px-6 lg:py-3",
                      idx % 2 === 0 && "border-r border-[#E8EDFF]/14 sm:border-r-0",
                      idx < 4 && "border-b border-[#E8EDFF]/14 sm:border-b-0",
                      idx < 3 && "sm:border-b sm:border-[#E8EDFF]/14",
                      idx % 3 !== 2 && "sm:border-r sm:border-[#E8EDFF]/14 lg:border-r-0",
                      idx < 5 && "lg:border-b lg:border-[#E8EDFF]/14",
                      isSelected
                        ? "text-white"
                        : "text-[#E8EDFF]/72 hover:bg-[#111B4B]/45 hover:text-white",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="industries-hub-tab-surface"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", duration: 0.28, bounce: 0.05 }
                        }
                        className="pointer-events-none absolute inset-0 z-0 bg-[#111B4B]"
                      />
                    )}

                    <div className="relative z-10 flex min-w-0 flex-1 items-baseline gap-2.5 lg:items-center lg:gap-3.5">
                      <span
                        className={cn(
                          "shrink-0 text-xs font-semibold tabular-nums tracking-[0.08em]",
                          isSelected
                            ? "text-[#A7B2F3]"
                            : "text-[#E8EDFF]/60 group-hover:text-[#A7B2F3]",
                        )}
                      >
                        {sector.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block font-display text-sm font-semibold leading-tight tracking-[-0.015em] lg:text-[15px] xl:text-base">
                          <span className="lg:hidden">{sector.shortTitle}</span>
                          <span className="hidden lg:inline">{sector.title}</span>
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 hidden truncate text-xs leading-snug lg:block [@media(max-height:780px)]:lg:hidden",
                            isSelected ? "text-[#E8EDFF]/80": "text-[#E8EDFF]/58",
                          )}
                        >
                          {sector.tagline}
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

            {/* Right Active Sector Dossier */}
            <div
              id={`industries-panel-${currentSector.id}`}
              role="tabpanel"
              aria-labelledby={`industries-tab-${currentSector.id}`}
              className="flex flex-1 flex-col lg:col-span-8 lg:min-h-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8EDFF]/14 bg-[#05121F] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-auto lg:min-h-0 lg:flex-1">
                {SECTORS.map((sector, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <img
                      key={sector.id}
                      src={sector.image}
                      alt={sector.imageAlt}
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
                    key={currentSector.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.2,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="flex flex-col gap-3.5 [@media(max-height:780px)]:lg:gap-2.5"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-white sm:text-2xl [@media(max-height:780px)]:lg:text-xl">
                          {currentSector.title}
                        </h3>
                        <span className="shrink-0 text-xs font-semibold tabular-nums tracking-[0.12em] text-[#A7B2F3]">
                          {currentSector.num} / 0{SECTORS.length}
                        </span>
                      </div>
                      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#E8EDFF]/82">
                        {currentSector.body}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {currentSector.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#E8EDFF]/18 bg-[#05121F]/70 px-2.5 py-1 text-xs font-medium text-[#E8EDFF]/88"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#E8EDFF]/12 pt-3 text-xs">
                      <span className="font-semibold uppercase tracking-[0.12em] text-[#E8EDFF]/55">
                        Selected work
                      </span>
                      {currentSector.partners.map((partner) => (
                        <span
                          key={partner}
                          className="inline-flex items-center gap-2 font-medium text-[#E8EDFF]/90"
                        >
                          <span aria-hidden="true"className="h-1.5 w-1.5 bg-[#A7B2F3]"/>
                          <span>{partner}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EDFF]/14 pt-3.5">
                      <Link
                        to="/work"
                        className="group inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 text-xs font-medium text-[#A7B2F3] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3]"
                      >
                        <span className="border-b border-[#A7B2F3]/40 pb-0.5 group-hover:border-white">
                          Browse case studies
                        </span>
                        <ArrowUpRight aria-hidden="true"className="h-3.5 w-3.5"/>
                      </Link>

                      <Link
                        to={currentSector.primaryTo}
                        className="btn-glass-sweep inline-flex min-h-[44px] touch-manipulation items-center gap-2 bg-[#004CE0] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3]"
                      >
                        <span className="relative z-10">Explore {currentSector.shortTitle}</span>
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

      {/* 3. SECTOR PLAYBOOK DIRECTORY — Single-Viewport 3×2 Architectural Matrix */}
      <section
        id="industries-matrix"
        aria-labelledby="industries-matrix-heading"
        className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#05121F]/12 bg-white text-[#05121F] lg:flex lg:h-[100svh] lg:min-h-[660px] lg:max-h-[880px] lg:flex-col"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 py-14 sm:px-8 sm:py-16 lg:min-h-0 lg:px-12 lg:pb-7 lg:pt-[86px] [@media(max-height:780px)]:lg:pb-4 [@media(max-height:780px)]:lg:pt-[78px]">
          <div className="flex shrink-0 flex-col gap-2 pb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 lg:pb-4 [@media(max-height:780px)]:lg:pb-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                Sector Playbook Directory
              </p>
              <h2
                id="industries-matrix-heading"
                className="mt-1.5 font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#05121F] text-balance"
              >
                Every market,{""}
                <span className="text-[#004CE0]">tailored execution.</span>
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-5 self-start sm:self-end">
              <span className="hidden text-xs font-medium tabular-nums text-[#05121F]/55 md:inline">
                06 sectors · 12 playbooks
              </span>

              <Link
                to="/services"
                className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
              >
                <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                  Explore Services
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 border border-[#05121F]/14 bg-white sm:grid-cols-2 lg:min-h-0 lg:grid-cols-3 lg:grid-rows-2">
            {SECTORS.map((sector, idx) => (
              <div
                key={sector.id}
                className={cn(
                  "group/cell relative flex flex-col justify-between transition-colors duration-200 hover:bg-[#E8EDFF]/22",
                  idx < 5 && "border-b border-[#05121F]/14",
                  idx === 4 && "sm:border-b-0",
                  idx % 2 === 0 && "sm:border-r sm:border-[#05121F]/14",
                  idx < 3
                    ? "lg:border-b lg:border-[#05121F]/14"
                    : "lg:border-b-0",
                  idx % 3 !== 2
                    ? "lg:border-r lg:border-[#05121F]/14"
                    : "lg:border-r-0",
                )}
              >
                {/* Quiet Top Cobalt Accent Rule on Hover / Focus */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-[#004CE0] transition-transform duration-200 ease-out group-hover/cell:scale-x-100 group-focus-within/cell:scale-x-100"
                />

                {/* Upper Body */}
                <div className="flex flex-1 flex-col justify-between p-5 xl:p-6 [@media(max-height:780px)]:lg:p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold tabular-nums tracking-[0.12em] text-[#004CE0]">
                        {sector.num}
                      </span>
                      <span className="text-[11px] font-medium tabular-nums text-[#05121F]/55">
                        {sector.playbooks.length === 3 ? "3 playbooks": "Custom scope"}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#05121F] transition-colors duration-200 group-hover/cell:text-[#004CE0] xl:text-xl">
                      <Link
                        to={sector.primaryTo}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                      >
                        {sector.title}
                      </Link>
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#05121F]/66">
                      {sector.tagline}
                    </p>

                    <ul
                      aria-label={`${sector.title} focus areas`}
                      className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-1.5 [@media(max-height:780px)]:lg:mt-2.5"
                    >
                      {sector.tags.map((tag) => (
                        <li
                          key={tag}
                          className="flex min-w-0 items-center gap-1.5 text-[12px] font-medium text-[#05121F]/80"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 bg-[#004CE0]"
                          />
                          <span className="truncate">{tag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-4 truncate border-t border-[#05121F]/10 pt-2.5 text-[11px] font-medium text-[#05121F]/58 [@media(max-height:780px)]:lg:mt-2.5">
                    <span className="uppercase tracking-[0.1em] text-[#05121F]/45">
                      Work:{""}
                    </span>
                    {sector.partners.join("· ")}
                  </p>
                </div>

                {/* Bottom Playbook Links Bar */}
                <div className="flex divide-x divide-[#05121F]/12 border-t border-[#05121F]/12 bg-[#F0F0F0]/40">
                  {sector.playbooks.map((playbook) => (
                    <Link
                      key={playbook.label}
                      to={playbook.to}
                      className="group/link flex min-h-[44px] flex-1 touch-manipulation items-center justify-center gap-1 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111B4B] transition-[background-color,color] duration-150 ease-out hover:bg-[#004CE0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] lg:min-h-[40px]"
                    >
                      <span className="truncate">{playbook.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 transition-transform duration-150 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CONTACT BAND — Exact Verified Copy from Contact.tsx */}
      <section
        id="contact"
        aria-labelledby="industries-cta-heading"
        className="relative border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="industries-cta-heading"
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
