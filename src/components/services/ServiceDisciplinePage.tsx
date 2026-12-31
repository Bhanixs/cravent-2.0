import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { approach, work, type WorkItem } from "@/content/cravent";
import { cn } from "@/lib/utils";

import logoArkisan from "@/assets/logos/arkisan.png";
import logoCravent from "@/assets/logos/cravent.png";
import logoDivyam from "@/assets/logos/divyam.png";
import logoErthaloka from "@/assets/logos/erthaloka.png";
import logoHoneyPop from "@/assets/logos/Honey Pop.png";
import logoJeevarasai from "@/assets/logos/jeevarasi.png";
import logoKh from "@/assets/logos/KH International.png";
import logoLycee from "@/assets/logos/lycee franchis.png";
import logoMofra from "@/assets/logos/mofra.png";
import logoSparc from "@/assets/logos/sparc.png";
import logoTravellers from "@/assets/logos/travellers triibe.png";
import logoValonk from "@/assets/logos/valonk.png";
import logoVivium from "@/assets/logos/vivium.png";
import logoXplored from "@/assets/logos/xplored.png";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const brandLogosByName: Record<string, string> = {
  Arkisan: logoArkisan,
  Cravent: logoCravent,
  Divyam: logoDivyam,
  Erthaloka: logoErthaloka,
  "Honey Pop": logoHoneyPop,
  Jeevarasai: logoJeevarasai,
  "KH International": logoKh,
  "Lycée Français International": logoLycee,
  MOFRA: logoMofra,
  SPARC: logoSparc,
  "Travellers Tribe": logoTravellers,
  Valonk: logoValonk,
  Vivium: logoVivium,
  XplorED: logoXplored,
};

export type ServiceSectorRoute =
  | "/branding-agency-for-startups"
  | "/industries/construction-branding-agency"
  | "/industries/fashion-branding-agency"
  | "/industries/hospitality-branding-agency"
  | "/marketing-agency-startups"
  | "/marketing-agency-construction-architecture"
  | "/marketing-agency-fashion"
  | "/marketing-agency-hospitality"
  | "/web-app-development-startups"
  | "/web-app-development-construction-architecture"
  | "/web-app-development-fashion"
  | "/web-app-development-hospitality"
  | "/industries";

export interface ServiceSectorLinkItem {
  num: string;
  title: string;
  detail: string;
  image: string;
  imageAlt: string;
  to: ServiceSectorRoute;
}

export interface ServiceDisciplineConfig {
  idPrefix: string;
  breadcrumbLabel: string;
  domain: WorkItem["domain"];
  heroHeading: string;
  heroLead: string;
  heroPrimaryCta: string;
  heroImage: string;
  heroImageAlt: string;
  scopeLead: string;
  scopeItems: readonly string[];
  sectorLinks: readonly ServiceSectorLinkItem[];
}

