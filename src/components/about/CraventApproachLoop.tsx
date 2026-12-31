import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, RotateCw } from "lucide-react";
import { approach } from "@/content/cravent";
import { cn } from "@/lib/utils";

const EASE_OUT_SNAPPY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CraventApproachLoop() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const handleAdvance = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % approach.length);
  };

  return (
    <section
      id="about-approach"
      aria-labelledby="about-approach-heading"
      className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#05121F]/12 bg-[#F0F0F0] text-[#05121F] transition-colors duration-300 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-[96px] sm:px-8 sm:py-20 lg:px-12 lg:pb-12 lg:pt-[96px]">
        {/* Section Header */}
        <div className="grid gap-5 pb-8 lg:grid-cols-12 lg:items-end lg:pb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
              The Cravent approach
            </p>
            <h2
              id="about-approach-heading"
              className="mt-3 font-display text-[clamp(2.15rem,4.3vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.038em] text-[#05121F] text-balance"
            >
              Understand to <span className="text-[#004CE0]">Improve.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right">
            <p className="max-w-[44ch] text-sm leading-relaxed text-[#05121F]/74 sm:text-base">
              A disciplined, five-step delivery pipeline engineered to turn commercial opportunities
              into compounding assets.
            </p>
          </div>
        </div>

        {/* Refined 5-Pillar Architectural Stage — Tight Proportions, Zero Dead Void, Zero Truncated Ellipses */}
        <div
          role="list"
          aria-label="Five-step delivery pipeline"
          className="flex flex-col divide-y divide-[#05121F]/14 border border-[#05121F]/14 bg-white lg:h-[348px] lg:flex-row lg:divide-x lg:divide-y-0 xl:h-[368px]"
        >
          {approach.map((item, idx) => {
            const isActive = idx === activeIdx;
            const isLast = idx === approach.length - 1;
            const nextStage = approach[(idx + 1) % approach.length];

            return (
              <div
                key={item.step}
                role="listitem"
                onMouseEnter={() => setActiveIdx(idx)}
                className={cn(
                  "group relative overflow-hidden transition-[flex-grow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "bg-gradient-to-br from-[#004CE0] to-[#111B4B] text-white lg:flex-[3.2]"
                    : "bg-white text-[#05121F] hover:bg-[#E8EDFF]/55 lg:flex-[0.75]",
                )}
              >
                {/* Architectural Watermark Tucked Cleanly in Top-Right (Never Crosses Footer Hairline) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -top-3 right-5 select-none font-display text-[112px] font-bold tabular-nums leading-none tracking-[-0.06em] transition-opacity duration-300 lg:right-7 lg:text-[148px]",
                    isActive
                      ? "text-white/[0.09] opacity-100"
                      : "opacity-0",
                  )}
                >
                  {item.step}
                </span>

                {/* Active Top Accent Rule */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[#A7B2F3] transition-transform duration-300 ease-out",
                    isActive ? "scale-x-100": "scale-x-0",
                  )}
                />

                {isActive ? (
                  <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 lg:p-8 xl:p-9">
                    {/* Top Meta Bar: Clean Step Index (Leaves Top-Right Watermark Unobstructed) */}
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="font-display text-sm font-bold tabular-nums tracking-[0.08em] text-[#E8EDFF]">
                        {item.step} / 05
                      </span>
                    </div>

                    {/* Vertically Balanced Content Block (Zero Dead Void) */}
                    <motion.div
                      key={`active-${item.step}`}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: EASE_OUT_SNAPPY,
                      }}
                      className="my-6 lg:my-0"
                    >
                      <h3 className="font-display text-3xl font-bold tracking-[-0.032em] text-white sm:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[#E8EDFF]/90 sm:text-[17px]">
                        {item.body}
                      </p>
                    </motion.div>

                    {/* Balanced Footer Bar: Advance Action Left + 5-Stage Progress Ticks Right */}
                    <div className="flex items-center justify-between gap-4 border-t border-white/18 pt-4">
                      <button
                        type="button"
                        onClick={handleAdvance}
                        className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-[opacity,transform] duration-150 ease-out hover:opacity-80 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {isLast ? (
                          <>
                            <RotateCw aria-hidden="true"className="h-3.5 w-3.5"/>
                            <span>Loop back to {nextStage?.title}</span>
                          </>
                        ) : (
                          <>
                            <span>Next: {nextStage?.title}</span>
                            <ArrowRight aria-hidden="true"className="h-3.5 w-3.5"/>
                          </>
                        )}
                      </button>

                      <div aria-hidden="true"className="flex items-center gap-1.5">
                        {approach.map((dot, dotIdx) => (
                          <span
                            key={dot.step}
                            className={cn(
                              "block h-[3px] transition-[width,background-color] duration-200",
                              dotIdx === activeIdx
                                ? "w-6 bg-white"
                                : dotIdx < activeIdx
                                  ? "w-2.5 bg-white/55"
                                  : "w-2.5 bg-white/22",
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-expanded={false}
                    onClick={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    className="relative z-10 flex h-full w-full min-h-[76px] cursor-pointer touch-manipulation flex-row items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] lg:min-h-0 lg:flex-col lg:items-stretch lg:justify-between lg:px-5 lg:py-7 xl:px-6 xl:py-8"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-sm font-bold tabular-nums tracking-[0.08em] text-[#004CE0]">
                        {item.step}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden h-4 w-4 shrink-0 text-[#05121F]/30 transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-[#004CE0] lg:block"
                      />
                    </div>

                    <div className="flex flex-1 items-center justify-between gap-3 lg:w-full lg:flex-initial">
                      <h3 className="font-display text-lg font-bold tracking-[-0.025em] text-[#05121F] transition-colors duration-200 group-hover:text-[#004CE0] lg:text-xl">
                        {item.title}
                      </h3>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#05121F]/35 transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-[#004CE0] lg:hidden"
                      />
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
