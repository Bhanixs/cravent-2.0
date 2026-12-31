import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DiagonalGlassRibbon } from "./DiagonalGlassRibbon";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let heroHeight = el.offsetHeight || window.innerHeight;

    const measure = () => {
      heroHeight = el.offsetHeight || window.innerHeight;
    };

    const onScroll = () => {
      const progress = Math.min(1.2, Math.max(0, window.scrollY / Math.max(1, heroHeight)));
      scrollProgressRef.current = progress;
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[100svh] min-h-[680px] max-h-[1020px] flex-col justify-end overflow-hidden bg-[#F0F0F0] text-[#05121F]"
    >
      {/* Sweeping 3D Diagonal Glass Panes + Cursor ASCII Field */}
      <DiagonalGlassRibbon scrollProgressRef={scrollProgressRef} />

      {/* Bottom legibility fade — stronger on mobile so eyebrow & headline read clearly over glass ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] sm:h-[48%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(240,240,240,0) 0%, rgba(240,240,240,0.72) 44%, rgba(240,240,240,0.97) 100%)",
        }}
      />

      {/* Bottom-Anchored Asymmetric Hero Framing */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
        {/* Eyebrow from original Cravent opening */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 flex items-center gap-3"
        >
          <span className="h-[1.5px] w-10 bg-[#004CE0]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111B4B] sm:text-xs">
            Branding &amp; Digital Marketing Agency in Puducherry
          </span>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.28fr_0.72fr] lg:items-end lg:gap-12">
          {/* Bottom-Left: Cravent's Original Opening Copy in Plus Jakarta Sans */}
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(2.35rem,5.9vw,5.35rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[#05121F]">
              <span className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  Your business needs
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.2em] -mb-[0.16em]">
                <motion.span
                  className="block text-[#004CE0]"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  more than an agency.
                </motion.span>
              </span>
            </h1>
          </div>

          {/* Bottom-Right: Value Prop + Sharp Rectangular Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col justify-end lg:pb-2"
          >
            <p className="max-w-md text-sm leading-relaxed text-[#05121F]/80 sm:text-base lg:text-[16.5px]">
              Cravent is a branding, digital marketing, strategy, and technology partner in
              Puducherry—built for ambitious businesses that want identity, acquisition, and digital
              platforms working as one system.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="btn-glass-sweep inline-flex min-h-[44px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
              >
                <span className="relative z-10">Book a Growth Audit</span>
                <ArrowUpRight aria-hidden="true" className="relative z-10 h-4 w-4" />
              </Link>

              <a
                href="#selected-work"
                className="inline-flex min-h-[44px] touch-manipulation items-center gap-2 border border-[#05121F]/25 bg-white/85 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#05121F] backdrop-blur-sm transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#004CE0] hover:bg-[#E8EDFF] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
              >
                <span>View Work</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
