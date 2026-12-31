import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services, servicesHeading } from "@/content/cravent";
import { cn } from "@/lib/utils";
import imgBranding from "@/assets/showcase/service-branding.jpg";
import imgMarketing from "@/assets/showcase/service-marketing.jpg";
import imgStrategy from "@/assets/showcase/service-strategy.jpg";
import imgTech from "@/assets/showcase/service-technology.jpg";

const serviceMedia = [
  {
    src: imgBranding,
    alt: "Brand identity design and visual direction system by Cravent",
    to: "/services/branding-design"as const,
    mobileLabel: "Branding",
    tabLabel: "Branding & Design",
  },
  {
    src: imgMarketing,
    alt: "Digital marketing and performance growth campaign by Cravent",
    to: "/services/marketing-growth"as const,
    mobileLabel: "Marketing",
    tabLabel: "Marketing & Growth",
  },
  {
    src: imgStrategy,
    alt: "Business development and strategic planning workshop by Cravent",
    to: "/services/business-strategy"as const,
    mobileLabel: "Strategy",
    tabLabel: "Business Dev & Strategy",
  },
  {
    src: imgTech,
    alt: "Web applications and digital technology solutions engineered by Cravent",
    to: "/services/technology-solutions"as const,
    mobileLabel: "Technology",
    tabLabel: "Technology Solutions",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomeDisciplines() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const current = services[active] ?? services[0]!;
  const media = serviceMedia[active] ?? serviceMedia[0]!;

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % services.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + services.length) % services.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = services.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActive(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="services-overview"
      aria-labelledby="disciplines-heading"
      className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#E8EDFF]/12 bg-[#05121F] text-white lg:flex lg:h-[100svh] lg:min-h-[680px] lg:max-h-[940px] lg:flex-col"
    >
      {/* Subtle architectural dark-blue top-right depth wash (pure radial-gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[560px] w-[740px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,76,224,0.16) 0%, rgba(17,27,75,0.09) 46%, transparent 74%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pb-12 pt-[92px] sm:px-8 sm:pb-10 sm:pt-[92px] md:pb-7 lg:min-h-0 lg:px-12 lg:pb-8 lg:pt-[96px] [@media(max-height:780px)]:lg:pb-5 [@media(max-height:780px)]:lg:pt-[86px]">
        {/* Compact Editorial Header — Heading + Lead/CTA aligned cleanly in one band */}
        <div className="flex flex-col gap-2.5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 lg:shrink-0 lg:gap-8 lg:pb-5 [@media(max-height:780px)]:lg:pb-3.5">
          <div className="min-w-0">
            <h2
              id="disciplines-heading"
              className="font-display text-[clamp(1.625rem,3vw,2.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance"
            >
              Four disciplines. <span className="text-[#A7B2F3]">One connected growth engine.</span>
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#E8EDFF]/78 lg:text-[15px]">
              {servicesHeading.lead}
            </p>
          </div>

          <Link
            to="/services"
            className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 self-start text-sm font-medium text-[#A7B2F3] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05121F] sm:self-end"
          >
            <span className="border-b border-[#A7B2F3]/40 pb-0.5 transition-colors duration-200 group-hover:border-white">
              Explore full scope
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Architectural Interactive Workspace (Tab Rail + Single-Screen Split Stage) */}
        <div className="flex flex-1 flex-col border border-[#E8EDFF]/14 bg-[#071628]/80 lg:min-h-0">
          {/* 4-Column Discipline Selector Rail */}
          <div
            role="tablist"
            aria-label="Cravent service disciplines"
            className="grid shrink-0 grid-cols-2 border-b border-[#E8EDFF]/14 lg:grid-cols-4"
          >
            {services.map((service, idx) => {
              const isSelected = active === idx;
              const meta = serviceMedia[idx];
              const mobileLabel = meta?.mobileLabel ?? service.title;
              const tabLabel = meta?.tabLabel ?? service.title;

              return (
                <button
                  key={service.num}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`discipline-tab-${service.num}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`discipline-panel-${service.num}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActive(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "group relative flex min-h-[52px] cursor-pointer touch-manipulation items-center justify-between gap-2 px-3.5 py-3 text-left transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.985] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A7B2F3] sm:px-5 sm:py-3.5 lg:px-5 lg:py-4",
                    idx % 2 === 0 && "border-r border-[#E8EDFF]/14",
                    idx < 2 && "border-b border-[#E8EDFF]/14 lg:border-b-0",
                    idx < 3 && "lg:border-r lg:border-[#E8EDFF]/14",
                    isSelected
                      ? "bg-[#111B4B] text-white"
                      : "bg-[#05121F]/90 text-[#E8EDFF]/72 hover:bg-[#111B4B]/45 hover:text-white",
                  )}
                >
                  {/* Shared-element active top indicator */}
                  {isSelected && (
                    <motion.span
                      layoutId="discipline-active-bar"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", duration: 0.3, bounce: 0.06 }
                      }
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#004CE0]"
                    />
                  )}

                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <span
                      className={cn(
                        "shrink-0 text-xs font-semibold tabular-nums tracking-[0.08em] transition-colors duration-150",
                        isSelected
                          ? "text-[#A7B2F3]"
                          : "text-[#E8EDFF]/60 group-hover:text-[#A7B2F3]",
                      )}
                    >
                      {service.num}
                    </span>
                    <span className="font-display text-sm font-semibold leading-tight tracking-[-0.015em] xl:text-[15px]">
                      <span className="sm:hidden">{mobileLabel}</span>
                      <span className="hidden sm:inline">{tabLabel}</span>
                    </span>
                  </div>

                  <span
                    className={cn(
                      "hidden shrink-0 text-xs tabular-nums transition-colors duration-150 xl:inline",
                      isSelected ? "text-[#A7B2F3]": "text-[#E8EDFF]/60",
                    )}
                  >
                    {service.points.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Discipline Stage — Left Editorial Details, Right Full-Height Showcase Photo */}
          <div
            id={`discipline-panel-${current.num}`}
            role="tabpanel"
            aria-labelledby={`discipline-tab-${current.num}`}
            className="grid flex-1 lg:min-h-0 lg:grid-cols-12"
          >
            {/* Visual Showcase — Clean Full-Bleed Photo (Top on Mobile/Tablet, Right Half on Desktop) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8EDFF]/14 bg-[#05121F] md:aspect-[21/8] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-0 lg:border-b-0 lg:border-l">
              {serviceMedia.map((item, idx) => {
                const isCurrent = idx === active;
                return (
                  <img
                    key={item.tabLabel}
                    src={item.src}
                    alt={item.alt}
                    width={1376}
                    height={774}
                    loading={idx === 0 ? "eager": "lazy"}
                    decoding="async"
                    aria-hidden={!isCurrent}
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform]",
                      isCurrent
                        ? "z-10 scale-100 opacity-100 hover:scale-[1.025]"
                        : "pointer-events-none z-0 scale-[1.03] opacity-0",
                    )}
                  />
                );
              })}
              {/* Subtle edge vignette on desktop to seat photograph into dark surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 hidden bg-gradient-to-r from-[#05121F]/35 via-transparent to-transparent lg:block"
              />
            </div>

            {/* Editorial Content Column (Bottom on Mobile/Tablet, Left Half on Desktop) */}
            <div className="flex flex-col bg-[#111B4B]/35 p-5 sm:p-6 lg:order-1 lg:col-span-6 lg:min-h-0 lg:px-8 lg:py-6 xl:px-10 xl:py-8 [@media(max-height:780px)]:lg:py-5">
              <AnimatePresence mode="wait"initial={false}>
                <motion.div
                  key={current.num}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex min-h-0 flex-1 flex-col gap-5 lg:gap-5 [@media(max-height:780px)]:lg:gap-3.5"
                >
                  {/* Discipline Headline & Positioning */}
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-white text-balance sm:text-[26px] xl:text-[30px] [@media(max-height:780px)]:lg:text-2xl">
                        {current.title}
                      </h3>
                      <span className="shrink-0 text-xs font-semibold tabular-nums tracking-[0.12em] text-[#A7B2F3]">
                        {current.num} / 04
                      </span>
                    </div>

                    <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-[#E8EDFF]/82 sm:text-[15px] [@media(max-height:780px)]:lg:mt-1.5 [@media(max-height:780px)]:lg:text-sm">
                      {current.body}
                    </p>
                  </div>

                  {/* Clean Architectural Deliverables Grid — Tight Proximity, Hairline Structure */}
                  <div className="border-t border-[#E8EDFF]/14 pt-3.5 [@media(max-height:780px)]:lg:pt-2.5">
                    <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                      {current.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2.5 border-b border-[#E8EDFF]/10 py-2 text-[13.5px] leading-snug text-[#E8EDFF]/92 xl:py-2.5 xl:text-sm [@media(max-height:780px)]:lg:py-1.5 [@media(max-height:780px)]:lg:text-[13px]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 bg-[#004CE0] ring-1 ring-[#A7B2F3]/50"
                          />
                          <span className="min-w-0 truncate">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Footer — Pinned Cleanly to Bottom with Hairline Separation */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EDFF]/12 pt-4 lg:pt-4 [@media(max-height:780px)]:lg:pt-3">
                    <Link
                      to={media.to}
                      className="btn-glass-sweep inline-flex min-h-[44px] touch-manipulation items-center gap-2 border border-[#A7B2F3]/30 bg-[#004CE0] px-5 py-2.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05121F]"
                    >
                      <span className="relative z-10">Explore {current.title}</span>
                      <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                    </Link>

                    <Link
                      to="/contact"
                      className="group inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 text-sm font-medium text-[#A7B2F3] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05121F]"
                    >
                      <span>Discuss this scope</span>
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
