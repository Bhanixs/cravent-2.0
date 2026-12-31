import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/cravent";
import { cn } from "@/lib/utils";
import imgStartups from "@/assets/showcase/industry-startups.jpg";
import imgRealEstate from "@/assets/showcase/industry-realestate.jpg";
import imgFashion from "@/assets/showcase/industry-fashion.jpg";
import imgHospitality from "@/assets/showcase/industry-hospitality.jpg";
import imgEducation from "@/assets/showcase/industry-education.jpg";

type SectorConfig = {
  num: string;
  id: string;
  title: string;
  shortLabel: string;
  ctaLabel: string;
  body: string;
  image: string;
  imageAlt: string;
  partners: readonly string[];
  to:
    | "/branding-agency-for-startups"
    | "/industries/construction-branding-agency"
    | "/industries/fashion-branding-agency"
    | "/industries/hospitality-branding-agency"
    | "/industries";
};

// Exact verified sector copy from src/content/cravent.ts & existing Cravent routes
const sectorList: SectorConfig[] = [
  {
    num: "01",
    id: "startups",
    title: "Startups & Founders",
    shortLabel: "Startups",
    ctaLabel: "Startups & Founders",
    body: "A branding agency for startups: positioning, identity, pitch material, website and launch marketing, built to your stage by senior people.",
    image: imgStartups,
    imageAlt:
      "Two startup founders reviewing product wireframes and brand systems at an oak studio table in morning daylight",
    partners: ["Honey Pop", "Erthaloka", "MOFRA"],
    to: "/branding-agency-for-startups",
  },
  {
    num: "02",
    id: "real-estate",
    title: industries[0]!.name,
    shortLabel: "Real Estate",
    ctaLabel: "Construction & Real Estate",
    body: industries[0]!.body,
    image: imgRealEstate,
    imageAlt:
      "Contemporary board-formed concrete, warm teak timber, and glass residence overlooking a calm reflecting court",
    partners: ["Arkisan", "Divyam"],
    to: "/industries/construction-branding-agency",
  },
  {
    num: "03",
    id: "fashion",
    title: industries[1]!.name,
    shortLabel: "Fashion",
    ctaLabel: "Fashion & Lifestyle",
    body: industries[1]!.body,
    image: imgFashion,
    imageAlt:
      "Minimalist travertine fashion atelier showing tailored ivory, charcoal, and cobalt-blue garments with linen swatches",
    partners: ["Valonk", "Vivium"],
    to: "/industries/fashion-branding-agency",
  },
  {
    num: "04",
    id: "hospitality",
    title: industries[2]!.name,
    shortLabel: "Hospitality",
    ctaLabel: "Hospitality & Travel",
    body: industries[2]!.body,
    image: imgHospitality,
    imageAlt:
      "Sunlit coastal boutique luxury resort terrace with natural limestone infinity plunge pool overlooking the ocean horizon",
    partners: ["Travellers Tribe", "Vedashrama"],
    to: "/industries/hospitality-branding-agency",
  },
  {
    num: "05",
    id: "education",
    title: industries[3]!.name,
    shortLabel: "Education",
    ctaLabel: "Education",
    body: industries[3]!.body,
    image: imgEducation,
    imageAlt:
      "Sun-drenched architectural university library and tiered oak learning commons with students studying in natural daylight",
    partners: ["Lycée Français International", "XplorED"],
    to: "/industries",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomeIndustries() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const active = sectorList[selected] ?? sectorList[0]!;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown"|| e.key === "ArrowRight") {
      nextIdx = (idx + 1) % sectorList.length;
    } else if (e.key === "ArrowUp"|| e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + sectorList.length) % sectorList.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = sectorList.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setSelected(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="industries-overview"
      aria-labelledby="industries-heading"
      className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#05121F]/12 bg-[#F0F0F0] text-[#05121F] lg:flex lg:h-[100svh] lg:min-h-[680px] lg:max-h-[940px] lg:flex-col"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pb-12 pt-[92px] sm:px-8 sm:pb-10 sm:pt-[92px] md:pb-8 lg:min-h-0 lg:px-12 lg:pb-8 lg:pt-[96px] [@media(max-height:780px)]:lg:pb-5 [@media(max-height:780px)]:lg:pt-[86px]">
        {/* Editorial Header Band */}
        <div className="flex flex-col gap-2.5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 lg:shrink-0 lg:gap-8 lg:pb-5 [@media(max-height:780px)]:lg:pb-3.5">
          <div className="min-w-0">
            <h2
              id="industries-heading"
              className="font-display text-[clamp(1.625rem,3vw,2.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#05121F] text-balance"
            >
              Sectors we <span className="text-[#004CE0]">build in.</span>
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#05121F]/72 lg:text-[15px]">
              Deep market immersion across high-growth, capital-intensive, and purpose-driven
              industries. Different markets, one method: understand the business, define the
              opportunity, build the system.
            </p>
          </div>

          <Link
            to="/industries"
            className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 self-start text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F0F0F0] sm:self-end"
          >
            <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
              View all industries
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Architectural Interactive Sector Directory */}
        <div className="flex flex-1 flex-col border border-[#05121F]/14 bg-white lg:grid lg:min-h-0 lg:grid-cols-12">
          {/* Sector Selector Rail — 2-col/5-col Strip on Mobile/Tablet, Full-Height 5-Row Index on Desktop */}
          <div
            role="tablist"
            aria-label="Industries Cravent works with"
            className="grid shrink-0 grid-cols-2 border-b border-[#05121F]/14 sm:grid-cols-5 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-5 lg:border-b-0 lg:border-r"
          >
            {sectorList.map((sector, idx) => {
              const isSelected = selected === idx;
              const isLastOddMobile = idx === sectorList.length - 1;

              return (
                <button
                  key={sector.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`industry-tab-${sector.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`industry-panel-${sector.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelected(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    "group relative flex min-h-[52px] cursor-pointer touch-manipulation items-center justify-between gap-3 px-3.5 py-3 text-left transition-[color,transform] duration-150 ease-out active:scale-[0.985] focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] sm:px-4 sm:py-3.5 lg:px-6 lg:py-4 [@media(max-height:780px)]:lg:py-2.5",
                    isLastOddMobile && "col-span-2 sm:col-span-1",
                    idx % 2 === 0 &&
                      !isLastOddMobile &&
                      "border-r border-[#05121F]/12 sm:border-r-0",
                    idx < 4 &&
                      "border-b border-[#05121F]/12 sm:border-b-0 lg:border-b",
                    idx < 4 &&
                      "sm:border-r sm:border-[#05121F]/12 lg:border-r-0",
                    isSelected
                      ? "text-[#05121F]"
                      : "text-[#05121F]/72 hover:bg-[#F0F0F0]/75 hover:text-[#05121F]",
                  )}
                >
                  {/* Shared-element sliding active surface */}
                  {isSelected && (
                    <motion.span
                      layoutId="industry-active-surface"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", duration: 0.28, bounce: 0.05 }
                      }
                      className="pointer-events-none absolute inset-0 z-0 bg-[#E8EDFF]"
                    />
                  )}

                  <div className="relative z-10 flex min-w-0 flex-1 items-baseline gap-2.5 lg:items-start lg:gap-3.5">
                    <span
                      className={cn(
                        "shrink-0 text-xs font-semibold tabular-nums tracking-[0.08em] transition-colors duration-150 lg:pt-0.5",
                        isSelected
                          ? "text-[#004CE0]"
                          : "text-[#05121F]/62 group-hover:text-[#004CE0]",
                      )}
                    >
                      {sector.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block font-display text-sm font-semibold leading-tight tracking-[-0.015em] lg:text-base xl:text-[17px]">
                        <span className="lg:hidden">{sector.shortLabel}</span>
                        <span className="hidden lg:inline">{sector.title}</span>
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 hidden h-4 w-4 shrink-0 transition-[transform,color] duration-200 ease-out lg:block",
                      isSelected
                        ? "translate-x-0 text-[#004CE0]"
                        : "-translate-x-1 text-[#05121F]/35 group-hover:translate-x-0 group-hover:text-[#004CE0]",
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Sector Stage — Top Full-Bleed Editorial Photo + Bottom Architectural Dossier */}
          <div
            id={`industry-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${active.id}`}
            className="flex flex-1 flex-col lg:col-span-8 lg:min-h-0"
          >
            {/* Full-Bleed Editorial Photograph (Pre-Mounted Crossfade, Zero Overlay Clutter) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#05121F]/14 bg-[#05121F] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-auto lg:min-h-0 lg:flex-1">
              {sectorList.map((sector, idx) => {
                const isCurrent = idx === selected;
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
                        ? "z-10 scale-100 opacity-100 hover:scale-[1.02]"
                        : "pointer-events-none z-0 scale-[1.03] opacity-0",
                    )}
                  />
                );
              })}
            </div>

            {/* Editorial Dossier Panel */}
            <div className="shrink-0 bg-white p-5 sm:p-6 lg:px-8 lg:py-5 xl:px-9 xl:py-6 [@media(max-height:780px)]:lg:py-4">
              <AnimatePresence mode="wait"initial={false}>
                <motion.div
                  key={active.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex flex-col gap-4 lg:gap-4 [@media(max-height:780px)]:lg:gap-3"
                >
                  {/* Title, Index & Description */}
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[#05121F] text-balance sm:text-2xl xl:text-[26px] [@media(max-height:780px)]:lg:text-xl">
                        {active.title}
                      </h3>
                      <span className="shrink-0 text-xs font-semibold tabular-nums tracking-[0.12em] text-[#004CE0]">
                        {active.num} / 05
                      </span>
                    </div>
                    <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-[#05121F]/76 sm:text-[15px] [@media(max-height:780px)]:lg:mt-1.5 [@media(max-height:780px)]:lg:text-sm">
                      {active.body}
                    </p>
                  </div>

                  {/* Verified Partner Brands From cravent.ts */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#05121F]/12 py-3 [@media(max-height:780px)]:lg:py-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#05121F]/55">
                      Selected work
                    </span>
                    {active.partners.map((partner) => (
                      <span
                        key={partner}
                        className="flex items-center gap-2 text-[13px] font-medium text-[#111B4B]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 bg-[#004CE0]"
                        />
                        <span>{partner}</span>
                      </span>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={active.to}
                      className="btn-glass-sweep inline-flex min-h-[44px] touch-manipulation items-center gap-2 bg-[#05121F] px-5 py-2.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#004CE0] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    >
                      <span className="relative z-10">Explore {active.ctaLabel}</span>
                      <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                    </Link>

                    <Link
                      to="/contact"
                      className="group inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 text-sm font-medium text-[#004CE0] transition-colors duration-200 hover:text-[#111B4B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    >
                      <span>Book a sector consultation</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
