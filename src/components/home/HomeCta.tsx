import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function HomeCta() {
  return (
    <section
      id="start-conversation"
      className="relative scroll-mt-[72px] overflow-hidden border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 bg-[#004CE0]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004CE0]">
                Start a Project
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(1.55rem,5.2vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#05121F]">
              Ready to build
              <br />
              <span className="inline-flex items-center justify-center gap-x-1.5 whitespace-nowrap text-[#004CE0]">
                <span className="font-normal text-[#111B4B]/40">[</span>
                <span>what comes next?</span>
                <span className="font-normal text-[#111B4B]/40">]</span>
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#05121F]/75 sm:text-lg">
              Tell us what you are building, where you are stuck, and what growth would look like
              for your business.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="btn-glass-sweep inline-flex min-h-[48px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-8 py-4 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <span className="relative z-10">Start a Conversation</span>
                <ArrowUpRight aria-hidden="true" className="relative z-10 h-4 w-4" />
              </Link>

              <Link
                to="/work"
                className="inline-flex min-h-[48px] touch-manipulation items-center gap-2 border border-[#05121F]/20 bg-[#F0F0F0] px-7 py-4 text-sm font-medium text-[#05121F] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#004CE0] hover:bg-[#E8EDFF] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <span>Explore Case Studies</span>
              </Link>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-y-1 border-t border-[#05121F]/10 pt-6 text-xs font-medium text-[#05121F]/65 sm:flex-row sm:gap-x-5">
              <span className="inline-flex min-h-[32px] items-center sm:min-h-0">
                Puducherry, India
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <a
                href="mailto:info@cravent.in"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#004CE0] sm:min-h-0"
              >
                info@cravent.in
              </a>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <a
                href="tel:+918778345901"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#004CE0] sm:min-h-0"
              >
                +91 87783 45901
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
