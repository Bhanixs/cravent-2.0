import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/cravent";
import { cn } from "@/lib/utils";
import { CraventSilkFieldCanvas } from "./CraventSilkFieldCanvas";
import { CraventApproachLoop } from "./CraventApproachLoop";
import imgStudio from "@/assets/showcase/about-studio.jpg";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const serviceRoutes = [
  "/services/branding-design",
  "/services/marketing-growth",
  "/services/business-strategy",
  "/services/technology-solutions",
] as const;

// Exact verified principles from src/components/sections/About.tsx
const operatingPrinciples = [
  {
    num: "01",
    title: "Connected Practice",
    body: "No silos between brand, marketing, strategy, and technology. Everything reinforces the whole.",
  },
  {
    num: "02",
    title: "Compounding Assets",
    body: "We build workflows and platforms designed to generate continuous market leverage long after launch.",
  },
  {
    num: "03",
    title: "Diagnosis First",
    body: "We pinpoint the commercial constraint holding back revenue before recommending what to build.",
  },
  {
    num: "04",
    title: "Senior Execution",
    body: "Direct accountability without junior hand-offs, operating as a true extension of leadership.",
  },
] as const;

// Exact verified metrics from src/components/sections/About.tsx
const studioMetrics = [
  { value: "04", label: "Disciplines"},
  { value: "05", label: "Sectors"},
  { value: "05", label: "Step Method"},
] as const;

function DesktopStudioParallax({
  targetRef,
  children,
}: {
  targetRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const studioParallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <motion.div
      style={{ y: studioParallaxY }}
      className="h-full w-full will-change-transform lg:scale-[1.08]"
    >
      {children}
    </motion.div>
  );
}

