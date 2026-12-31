import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Compass,
  Target,
  Layers,
  Rocket,
  TrendingUp,
  ChevronUp,
  ChevronDown,
  Pause,
  Play,
} from "lucide-react";
import { approach } from "@/content/cravent";
import { cn } from "@/lib/utils";
import step1Img from "@/assets/process/step-1.jpg";
import step2Img from "@/assets/process/step-2.jpg";
import step3Img from "@/assets/process/step-3.jpg";
import step4Img from "@/assets/process/step-4.jpg";
import step5Img from "@/assets/process/step-5.jpg";

const stageMeta = [
  {
    icon: Compass,
    image: step1Img,
    headline: "Audit the business, audience, and market before building.",
    summary: approach[0]!.body,
    tags: ["Brand Audit", "Competitor Map", "Growth Priorities"],
  },
  {
    icon: Target,
    image: step2Img,
    headline: "Clarify category positioning and lock the growth blueprint.",
    summary: approach[1]!.body,
    tags: ["Positioning", "Creative Direction", "Scope Architecture"],
  },
  {
    icon: Layers,
    image: step3Img,
    headline: "Craft the identity, campaigns, and digital systems as one.",
    summary: approach[2]!.body,
    tags: ["Visual Identity", "Web & E-Commerce", "CRM & Automation"],
  },
  {
    icon: Rocket,
    image: step4Img,
    headline: "Take the work to market with connected acquisition loops.",
    summary: approach[3]!.body,
    tags: ["Performance Media", "SEO & AEO", "Sales Pipelines"],
  },
  {
    icon: TrendingUp,
    image: step5Img,
    headline: "Measure real demand and compound what wins over time.",
    summary: approach[4]!.body,
    tags: ["Conversion CRO", "Analytics", "Retention Loops"],
  },
];

const TOTAL = approach.length;

