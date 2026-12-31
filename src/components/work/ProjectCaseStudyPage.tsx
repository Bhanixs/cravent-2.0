import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { WorkItem } from "@/content/cravent";
import { cn } from "@/lib/utils";

const ProjectPdfDeck = lazy(() =>
  import("./ProjectPdfDeck").then((m) => ({
    default: m.ProjectPdfDeck,
  })),
);

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PROJECT_LOGO_MAP: Record<string, string> = {
  arkisan: "/assets/logos/arkisan.png",
  cravent: "/assets/logos/cravent.png",
  divyam: "/assets/logos/divyam.png",
  erthaloka: "/assets/logos/erthaloka.png",
  "honey pop": "/assets/logos/Honey Pop.png",
  jeevarasai: "/assets/logos/jeevarasi.png",
  jeevarasi: "/assets/logos/jeevarasi.png",
  "kh international": "/assets/logos/KH International.png",
  "lycée français international": "/assets/logos/lycee franchis.png",
  "lycee francais international": "/assets/logos/lycee franchis.png",
  "lycee francais": "/assets/logos/lycee franchis.png",
  "travellers tribe": "/assets/logos/travellers triibe.png",
  "travellers triibe": "/assets/logos/travellers triibe.png",
  valonk: "/assets/logos/valonk.png",
  vivium: "/assets/logos/vivium.png",
  sparc: "/assets/logos/sparc.png",
  vedashrama: "/assets/logos/vedhasramam.png",
  xplored: "/assets/logos/xplored.png",
  "akshara vidyaashram": "/assets/logos/akshara_vidyaashram.png",
  mofra: "/assets/logos/mofra.png",
};

function getProjectLogo(projectName: string): string | undefined {
  const norm = projectName.toLowerCase().trim();
  if (PROJECT_LOGO_MAP[norm]) return PROJECT_LOGO_MAP[norm];
  for (const [key, path] of Object.entries(PROJECT_LOGO_MAP)) {
    if (norm.includes(key) || key.includes(norm)) {
      return path;
    }
  }
  return undefined;
}

// Verbatim facts extracted strictly from repository sources for Arkisan:
// - public/assets/portfolio/branding/Arkisan Portfolio2.pdf
// - src/components/construction-branding/data.ts
const ARKISAN_COLORS = ["#374A67", "#F4F4F4", "#2F2F2F", "#B87333"] as const;

const ARKISAN_BRANDING_META = {
  tagline: "Modern.Strong.Reliable",
  whoWeAre: [
    "Arkisan is a forward-thinking home construction company rooted in engineering precision and ethical practices. Founded with the mission to restore dignity and professionalism to India’s home-building process, we bring structure, reliability, and transparency to what is often a chaotic and unregulated experience.",
    "At Arkisan, we don’t just build homes — we build trust, stability, and the future of every family we work with.",
  ],
  colors: ARKISAN_COLORS,
  typography: [
    { family: "GARET", weight: "Bold", size: "80 PT"},
    { family: "OPEN SANS", weight: "Regular", size: "14 PT"},
  ],
  services: "Strategy, logo, identity, digital assets, UI/UX, motion storytelling",
} as const;

function shortDomainLabel(domain: WorkItem["domain"]): string {
  return domain === "Business Development"? "Business Dev": domain;
}

