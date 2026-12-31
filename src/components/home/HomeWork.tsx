import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { work } from "@/content/cravent";
import type { WorkCategory } from "@/components/sections/Work";
import imgBranding from "@/assets/showcase/work-branding.jpg";
import imgMarketing from "@/assets/showcase/work-marketing.jpg";
import imgStrategy from "@/assets/showcase/work-strategy.jpg";
import imgTechnology from "@/assets/showcase/work-technology.jpg";

const workCollections: {
  num: string;
  domain: WorkCategory;
  title: string;
  image: string;
}[] = [
  {
    num: "01",
    domain: "Branding",
    title: "Branding",
    image: imgBranding,
  },
  {
    num: "02",
    domain: "Marketing",
    title: "Marketing",
    image: imgMarketing,
  },
  {
    num: "03",
    domain: "Business Development",
    title: "Business Development",
    image: imgStrategy,
  },
  {
    num: "04",
    domain: "Technology",
    title: "Technology",
    image: imgTechnology,
  },
];

function WorkCards() {
  return (
    <>
      {workCollections.map((item) => {
        const count = work.filter((p) => p.domain === item.domain).length;
        return (
          <Link
            key={item.domain}
            to="/work"
            search={{ domain: item.domain }}
            className="group block w-[82vw] max-w-[680px] shrink-0 snap-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F0F0F0] sm:w-[66vw] lg:w-[50vw] lg:max-w-[700px]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#05121F]">
              <img
                src={item.image}
                alt={`${item.title} projects by Cravent`}
                width={1376}
                height={774}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4 sm:mt-5">
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#004CE0]">
                  {item.num}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#05121F] transition-colors duration-200 group-hover:text-[#004CE0] sm:text-[28px]">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#05121F]/60 transition-colors group-hover:text-[#004CE0]">
                <span>{count} projects</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
            </div>
          </Link>
        );
      })}
    </>
  );
}

function DesktopStickyWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTravel, setMaxTravel] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;
      const travel = Math.max(0, track.scrollWidth - vp.clientWidth);
      setMaxTravel(travel);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.06, 0.94], [0, -maxTravel]);
  const progressScaleX = useTransform(scrollYProgress, [0.06, 0.94], [0.25, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const norm = Math.min(1, Math.max(0, (latest - 0.06) / 0.88));
    const idx = Math.min(workCollections.length - 1, Math.floor(norm * workCollections.length));
    setActiveIndex(idx);
  });

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      className="relative scroll-mt-[72px] border-t border-[#05121F]/10 bg-[#F0F0F0] text-[#05121F] lg:h-[260svh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          {/* Header Row */}
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-10">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 bg-[#004CE0]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#111B4B]">
                  Selected Work · {workCollections[activeIndex]?.num ?? "01"} / 04
                </span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1] tracking-[-0.04em] text-[#05121F]">
                Work that speaks
                <span className="text-[#004CE0]"> first.</span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex min-h-[44px] touch-manipulation items-center gap-2 self-start border-b border-[#05121F]/30 pb-1.5 text-sm font-semibold text-[#05121F] transition-colors hover:border-[#004CE0] hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F0F0F0] sm:self-end"
            >
              <span>View all work</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div ref={viewportRef} className="overflow-hidden pb-0">
            <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 lg:gap-8">
              <WorkCards />
            </motion.div>
          </div>

          {/* Subtle Scroll Progress Rail */}
          <div className="mt-8 hidden items-center justify-between gap-6 lg:flex">
            <div className="relative h-[2px] flex-1 overflow-hidden bg-[#05121F]/12">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                className="absolute inset-0 bg-[#004CE0]"
              />
            </div>
            <div className="flex items-center gap-5 text-xs font-semibold tracking-[0.12em]">
              {workCollections.map((item, idx) => (
                <span
                  key={item.domain}
                  className={
                    idx === activeIndex ? "text-[#004CE0]" : "text-[#05121F]/35 transition-colors"
                  }
                >
                  {item.num} {item.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileSwipeWork() {
  return (
    <section
      id="selected-work"
      className="relative scroll-mt-[72px] border-t border-[#05121F]/10 bg-[#F0F0F0] text-[#05121F]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        {/* Header Row */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 bg-[#004CE0]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#111B4B]">
                Selected Work · 01 / 04
              </span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1] tracking-[-0.04em] text-[#05121F]">
              Work that speaks
              <span className="text-[#004CE0]"> first.</span>
            </h2>
          </div>

          <Link
            to="/work"
            className="group inline-flex min-h-[44px] touch-manipulation items-center gap-2 self-start border-b border-[#05121F]/30 pb-1.5 text-sm font-semibold text-[#05121F] transition-colors hover:border-[#004CE0] hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F0F0F0] sm:self-end"
          >
            <span>View all work</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="snap-x snap-mandatory overflow-x-auto pb-4">
          <div className="flex w-max gap-6 lg:gap-8">
            <WorkCards />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeWork() {
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (isDesktop && !prefersReducedMotion) {
    return <DesktopStickyWork />;
  }

  return <MobileSwipeWork />;
}