function getSignedOffset(index: number, active: number, total: number) {
  let diff = (index - active) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function HomeApproachShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const next = () => setActive((prev) => (prev + 1) % TOTAL);
  const prev = () => setActive((prev) => (prev - 1 + TOTAL) % TOTAL);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Subtle auto-advance that pauses when off-screen, or on user toggle, hover, focus, touch, or reduced motion
  useEffect(() => {
    if (!isInView || paused || interacting || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % TOTAL);
    }, 3600);
    return () => window.clearInterval(id);
  }, [isInView, paused, interacting, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative scroll-mt-[72px] border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        {/* Clean Editorial Header */}
        <div className="mb-12 grid gap-6 lg:mb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 bg-[#004CE0]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#111B4B]">
                Our Process · 05 Connected Stages
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.65rem,5.8vw,5rem)] font-bold leading-[0.99] tracking-[-0.045em] text-[#05121F]">
              How <span className="text-[#004CE0]">Cravent</span> works.
            </h2>
          </div>

          <div className="lg:flex lg:justify-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[#05121F]/78 sm:text-[17px]">
              Every brand, campaign, and digital platform moves through one disciplined five-stage
              loop—so clarity turns into measurable market momentum.
            </p>
          </div>
        </div>

        {/* Split Feature Carousel */}
        <div
          onMouseEnter={() => setInteracting(true)}
          onMouseLeave={() => setInteracting(false)}
          onFocusCapture={() => setInteracting(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setInteracting(false);
            }
          }}
          onTouchStart={() => setPaused(true)}
          className="grid overflow-hidden rounded-[24px] border border-[#05121F]/15 shadow-[0_28px_70px_-28px_rgba(5,18,31,0.35)] lg:grid-cols-12"
        >
          {/* LEFT PANEL: Blue Cravent (#004CE0) Vertical Pill Reel + Accessible Controls */}
          <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden bg-[#004CE0] px-6 py-16 sm:min-h-[440px] lg:col-span-5 lg:min-h-[560px] lg:px-10">
            {/* 3D Revolving Cravent X Mark Watermark behind the text pills */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] flex select-none items-center justify-center overflow-hidden"
              style={{ perspective: "950px" }}
            >
              <div
                className="relative h-[320px] w-[320px] sm:h-[360px] sm:w-[360px]"
                style={{
                  transformStyle: "preserve-3d",
                  animation: prefersReducedMotion
                    ? "none"
                    : "cravent-revolve-3d 14s linear infinite",
                  animationPlayState: isInView ? "running" : "paused",
                }}
              >
                {[-6, 6].map((z, layerIdx) => (
                  <img
                    key={z}
                    src="/cravent-x-mark.png"
                    alt=""
                    width={244}
                    height={253}
                    loading="lazy"
                    decoding="async"
                    style={{
                      transform: `translateZ(${z}px)`,
                      opacity: layerIdx === 0 ? 0.11 : 0.07,
                    }}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                ))}
              </div>
            </div>

            {/* Top & bottom soft gradient edge masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#004CE0] via-[#004CE0]/85 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#004CE0] via-[#004CE0]/85 to-transparent"
            />

            {/* Play / Pause Autoplay Toggle (WCAG 2.2.2) */}
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume automatic stage cycling" : "Pause automatic stage cycling"}
                aria-pressed={paused}
                className="absolute right-4 top-4 z-30 flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/30 bg-[#111B4B]/40 text-white transition-[background-color,border-color,color,transform] duration-150 hover:border-white/60 hover:bg-[#111B4B]/65 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {paused ? (
                  <Play aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Pause aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            )}

            {/* Up Arrow inside the text card */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous stage"
              className="absolute left-1/2 top-4 z-30 flex h-11 w-11 -translate-x-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/30 bg-[#111B4B]/40 text-white transition-[background-color,border-color,color,transform] duration-150 hover:border-white/60 hover:bg-[#111B4B]/65 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronUp aria-hidden="true" className="h-4 w-4" />
            </button>

            {/* Vertical Rotating Pill Wheel */}
            <div
              role="tablist"
              aria-label="Cravent process stages"
              className="relative z-10 h-[320px] w-full max-w-[320px] sm:h-[360px]"
            >
              {approach.map((step, idx) => {
                const offset = getSignedOffset(idx, active, TOTAL);
                const isActive = offset === 0;
                const absOffset = Math.abs(offset);
                const Icon = stageMeta[idx]!.icon;

                const yPos = offset * 68;
                const opacity = isActive ? 1 : absOffset === 1 ? 0.68 : 0.28;
                const scale = isActive ? 1.04 : absOffset === 1 ? 0.94 : 0.86;

                return (
                  <motion.button
                    key={step.step}
                    id={`approach-tab-${step.step}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`approach-panel-${step.step}`}
                    onClick={() => setActive(idx)}
                    initial={false}
                    animate={{
                      y: yPos,
                      opacity,
                      scale,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 260,
                            damping: 28,
                            mass: 0.85,
                          }
                    }
                    style={{
                      top: "50%",
                      marginTop: "-27px",
                      zIndex: isActive ? 15 : 10 - absOffset,
                    }}
                    className={cn(
                      "absolute inset-x-0 flex h-[54px] w-full cursor-pointer touch-manipulation items-center gap-3.5 rounded-full px-6 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#004CE0]",
                      isActive
                        ? "bg-white text-[#004CE0] shadow-[0_14px_34px_-8px_rgba(5,18,31,0.35)]"
                        : "border border-white/28 bg-white/10 text-white hover:bg-white/18",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-[#004CE0]" : "text-[#E8EDFF]",
                      )}
                    />
                    <span
                      className={cn(
                        "font-display text-xs font-bold uppercase tracking-[0.14em] sm:text-[13px]",
                        isActive ? "text-[#004CE0]" : "text-white",
                      )}
                    >
                      {step.step} · {step.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Down Arrow inside the text card */}
            <button
              type="button"
              onClick={next}
              aria-label="Next stage"
              className="absolute bottom-4 left-1/2 z-30 flex h-11 w-11 -translate-x-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/30 bg-[#111B4B]/40 text-white transition-[background-color,border-color,color,transform] duration-150 hover:border-white/60 hover:bg-[#111B4B]/65 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronDown aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {/* RIGHT PANEL: Black Cravent (#05121F) Stacked 3D Card Carousel */}
          <div className="relative flex min-h-[470px] items-center justify-center overflow-hidden bg-[#05121F] px-5 py-10 sm:min-h-[540px] sm:px-10 lg:col-span-7 lg:min-h-[560px]">
            {/* Subtle Dark Blue radial glow behind the active center card (pure radial-gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,76,224,0.24) 0%, rgba(17,27,75,0.12) 44%, transparent 72%)",
              }}
            />

            {/* Stacked Deck Container */}
            <div className="relative h-[410px] w-full max-w-[360px] sm:h-[455px] sm:max-w-[390px]">
              {approach.map((step, idx) => {
                const offset = getSignedOffset(idx, active, TOTAL);
                const meta = stageMeta[idx]!;
                const isActive = offset === 0;
                const isPrev = offset === -1;
                const isNext = offset === 1;
                const isVisible = Math.abs(offset) <= 1;

                const xPercent = isActive
                  ? "0%"
                  : isPrev
                    ? "-42%"
                    : isNext
                      ? "42%"
                      : offset < 0
                        ? "-70%"
                        : "70%";
                const rotate = isActive ? 0 : isPrev ? -7 : isNext ? 7 : offset < 0 ? -12 : 12;
                const scale = isActive ? 1 : isVisible ? 0.87 : 0.76;
                const opacity = isActive ? 1 : isVisible ? 0.44 : 0;

                const cardInner = (
                  <>
                    {/* Process Stage Image */}
                    <img
                      src={meta.image}
                      alt={`${step.title} — Cravent process stage ${step.step}`}
                      width={312}
                      height={364}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-300",
                        isActive ? "scale-100" : "scale-105",
                      )}
                    />
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 bg-[#05121F] transition-opacity duration-300",
                        isActive ? "opacity-0" : "opacity-50",
                      )}
                    />

                    {/* Deep Black Cravent Scrim for AAA Text Legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,18,31,0.62) 0%, rgba(5,18,31,0.12) 34%, rgba(5,18,31,0.82) 70%, rgba(5,18,31,0.97) 100%)",
                      }}
                    />

                    {/* Top-Left Live Stage Status Pill */}
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          isActive ? "bg-[#A7B2F3] shadow-[0_0_10px_#A7B2F3]" : "bg-white/40",
                        )}
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8EDFF]/90">
                        Stage {step.step} / 05
                      </span>
                    </div>

                    {/* Bottom Card Content */}
                    <div className="absolute inset-x-0 bottom-0 p-6 text-left sm:p-7">
                      <span className="inline-flex items-center rounded-full border border-[#A7B2F3]/35 bg-[#111B4B]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8EDFF]">
                        {step.step} · {step.title}
                      </span>

                      <h3 className="mt-3.5 font-display text-xl font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-2xl">
                        {meta.headline}
                      </h3>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#E8EDFF]/75 sm:text-[13px]">
                        {meta.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E8EDFF]/14 pt-3.5">
                        {meta.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-[#111B4B]/85 px-2.5 py-1 text-[10px] font-medium text-[#A7B2F3]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                );

                const commonTransition = prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring" as const,
                      stiffness: 230,
                      damping: 26,
                      mass: 0.9,
                    };

                if (isActive) {
                  return (
                    <motion.div
                      key={step.step}
                      id={`approach-panel-${step.step}`}
                      role="tabpanel"
                      aria-labelledby={`approach-tab-${step.step}`}
                      initial={false}
                      animate={{ x: xPercent, rotate, scale, opacity }}
                      transition={commonTransition}
                      style={{ zIndex: 30 }}
                      className="absolute inset-0 overflow-hidden rounded-[22px] border border-[#A7B2F3]/35 bg-[#05121F] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)]"
                    >
                      {cardInner}
                    </motion.div>
                  );
                }

                if (isVisible) {
                  return (
                    <motion.button
                      key={step.step}
                      type="button"
                      aria-label={`Select stage ${step.step}: ${step.title}`}
                      onClick={() => setActive(idx)}
                      initial={false}
                      animate={{ x: xPercent, rotate, scale, opacity }}
                      transition={commonTransition}
                      style={{ zIndex: 15 }}
                      className="absolute inset-0 cursor-pointer touch-manipulation overflow-hidden rounded-[22px] border border-[#E8EDFF]/14 bg-[#05121F] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3]"
                    >
                      {cardInner}
                    </motion.button>
                  );
                }

                return (
                  <motion.div
                    key={step.step}
                    aria-hidden="true"
                    initial={false}
                    animate={{ x: xPercent, rotate, scale, opacity }}
                    transition={commonTransition}
                    style={{ zIndex: 5, pointerEvents: "none" }}
                    className="absolute inset-0 overflow-hidden rounded-[22px] border border-[#E8EDFF]/14 bg-[#05121F]"
                  >
                    {cardInner}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
