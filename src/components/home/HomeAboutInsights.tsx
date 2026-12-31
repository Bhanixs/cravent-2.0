import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { insights } from "@/content/cravent";
import imgStudio from "@/assets/showcase/about-studio.jpg";

// Exact verified principles from src/components/sections/About.tsx
const agencyPrinciples = [
  {
    num: "01",
    label: "Connected Practice",
    detail:
      "No silos between brand, marketing, strategy, and technology. Everything reinforces the whole.",
  },
  {
    num: "02",
    label: "Compounding Assets",
    detail:
      "We build workflows and platforms designed to generate continuous market leverage long after launch.",
  },
  {
    num: "03",
    label: "Diagnosis First",
    detail:
      "We pinpoint the commercial constraint holding back revenue before recommending what to build.",
  },
  {
    num: "04",
    label: "Senior Execution",
    detail:
      "Direct accountability without junior hand-offs, operating as a true extension of leadership.",
  },
] as const;

function DesktopParallaxFrame({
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
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <motion.div
      style={{ y: parallaxY }}
      className="h-full w-full will-change-transform lg:scale-[1.08]"
    >
      {children}
    </motion.div>
  );
}

export function HomeAboutInsights() {
  const spreadRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(false);
  const featuredInsights = insights.slice(0, 3);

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
    <section
      id="about-cravent"
      aria-labelledby="about-cravent-heading"
      className="relative scroll-mt-[72px] overflow-x-clip border-t border-[#E8EDFF]/14 bg-[#05121F] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-12 h-[560px] w-[720px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,76,224,0.14) 0%, rgba(17,27,75,0.08) 46%, transparent 74%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 pt-[92px] sm:px-8 sm:pb-20 sm:pt-[96px] lg:px-12 lg:pb-24 lg:pt-[104px]">
        {/* Full-Width Studio Spread + Exact Verified 4 Principles Rail */}
        <div className="border border-[#E8EDFF]/14 bg-[#05121F]">
          <div
            ref={spreadRef}
            className="relative overflow-hidden lg:grid lg:min-h-[520px] lg:grid-cols-12 xl:min-h-[560px]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05121F] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
              {isDesktop && !prefersReducedMotion ? (
                <DesktopParallaxFrame targetRef={spreadRef}>{studioImage}</DesktopParallaxFrame>
              ) : (
                <div className="h-full w-full">{studioImage}</div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden lg:block"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(5,18,31,0.94) 0%, rgba(5,18,31,0.82) 34%, rgba(5,18,31,0.34) 56%, rgba(5,18,31,0.06) 80%, rgba(5,18,31,0.12) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 lg:block"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,18,31,0) 0%, rgba(5,18,31,0.58) 100%)",
                }}
              />
            </div>

            {/* Exact Verified Copy From about.tsx & About.tsx */}
            <div className="relative z-10 flex flex-col justify-between gap-8 border-t border-[#E8EDFF]/14 bg-[#05121F] p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:bg-transparent lg:p-11 xl:p-12">
              <div>
                <h2
                  id="about-cravent-heading"
                  className="font-display text-[clamp(1.9rem,3.25vw,3rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white text-balance"
                >
                  Built for businesses{" "}
                  <span className="text-[#A7B2F3]">that want to move forward.</span>
                </h2>

                <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-[#E8EDFF]/84 sm:text-[15.5px]">
                  Cravent combines branding, marketing, business development, strategy, and
                  technology into one connected growth practice. We build the creative, strategic,
                  and technical systems needed for the next stage.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5">
                  <Link
                    to="/about"
                    className="btn-glass-sweep inline-flex min-h-[44px] touch-manipulation items-center gap-2 border border-[#A7B2F3]/30 bg-[#004CE0] px-5 py-2.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05121F]"
                  >
                    <span className="relative z-10">More about Cravent</span>
                    <ArrowUpRight aria-hidden="true" className="relative z-10 h-4 w-4" />
                  </Link>

                  <Link
                    to="/contact"
                    className="group inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 text-sm font-medium text-[#E8EDFF]/88 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05121F]"
                  >
                    <span className="border-b border-[#E8EDFF]/35 pb-0.5 transition-colors duration-200 group-hover:border-white">
                      Book a Growth Audit
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t border-[#E8EDFF]/16 pt-4 text-xs font-medium text-[#E8EDFF]/76">
                <span className="text-white">Puducherry, India</span>
                <span aria-hidden="true" className="text-[#A7B2F3]/55">
                  /
                </span>
                <span className="tabular-nums">04 Disciplines</span>
                <span aria-hidden="true" className="text-[#A7B2F3]/55">
                  /
                </span>
                <span className="tabular-nums">05 Sectors</span>
                <span aria-hidden="true" className="text-[#A7B2F3]/55">
                  /
                </span>
                <span className="tabular-nums">05 Step Method</span>
              </div>
            </div>
          </div>

          {/* Exact Verified 4 Principles From About.tsx */}
          <div className="grid grid-cols-1 divide-y divide-[#E8EDFF]/14 border-t border-[#E8EDFF]/14 bg-[#111B4B]/28 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {agencyPrinciples.map((pillar, idx) => (
              <div
                key={pillar.num}
                className={`group p-6 transition-colors duration-200 hover:bg-[#111B4B]/60 sm:p-7 ${idx < 2 ? "sm:border-b sm:border-[#E8EDFF]/14 lg:border-b-0" : ""} ${idx % 2 === 0 ? "sm:border-r sm:border-[#E8EDFF]/14 lg:border-r-0" : ""}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tabular-nums tracking-[0.1em] text-[#A7B2F3]">
                    {pillar.num}
                  </span>
                  <h3 className="font-display text-base font-bold tracking-[-0.02em] text-white">
                    {pillar.label}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#E8EDFF]/76 sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Exact Verified Perspectives From insights[] in cravent.ts */}
        <div className="mt-10 lg:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
            <div className="flex items-baseline gap-3">
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
                Insights
              </h3>
              <span className="text-xs font-medium tabular-nums text-[#A7B2F3]">
                0{featuredInsights.length} featured
              </span>
            </div>

            <Link
              to="/insights"
              className="group inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 text-sm font-medium text-[#A7B2F3] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05121F]"
            >
              <span className="border-b border-[#A7B2F3]/40 pb-0.5 transition-colors duration-200 group-hover:border-white">
                All insights
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E8EDFF]/14 border border-[#E8EDFF]/14 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {featuredInsights.map((post, idx) => (
              <Link
                key={post.title}
                to="/insights"
                className="group flex flex-col justify-between bg-[#05121F] p-6 transition-[background-color,transform] duration-200 ease-out hover:bg-[#111B4B]/55 active:scale-[0.99] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A7B2F3] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#A7B2F3]">{post.category}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#E8EDFF]/45 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    />
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-white transition-colors duration-200 group-hover:text-[#A7B2F3]">
                    {post.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8EDFF]/72">{post.body}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#E8EDFF]/62 transition-colors duration-200 group-hover:text-white">
                  <span>0{idx + 1}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