export function AboutImmersivePage() {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const studioRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const studioImage = (
    <img
      src={imgStudio}
      alt="Cravent team collaborating inside the Puducherry studio"
      width={1600}
      height={900}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-[74%_center]"
    />
  );

  return (
    <div className="bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
      {/* 1. ATMOSPHERIC WEBGL SILK HERO — Original Verified Copy Over Fluid Cobalt Light Field */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative isolate flex min-h-[100svh] max-h-[960px] flex-col justify-between overflow-hidden bg-[#F0F0F0] text-[#05121F] transition-colors duration-300"
      >
        <CraventSilkFieldCanvas reducedMotion={prefersReducedMotion} />

        {/* Subtle Left Reading Scrim for Guaranteed Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(240,240,240,0.72) 0%, rgba(240,240,240,0.32) 48%, rgba(240,240,240,0) 78%)",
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
              <span className="text-[#004CE0]">About Cravent</span>
            </nav>

            <h1
              id="about-hero-heading"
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
                  Built for businesses{""}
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
                  that want to move forward.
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
              Cravent combines branding, marketing, business development, strategy, and technology
              into one connected growth practice. We build the creative, strategic, and technical
              systems needed for the next stage.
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
                <span className="relative z-10">Book a Growth Audit</span>
                <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
              </Link>

              <a
                href="#about-principles"
                className="group inline-flex min-h-[48px] touch-manipulation items-center gap-1.5 px-1 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
              >
                <span className="border-b border-[#111B4B]/40 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                  Explore Principles
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Verified Studio Horizon Bar */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-7 sm:px-8 lg:px-12 lg:pb-9">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-[#05121F]/14 pt-5 text-xs font-medium text-[#05121F]/68">
            <span>Branding Agency in Puducherry</span>
            <span className="hidden sm:inline">
              Branding · Marketing · Business Development · Technology
            </span>
            <span>Puducherry, India</span>
          </div>
        </div>
      </section>

      {/* 2. ONE UNIFIED PRACTICE — Full-Bleed Dark Studio Spread + 4 Verified Disciplines (Fits One Window) */}
      <section
        id="about-practice"
        aria-labelledby="about-practice-heading"
        className="relative overflow-x-clip border-t border-[#E8EDFF]/14 bg-[#05121F] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:pb-8 lg:pt-[84px]">
          <div className="border border-[#E8EDFF]/14 bg-[#05121F]">
            <div
              ref={studioRef}
              className="relative overflow-hidden lg:grid lg:min-h-[360px] lg:grid-cols-12 xl:min-h-[420px]"
            >
              {/* Full-Bleed Puducherry Studio Photograph with Desktop-Only Subtle Parallax */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05121F] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
                {isDesktop && !prefersReducedMotion ? (
                  <DesktopStudioParallax targetRef={studioRef}>{studioImage}</DesktopStudioParallax>
                ) : (
                  <div className="h-full w-full">{studioImage}</div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden lg:block"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(5,18,31,0.94) 0%, rgba(5,18,31,0.82) 36%, rgba(5,18,31,0.32) 58%, rgba(5,18,31,0.06) 82%, rgba(5,18,31,0.12) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-24 lg:block"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,18,31,0) 0%, rgba(5,18,31,0.58) 100%)",
                  }}
                />
              </div>

              {/* Left Manifesto Inside Spread — Exact Verified Copy from About.tsx */}
              <div className="relative z-10 flex flex-col justify-between gap-6 border-t border-[#E8EDFF]/14 bg-[#05121F] p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:bg-transparent lg:p-8 xl:p-10">
                <div>
                  <h2
                    id="about-practice-heading"
                    className="font-display text-[clamp(1.85rem,3.2vw,2.95rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white text-balance"
                  >
                    One Unified <span className="text-[#A7B2F3]">Practice.</span>
                  </h2>

                  <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#E8EDFF]/84 sm:text-[15px]">
                    No agency silos, no fragmented teams. Brand, media, go-to-market strategy, and
                    digital infrastructure built to compound together.
                  </p>
                </div>

                {/* Exact Verified Metrics from About.tsx */}
                <div className="grid grid-cols-3 gap-x-6 gap-y-3 border-t border-[#E8EDFF]/16 pt-4">
                  {studioMetrics.map((metric, idx) => (
                    <div key={metric.label}>
                      <span
                        className={cn(
                          "block font-display text-2xl font-bold tabular-nums sm:text-[28px]",
                          idx === 1 ? "text-[#A7B2F3]": "text-white",
                        )}
                      >
                        {metric.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#E8EDFF]/72">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Integrated 4-Discipline Strip — Exact Verified Copy from cravent.ts */}
            <div className="grid grid-cols-1 divide-y divide-[#E8EDFF]/14 border-t border-[#E8EDFF]/14 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {services.map((item, idx) => (
                <Link
                  key={item.num}
                  to={serviceRoutes[idx] ?? "/services"}
                  className={cn(
                    "group flex flex-col justify-start p-5 transition-colors duration-200 hover:bg-[#111B4B]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A7B2F3] lg:p-5 xl:p-6",
                    idx < 2 && "sm:border-b sm:border-[#E8EDFF]/14 lg:border-b-0",
                    idx % 2 === 0 && "sm:border-r sm:border-[#E8EDFF]/14 lg:border-r-0",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold tabular-nums tracking-[0.12em] text-[#A7B2F3]">
                      {item.num}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[#E8EDFF]/45 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A7B2F3]"
                    />
                  </div>
                  <div className="mt-3">
                    <h3 className="font-display text-[15px] font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#A7B2F3]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#E8EDFF]/72">{item.body}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPERATING ARCHITECTURE — Full-Bleed Typographic Statements (Commanding Heading + Illuminating Statements) */}
      <section
        id="about-principles"
        aria-labelledby="about-principles-heading"
        className="relative scroll-mt-0 border-t border-[#05121F]/12 bg-white text-[#05121F] transition-colors duration-300 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:pb-10 lg:pt-[92px]">
          {/* Commanding Section Heading */}
          <div className="flex flex-col gap-4 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                Operating Architecture
              </p>
              <h2
                id="about-principles-heading"
                className="mt-3 font-display text-[clamp(2.15rem,4.3vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.038em] text-[#05121F] text-balance"
              >
                Compounding <span className="text-[#004CE0]">Systems.</span>
              </h2>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#05121F]/74 sm:text-base">
                We operate as a high-conviction growth partner, diagnosing commercial friction
                before engineering the solution.
              </p>
            </div>

            <Link
              to="/work"
              className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 self-start text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] lg:self-end"
            >
              <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                Explore Work
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Full-Width Interactive Typographic Statements (Balanced Below Display H2) */}
          <ol className="divide-y divide-[#05121F]/12 border-y border-[#05121F]/12">
            {operatingPrinciples.map((item, idx) => {
              const isActive = activePrinciple === idx;
              return (
                <li key={item.num} className="relative">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActivePrinciple(idx)}
                    onFocus={() => setActivePrinciple(idx)}
                    onClick={() => setActivePrinciple(idx)}
                    className="group relative grid w-full min-h-[44px] cursor-pointer touch-manipulation grid-cols-1 items-baseline gap-2.5 py-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] sm:py-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-6"
                  >
                    {/* Numeral Index */}
                    <span
                      className={cn(
                        "font-display text-xs font-semibold tabular-nums tracking-[0.14em] transition-colors duration-200 lg:col-span-1",
                        isActive
                          ? "text-[#004CE0]"
                          : "text-[#05121F]/30",
                      )}
                    >
                      {item.num}
                    </span>

                    {/* Principle Title — Subordinate to H2, Illuminates Muted → Cobalt */}
                    <span
                      className={cn(
                        "block font-display text-[clamp(1.4rem,2.45vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.03em] transition-[color,transform] duration-200 ease-out lg:col-span-5",
                        isActive
                          ? "translate-x-0 text-[#004CE0] lg:translate-x-2"
                          : "text-[#05121F]/24 group-hover:text-[#004CE0]/65",
                      )}
                    >
                      {item.title}
                    </span>

                    {/* Verified Original Statement — Illuminates Cleanly Alongside Title */}
                    <span
                      className={cn(
                        "block max-w-[50ch] text-sm leading-relaxed transition-[color,opacity] duration-200 ease-out sm:text-[15px] lg:col-span-6 lg:justify-self-end",
                        isActive
                          ? "text-[#05121F] opacity-100"
                          : "text-[#05121F]/58 opacity-70 lg:opacity-45",
                      )}
                    >
                      {item.body}
                    </span>

                    {/* Precision Full-Width Cobalt Hairline Trace */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-[#004CE0] transition-transform duration-300 ease-out",
                        isActive ? "scale-x-100": "scale-x-0",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. THE CRAVENT APPROACH — Interactive Orbital Compounding Loop (Exact Verified 5-Step Copy) */}
      <CraventApproachLoop />

      {/* 5. CLOSING CONTACT BAND — Exact Verified Copy from Contact.tsx */}
      <section
        id="contact"
        aria-labelledby="about-cta-heading"
        className="relative border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="about-cta-heading"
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