export function ServiceDisciplinePage({ config }: { config: ServiceDisciplineConfig }) {
  const [showAllWork, setShowAllWork] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const domainProjects = work.filter((item) => item.domain === config.domain);
  const visibleProjects = showAllWork ? domainProjects : domainProjects.slice(0, 6);

  return (
    <div className="bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
      {/* 1. EDITORIAL SPLIT HERO — Exact Verified Copy From cravent.ts */}
      <section
        aria-labelledby={`${config.idPrefix}-hero-heading`}
        className="relative overflow-x-clip bg-[#F0F0F0] text-[#05121F] transition-colors duration-300 lg:flex lg:min-h-[100svh] lg:max-h-[960px] lg:flex-col lg:justify-center"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-14 pt-[118px] sm:px-8 sm:pb-16 sm:pt-[120px] lg:px-12 lg:pb-12 lg:pt-[100px]">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            <div className="flex flex-col lg:col-span-6">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-2 text-xs font-medium"
              >
                <Link
                  to="/services"
                  className="text-[#05121F]/62 transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  Services
                </Link>
                <span aria-hidden="true"className="text-[#05121F]/35">
                  /
                </span>
                <span className="text-[#004CE0]">{config.breadcrumbLabel}</span>
              </nav>

              <h1
                id={`${config.idPrefix}-hero-heading`}
                className="font-display text-[clamp(2.35rem,4.9vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#05121F] text-balance"
              >
                <span className="block overflow-hidden pb-[0.16em] -mb-[0.14em]">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? { y: "0%"} : { y: "100%"}}
                    animate={{ y: "0%"}}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.65,
                      delay: 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    {config.heroHeading}
                  </motion.span>
                </span>
              </h1>

              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#05121F]/76 sm:text-[17px]">
                {config.heroLead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="btn-glass-sweep inline-flex min-h-[48px] touch-manipulation items-center gap-2.5 bg-[#004CE0] px-6 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                >
                  <span className="relative z-10">{config.heroPrimaryCta}</span>
                  <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                </Link>

                <a
                  href={`#${config.idPrefix}-work`}
                  className="group inline-flex min-h-[48px] touch-manipulation items-center gap-1.5 px-1 text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                >
                  <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors duration-200 group-hover:border-[#004CE0]">
                    View {domainProjects.length} projects
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#05121F]/14 pt-6">
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums tracking-[-0.03em] text-[#05121F] sm:text-3xl">
                    {String(domainProjects.length).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[#05121F]/65">
                    Case studies
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums tracking-[-0.03em] text-[#004CE0] sm:text-3xl">
                    {config.scopeItems.length}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[#05121F]/65">
                    Capabilities
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold tabular-nums tracking-[-0.03em] text-[#05121F] sm:text-3xl">
                    0{approach.length}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[#05121F]/65">
                    Step Method
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#05121F]/14 bg-[#05121F] lg:aspect-[6/5] xl:aspect-[16/12]">
                <img
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  width={1376}
                  height={774}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED CAPABILITIES DIRECTORY — Exact serviceSections.items From cravent.ts */}
      <section
        id={`${config.idPrefix}-capabilities`}
        aria-labelledby={`${config.idPrefix}-scope-heading`}
        className="relative scroll-mt-0 overflow-x-clip border-t border-[#E8EDFF]/12 bg-[#05121F] text-white"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                {config.breadcrumbLabel}
              </p>
              <h2
                id={`${config.idPrefix}-scope-heading`}
                className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white text-balance"
              >
                Scope &amp; <span className="text-[#A7B2F3]">Capabilities.</span>
              </h2>
              <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#E8EDFF]/78 sm:text-base">
                {config.scopeLead}
              </p>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Link
                to="/contact"
                className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 text-sm font-medium text-[#A7B2F3] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05121F]"
              >
                <span className="border-b border-[#A7B2F3]/40 pb-0.5 transition-colors duration-200 group-hover:border-white">
                  Book a Growth Audit
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <ol className="grid grid-cols-1 border-l border-t border-[#E8EDFF]/14 sm:grid-cols-2 lg:grid-cols-3">
            {config.scopeItems.map((item, idx) => (
              <li
                key={item}
                className="flex items-baseline gap-4 border-b border-r border-[#E8EDFF]/14 bg-[#05121F] px-6 py-5 transition-colors duration-200 hover:bg-[#111B4B]/55 sm:px-7 sm:py-6"
              >
                <span className="font-display text-xs font-semibold tabular-nums tracking-[0.12em] text-[#A7B2F3]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-base font-semibold tracking-[-0.015em] text-white">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. REAL CRAVENT CASE STUDIES & PORTFOLIOS — Exact work[] Entries */}
      <section
        id={`${config.idPrefix}-work`}
        aria-labelledby={`${config.idPrefix}-work-heading`}
        className="relative scroll-mt-16 border-t border-[#05121F]/12 bg-white text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                Selected Work
              </p>
              <h2
                id={`${config.idPrefix}-work-heading`}
                className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.032em] text-[#05121F] text-balance"
              >
                {config.breadcrumbLabel}{""}
                <span className="text-[#004CE0]">Projects.</span>
              </h2>
            </div>

            <Link
              to="/work"
              search={{ domain: config.domain }}
              className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 self-start text-sm font-medium text-[#111B4B] transition-colors duration-200 hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-4 focus-visible:ring-offset-white sm:self-end"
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

          <div className="grid grid-cols-1 border-l border-t border-[#05121F]/14 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => {
              const logoSrc = brandLogosByName[project.name];
              const topHighlight = project.highlights?.[0];
              return (
                <Link
                  key={project.slug}
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  className="group flex flex-col justify-between border-b border-r border-[#05121F]/14 bg-white p-6 transition-[background-color,transform] duration-200 ease-out hover:bg-[#E8EDFF]/55 active:scale-[0.99] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 items-center">
                        {logoSrc ? (
                          <div className="flex h-10 items-center border border-[#05121F]/10 bg-white px-3 py-1.5">
                            <img
                              src={logoSrc}
                              alt={`${project.name} logo`}
                              width={120}
                              height={32}
                              decoding="async"
                              className="max-h-7 w-auto max-w-[116px] object-contain"
                            />
                          </div>
                        ) : (
                          <span className="font-display text-base font-bold text-[#05121F]">
                            {project.name}
                          </span>
                        )}
                      </div>

                      <span className="text-xs font-semibold tabular-nums text-[#05121F]/62">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[#05121F] transition-colors duration-200 group-hover:text-[#004CE0]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#004CE0]">
                      {project.industry}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#05121F]/74">
                      {project.focus}
                    </p>

                    {topHighlight && (
                      <p className="mt-4 border-t border-[#05121F]/10 pt-3 text-xs font-medium leading-relaxed text-[#111B4B]">
                        {topHighlight}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#05121F]/10 pt-4">
                    <span className="min-w-0 truncate text-xs font-medium text-[#05121F]/62">
                      {project.scope}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#111B4B] transition-colors group-hover:text-[#004CE0]">
                      <span>View project</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {domainProjects.length > 6 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllWork((prev) => !prev)}
                className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-2 border border-[#05121F]/18 bg-[#F0F0F0] px-6 py-2.5 text-sm font-medium text-[#05121F] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#004CE0] hover:bg-[#E8EDFF] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
              >
                <span>
                  {showAllWork
                    ? "Show featured 6 projects"
                    : `View all ${domainProjects.length} projects`}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. THE CRAVENT APPROACH — Exact Verified 5-Step Pipeline From cravent.ts */}
      <section
        aria-labelledby={`${config.idPrefix}-process-heading`}
        className="relative border-t border-[#05121F]/12 bg-[#F0F0F0] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                The Cravent approach
              </p>
              <h2
                id={`${config.idPrefix}-process-heading`}
                className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.032em] text-[#05121F] text-balance"
              >
                Understand to <span className="text-[#004CE0]">Improve.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end lg:text-right">
              <p className="max-w-md text-sm leading-relaxed text-[#05121F]/74 sm:text-base">
                A disciplined, five-step delivery pipeline engineered to turn commercial
                opportunities into compounding assets.
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-1 divide-y divide-[#05121F]/14 border border-[#05121F]/14 bg-white md:grid-cols-2 md:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {approach.map((stage, idx) => (
              <li
                key={stage.step}
                className={cn(
                  "flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#E8EDFF]/50 sm:p-7",
                  idx < 4 &&
                    "md:border-b md:border-[#05121F]/14 lg:border-b-0",
                  idx % 2 === 0 &&
                    "md:border-r md:border-[#05121F]/14 lg:border-r-0",
                )}
              >
                <div>
                  <span className="font-display text-2xl font-bold tabular-nums tracking-[-0.03em] text-[#004CE0]">
                    {stage.step}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-[#05121F]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#05121F]/74">
                    {stage.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE — Links to Existing Sector Routes Using Verified Copy */}
      <section
        aria-labelledby={`${config.idPrefix}-sectors-heading`}
        className="relative border-t border-[#E8EDFF]/12 bg-[#05121F] text-white"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                Industries
              </p>
              <h2
                id={`${config.idPrefix}-sectors-heading`}
                className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white text-balance"
              >
                Sectors we <span className="text-[#A7B2F3]">build in.</span>
              </h2>
            </div>

            <Link
              to="/industries"
              className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 self-start text-sm font-medium text-[#A7B2F3] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05121F] sm:self-end"
            >
              <span className="border-b border-[#A7B2F3]/40 pb-0.5 transition-colors duration-200 group-hover:border-white">
                All industries
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.sectorLinks.map((sector) => (
              <Link
                key={sector.num}
                to={sector.to}
                className="group flex flex-col border border-[#E8EDFF]/14 bg-[#05121F] transition-[border-color,background-color,transform] duration-200 ease-out hover:border-[#A7B2F3]/45 hover:bg-[#111B4B]/45 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7B2F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05121F]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8EDFF]/14 bg-[#111B4B]">
                  <img
                    src={sector.image}
                    alt={sector.imageAlt}
                    width={1376}
                    height={774}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tabular-nums text-[#A7B2F3]">
                        {sector.num}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[#E8EDFF]/45 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-white transition-colors duration-200 group-hover:text-[#A7B2F3]">
                      {sector.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#E8EDFF]/74">
                      {sector.detail}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CONTACT BAND — Exact Verified Copy From Contact.tsx */}
      <section
        aria-labelledby={`${config.idPrefix}-cta-heading`}
        className="relative border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id={`${config.idPrefix}-cta-heading`}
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
