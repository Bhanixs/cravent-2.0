import { useState } from "react";
import { approach, techStack } from "@/content/cravent";
import { cn } from "@/lib/utils";

const clientLogos = [
  { name: "Arkisan", src: "/assets/logos/arkisan.png" },
  { name: "Divyam", src: "/assets/logos/divyam.png" },
  { name: "Erthaloka", src: "/assets/logos/erthaloka.png" },
  { name: "Valonk", src: "/assets/logos/valonk.png" },
  { name: "Honey Pop", src: "/assets/logos/Honey Pop.png" },
  { name: "KH International", src: "/assets/logos/KH International.png" },
  { name: "Vivium", src: "/assets/logos/vivium.png" },
  { name: "XplorED", src: "/assets/logos/xplored.png" },
  { name: "MOFRA", src: "/assets/logos/mofra.png" },
  { name: "SPARC", src: "/assets/logos/sparc.png" },
];

export function HomeApproach() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="approach"
      className="relative border-t border-[#05121F]/12 bg-[#F0F0F0] text-[#05121F]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        {/* Heading */}
        <div className="grid gap-6 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-[#004CE0]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004CE0]">
                Our Approach
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#05121F]">
              Creative thinking.
              <br />
              <span className="text-[#004CE0]">Structured execution.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#05121F]/70 lg:ml-auto lg:text-right">
            Every engagement follows a clear five-stage loop—connecting research and brand clarity
            directly to launch systems and ongoing market improvement.
          </p>
        </div>

        {/* 5-Stage Interactive Hairline Step Grid */}
        <div className="grid border-t border-l border-[#05121F]/12 bg-white sm:grid-cols-2 lg:grid-cols-5">
          {approach.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                className={cn(
                  "group relative flex min-h-[220px] flex-col justify-between border-r border-b border-[#05121F]/12 p-6 text-left transition-colors duration-300",
                  isActive ? "bg-[#111B4B] text-white" : "bg-white text-[#05121F] hover:bg-[#E8EDFF]",
                )}
              >
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-[3px] transition-opacity",
                    isActive ? "bg-[#004CE0] opacity-100" : "opacity-0",
                  )}
                />
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-xs font-semibold tracking-[0.14em]",
                      isActive ? "text-[#A7B2F3]" : "text-[#004CE0]",
                    )}
                  >
                    {item.step}
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2",
                      isActive ? "bg-[#A7B2F3]" : "bg-[#05121F]/15",
                    )}
                  />
                </div>

                <div>
                  <h3
                    className={cn(
                      "font-display text-2xl font-bold tracking-[-0.025em]",
                      isActive ? "text-white" : "text-[#05121F]",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      isActive ? "text-[#E8EDFF]/80" : "text-[#05121F]/70",
                    )}
                  >
                    {item.body}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Connected Architecture Strip (Dark Blue Night Bar) */}
        <div className="mt-12 border border-[#05121F]/12 bg-[#05121F] text-white">
          <div className="grid border-b border-[#E8EDFF]/12 lg:grid-cols-12">
            <div className="border-b border-[#E8EDFF]/12 p-7 sm:p-9 lg:col-span-5 lg:border-b-0 lg:border-r">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                Integrated Growth Stack
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                Six layers working together, never in silos.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E8EDFF]/70">
                When identity, campaigns, sales pipelines, CRM, web platforms, and analytics share
                one architecture, every marketing rupee compounds.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:col-span-7">
              {techStack.map((layer, idx) => (
                <div
                  key={layer}
                  className="flex flex-col justify-between border-b border-r border-[#E8EDFF]/12 p-6 transition-colors hover:bg-[#111B4B]"
                >
                  <span className="text-xs font-medium text-[#A7B2F3]">0{idx + 1}</span>
                  <span className="mt-6 font-display text-lg font-semibold text-white">
                    {layer}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Logos Roster */}
          <div className="p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                Brands &amp; Organisations We&apos;ve Built With
              </span>
              <span className="text-xs text-[#E8EDFF]/55">10+ Industries · India &amp; Global</span>
            </div>
            <div className="grid grid-cols-2 border-t border-l border-[#E8EDFF]/12 sm:grid-cols-5">
              {clientLogos.map((client) => (
                <div
                  key={client.name}
                  className="flex h-24 items-center justify-center border-r border-b border-[#E8EDFF]/12 bg-white px-5 py-4 transition-colors hover:bg-[#E8EDFF]"
                >
                  <img
                    src={client.src}
                    alt={client.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-11 max-w-[120px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