export function ProjectCaseStudyPage({
  project,
  allBrandVersions,
  otherDomainVersions,
}: {
  project: WorkItem;
  allBrandVersions: WorkItem[];
  otherDomainVersions: WorkItem[];
}) {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    setMounted(true);
  }, []);

  const logoUrl = getProjectLogo(project.name);
  const isArkisan = project.name.toLowerCase() === "arkisan";
  const arkisanBrandMeta = project.slug === "arkisan-branding"? ARKISAN_BRANDING_META : null;

  const scopeItems = project.scope
    .split("·")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
      {/* 1. ARCHITECTURAL SPLIT HERO */}
      <section
        aria-labelledby="project-hero-heading"
        className="relative overflow-x-clip bg-[#F0F0F0] text-[#05121F] transition-colors duration-300 lg:flex lg:min-h-[100svh] lg:max-h-[960px] lg:flex-col lg:justify-center"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-14 pt-[114px] sm:px-8 sm:pb-16 sm:pt-[120px] lg:px-12 lg:pb-12 lg:pt-[96px]">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Verified Positioning Column */}
            <div className="flex flex-col lg:col-span-6">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium"
              >
                <Link
                  to="/work"
                  className="text-[#05121F]/62 transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  Work
                </Link>
                <span aria-hidden="true"className="text-[#05121F]/35">
                  /
                </span>
                <Link
                  to="/work"
                  search={{ domain: project.domain }}
                  className="text-[#05121F]/62 transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  {project.domain}
                </Link>
                <span aria-hidden="true"className="text-[#05121F]/35">
                  /
                </span>
                <span className="text-[#004CE0]">{project.name}</span>
              </nav>

              <h1
                id="project-hero-heading"
                className="font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-bold leading-[1.0] tracking-[-0.042em] text-[#05121F] text-balance"
              >
                <span className="block overflow-hidden pb-[0.14em] -mb-[0.12em]">
                  <motion.span
                    key={project.slug}
                    className="block"
                    initial={prefersReducedMotion ? { y: "0%"} : { y: "100%"}}
                    animate={{ y: "0%"}}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.65,
                      delay: 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    {project.name}
                  </motion.span>
                </span>
              </h1>

              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                {arkisanBrandMeta
                  ? `${arkisanBrandMeta.tagline} · ${project.industry}`
                  : project.industry}
              </p>

              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#05121F]/78">
                {project.description ?? project.focus}
              </p>

              {/* Actions + Dynamic Track Switcher */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {project.pdf ? (
                  <a
                    href="#project-portfolio"
                    className="btn-glass-sweep inline-flex min-h-[46px] touch-manipulation items-center gap-2 bg-[#004CE0] px-6 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                  >
                    <span className="relative z-10">View Portfolio ↓</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="btn-glass-sweep inline-flex min-h-[46px] touch-manipulation items-center gap-2 bg-[#004CE0] px-6 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F0F0]"
                  >
                    <span className="relative z-10">Start a Conversation</span>
                    <ArrowUpRight aria-hidden="true"className="relative z-10 h-4 w-4"/>
                  </Link>
                )}

                {allBrandVersions.length > 1 && (
                  <div
                    role="group"
                    aria-label={`${project.name} project tracks`}
                    className="inline-flex flex-wrap border border-[#05121F]/16 bg-white"
                  >
                    {allBrandVersions.map((version, idx) => {
                      const isCurrent = version.slug === project.slug;
                      return (
                        <Link
                          key={version.slug}
                          to="/work/$slug"
                          params={{ slug: version.slug }}
                          aria-current={isCurrent ? "page": undefined}
                          className={cn(
                            "inline-flex min-h-[44px] touch-manipulation items-center px-3.5 text-xs font-semibold uppercase tracking-[0.09em] transition-colors duration-150 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0]",
                            idx > 0 && "border-l border-[#05121F]/14",
                            isCurrent
                              ? "bg-[#111B4B] text-white"
                              : "text-[#05121F]/70 hover:bg-[#E8EDFF] hover:text-[#004CE0]",
                          )}
                        >
                          {shortDomainLabel(version.domain)}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3-Column Verified Metadata Strip */}
              <div className="mt-9 grid grid-cols-1 gap-5 border-t border-[#05121F]/14 pt-5 sm:grid-cols-3">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#05121F]/50">
                    Domain
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#05121F]">
                    {project.domain}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#05121F]/50">
                    Industry
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#05121F]">
                    {project.industry}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#05121F]/50">
                    Scope
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#05121F]">
                    {project.scope}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Architectural Brand Monolith */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#05121F]/14 bg-white">
                {/* Pure White Stage for Verified Logo Asset */}
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-white p-8 sm:p-12">
                  {logoUrl ? (
                    <img
                      src={encodeURI(logoUrl)}
                      alt={`${project.name} logo`}
                      fetchPriority="high"
                      decoding="async"
                      className="max-h-[72%] max-w-[78%] object-contain"
                    />
                  ) : (
                    <span className="text-center font-display text-3xl font-bold tracking-[-0.03em] text-[#05121F]/70 sm:text-4xl">
                      {project.name}
                    </span>
                  )}
                </div>

                {/* Middle Strip: Verified Color Bar for Arkisan, or Verbatim Scope Index Bar for All Others */}
                {isArkisan ? (
                  <div className="grid grid-cols-4 border-t border-[#05121F]/12">
                    {ARKISAN_COLORS.map((hex) => {
                      const isLightSwatch = hex === "#F4F4F4";
                      return (
                        <div
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="flex h-16 items-end p-2.5 sm:h-20 sm:p-3"
                        >
                          <span
                            className={cn(
                              "font-display text-[11px] font-bold tabular-nums tracking-[0.06em]",
                              isLightSwatch ? "text-[#2F2F2F]": "text-white",
                            )}
                          >
                            {hex}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 divide-x divide-y divide-[#05121F]/10 border-t border-[#05121F]/12 bg-white sm:flex sm:flex-wrap sm:divide-y-0">
                    {scopeItems.map((item, idx) => (
                      <div
                        key={item}
                        className="flex min-w-0 flex-1 items-baseline gap-2 px-3.5 py-3 sm:px-4"
                      >
                        <span className="shrink-0 font-display text-[10px] font-bold tabular-nums tracking-[0.12em] text-[#004CE0]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate text-xs font-semibold text-[#05121F]/84">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Verbatim Focus Line */}
                <div className="border-t border-[#05121F]/12 bg-[#F0F0F0]/55 px-4 py-3.5 text-xs leading-relaxed text-[#05121F]/74 sm:px-5">
                  {project.focus}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK STUDIO BRIEF & SYSTEM BAND */}
      <section className="relative border-t border-[#E8EDFF]/14 bg-[#05121F] text-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {arkisanBrandMeta ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                  Who Are We?
                </p>
                <p className="mt-4 text-base leading-[1.75] text-[#E8EDFF]/88 sm:text-lg">
                  {arkisanBrandMeta.whoWeAre[0]}
                </p>
                <p className="mt-6 border-l-2 border-[#A7B2F3] pl-5 text-base font-medium leading-[1.7] text-white sm:text-lg">
                  {arkisanBrandMeta.whoWeAre[1]}
                </p>
              </div>

              <div className="divide-y divide-[#E8EDFF]/14 border border-[#E8EDFF]/14 lg:col-span-6">
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                    Scope
                  </p>
                  <p className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white">
                    {project.scope}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8EDFF]/70">
                    {arkisanBrandMeta.services}
                  </p>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                    Primary Colors
                  </p>
                  <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {arkisanBrandMeta.colors.map((hex) => (
                      <div key={hex} className="flex flex-col gap-2">
                        <span
                          style={{ backgroundColor: hex }}
                          className="block h-10 w-full border border-[#E8EDFF]/16"
                        />
                        <span className="font-display text-xs font-bold tabular-nums tracking-[0.06em] text-[#E8EDFF]/88">
                          {hex}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                    Typography
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-4">
                    {arkisanBrandMeta.typography.map((font) => (
                      <div key={font.family}>
                        <span className="block font-display text-xl font-bold tracking-[0.04em] text-white">
                          {font.family}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#E8EDFF]/66">
                          {font.weight} · {font.size}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : project.highlights && project.highlights.length > 0 ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                  Focus
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white text-balance">
                  {project.focus}
                </h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {scopeItems.map((item) => (
                    <span
                      key={item}
                      className="border border-[#E8EDFF]/18 bg-[#111B4B]/45 px-3 py-1.5 text-xs font-medium text-[#E8EDFF]/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                  Highlights
                </p>
                <ul className="mt-4 divide-y divide-[#E8EDFF]/14 border border-[#E8EDFF]/14">
                  {project.highlights.map((highlight, idx) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-4 px-5 py-4 text-sm leading-relaxed text-[#E8EDFF]/88 sm:text-base"
                    >
                      <span className="shrink-0 pt-0.5 font-display text-xs font-bold tabular-nums tracking-[0.12em] text-[#A7B2F3]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B2F3]">
                  {project.domain}
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white text-balance">
                  {project.focus}
                </h2>
                {project.description && (
                  <p className="mt-5 max-w-[60ch] text-base leading-[1.75] text-[#E8EDFF]/82">
                    {project.description}
                  </p>
                )}
              </div>

              <div className="divide-y divide-[#E8EDFF]/14 border border-[#E8EDFF]/14 lg:col-span-6">
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                    Scope
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {scopeItems.map((item) => (
                      <span
                        key={item}
                        className="border border-[#E8EDFF]/18 bg-[#111B4B]/45 px-3 py-1.5 text-xs font-medium text-[#E8EDFF]/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                    Industry
                  </p>
                  <p className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white">
                    {project.industry}
                  </p>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B2F3]">
                    Domain
                  </p>
                  <p className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white">
                    {project.domain}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. INTERACTIVE PORTFOLIO EXHIBITION (For PDF Projects) */}
      {project.pdf && (
        <section
          id="project-portfolio"
          aria-labelledby="project-portfolio-heading"
          className="relative scroll-mt-[72px] border-t border-[#05121F]/12 bg-white text-[#05121F] transition-colors duration-300"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 py-5 sm:px-8 sm:py-6 lg:px-12 lg:py-6">
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#004CE0]">
                  {project.domain}
                </p>
                <h2
                  id="project-portfolio-heading"
                  className="mt-1 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#05121F]"
                >
                  {project.name}
                </h2>
              </div>

              {otherDomainVersions.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 self-start sm:self-end">
                  {otherDomainVersions.map((other) => (
                    <Link
                      key={other.slug}
                      to="/work/$slug"
                      params={{ slug: other.slug }}
                      className="group inline-flex min-h-[44px] shrink-0 touch-manipulation items-center gap-1.5 text-sm font-medium text-[#111B4B] transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                    >
                      <span className="border-b border-[#111B4B]/35 pb-0.5 transition-colors group-hover:border-[#004CE0]">
                        {shortDomainLabel(other.domain)}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {mounted ? (
              <Suspense
                fallback={
                  <div className="flex h-[520px] w-full flex-col items-center justify-center gap-3 border border-[#05121F]/14 bg-[#F0F0F0]/50">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#004CE0] border-t-transparent"/>
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#05121F]/55">
                      Loading {project.name}
                    </span>
                  </div>
                }
              >
                <ProjectPdfDeck
                  key={project.pdf}
                  pdfUrl={encodeURI(project.pdf)}
                  projectName={`${project.name} · ${project.domain}`}
                />
              </Suspense>
            ) : (
              <div className="flex h-[520px] w-full flex-col items-center justify-center gap-3 border border-[#05121F]/14 bg-[#F0F0F0]/50">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#004CE0] border-t-transparent"/>
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#05121F]/55">
                  Loading {project.name}
                </span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. CROSS-TRACK LINK BAND */}
      {otherDomainVersions.length > 0 && (
        <section className="relative border-t border-[#05121F]/12 bg-[#F0F0F0] text-[#05121F] transition-colors duration-300">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
            <div
              className={cn(
                "grid gap-4",
                otherDomainVersions.length > 1 ? "grid-cols-1 md:grid-cols-2": "grid-cols-1",
              )}
            >
              {otherDomainVersions.map((other) => (
                <Link
                  key={other.slug}
                  to="/work/$slug"
                  params={{ slug: other.slug }}
                  className="group flex flex-col justify-between gap-4 border border-[#05121F]/14 bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#004CE0] hover:shadow-[0_18px_36px_-22px_rgba(0,76,224,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] sm:flex-row sm:items-center sm:p-8"
                >
                  <div className="min-w-0">
                    <span className="block font-display text-lg font-bold tracking-[-0.02em] text-[#05121F] transition-colors group-hover:text-[#004CE0] sm:text-xl">
                      {other.name} · {other.domain}
                    </span>
                    <span className="mt-1 block max-w-[68ch] text-sm text-[#05121F]/70">
                      {other.focus}
                    </span>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#004CE0] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. CLOSING CONTACT BAND — Exact Verified Copy from Contact.tsx */}
      <section
        id="contact"
        aria-labelledby="project-cta-heading"
        className="relative border-t border-[#05121F]/12 bg-[#E8EDFF] text-[#05121F] transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="border border-[#05121F]/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="project-cta-heading"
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

                <Link
                  to="/work"
                  className="inline-flex min-h-[48px] touch-manipulation items-center gap-2 border border-[#05121F]/20 bg-[#F0F0F0] px-7 py-3.5 text-sm font-medium text-[#05121F] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#004CE0] hover:bg-[#E8EDFF] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  <span>Explore Work</span>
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
