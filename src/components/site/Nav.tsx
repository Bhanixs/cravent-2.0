import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const DARK_HERO_ROUTES = new Set([
  "/industries/construction-branding-agency",
  "/industries/fashion-branding-agency",
  "/branding-agency-for-startups",
  "/industries/hospitality-branding-agency",
  "/marketing-agency-construction-architecture",
  "/marketing-agency-fashion",
  "/marketing-agency-hospitality",
  "/marketing-agency-startups",
  "/web-app-development-construction-architecture",
  "/web-app-development-fashion",
  "/web-app-development-hospitality",
  "/web-app-development-startups",
]);

const serviceMenuItems = [
  {
    num: "01",
    title: "Branding & Design",
    desc: "Brand identity, visual systems, packaging, UI/UX & pitch decks.",
    to: "/services/branding-design" as const,
  },
  {
    num: "02",
    title: "Marketing & Growth",
    desc: "Performance media, SEO/AEO, social campaigns & lead generation.",
    to: "/services/marketing-growth" as const,
  },
  {
    num: "03",
    title: "Strategy & Business Growth",
    desc: "Market research, positioning, GTM roadmaps & sales pipelines.",
    to: "/services/business-strategy" as const,
  },
  {
    num: "04",
    title: "Digital & Technology",
    desc: "Websites, web apps, e-commerce, CRM & workflow automation.",
    to: "/services/technology-solutions" as const,
  },
];

const industryMenuItems = [
  {
    num: "01",
    title: "Startups",
    desc: "Brand foundations, pitch architecture & launch-ready platforms.",
    to: "/branding-agency-for-startups" as const,
  },
  {
    num: "02",
    title: "Hospitality",
    desc: "Destination positioning, booking journeys & guest experiences.",
    to: "/industries/hospitality-branding-agency" as const,
  },
  {
    num: "03",
    title: "Construction & Real Estate",
    desc: "Trust-led identity, 3D walkthroughs & high-intent lead systems.",
    to: "/industries/construction-branding-agency" as const,
  },
  {
    num: "04",
    title: "Fashion",
    desc: "Distinctive identities, editorial campaigns & digital storefronts.",
    to: "/industries/fashion-branding-agency" as const,
  },
];

type DropdownKey = "services" | "industries" | null;

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<DropdownKey>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<Record<string, number>>({});
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDropdown(null);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (wasOpenRef.current && !open) {
      menuButtonRef.current?.focus();
    }
    wasOpenRef.current = open;
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open && !dropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdown(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dropdown]);

  const openMenu = (key: DropdownKey) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (key) {
      setDropdown((prev) => {
        if (prev !== key) {
          hoverOpenedAtRef.current[key] = performance.now();
        }
        return key;
      });
    } else {
      setDropdown(null);
    }
  };

  const toggleMenu = (key: Exclude<DropdownKey, null>) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const openedJustNowByHover =
      performance.now() - (hoverOpenedAtRef.current[key] ?? 0) < 400;
    setDropdown((prev) => {
      if (prev === key && openedJustNowByHover) return prev;
      return prev === key ? null : key;
    });
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setDropdown(null), 140);
  };

  const elevated = scrolled || dropdown !== null || open;
  const onDarkHero = DARK_HERO_ROUTES.has(pathname) && !elevated;

  return (
    <>
      <header
        data-site-nav="compact"
        onMouseLeave={scheduleClose}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setDropdown(null);
          }
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200",
          elevated
            ? "border-b border-[#05121F]/12 bg-[#F0F0F0]/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12",
            onDarkHero ? "text-white" : "text-[#05121F]",
          )}
        >
          {/* Logo — white over unscrolled dark-hero routes, Blue Cravent everywhere else */}
          <Link
            to="/"
            className={cn(
              "group flex shrink-0 items-center py-2 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4",
              onDarkHero
                ? "focus-visible:outline-white"
                : "focus-visible:outline-[#004CE0]",
            )}
            onClick={() => {
              setOpen(false);
              setDropdown(null);
            }}
          >
            {onDarkHero ? (
              <img
                src="/cravent-logo-2-312w.png"
                alt="Cravent"
                width={312}
                height={80}
                className="block h-6 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80 sm:h-7"
              />
            ) : (
              <img
                src="/cravent-logo-blue.png"
                alt="Cravent"
                width={480}
                height={123}
                className="block h-6 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80 sm:h-7"
              />
            )}
          </Link>

          {/* Center Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            <div className="relative flex items-center gap-0.5" onMouseEnter={() => openMenu("services")}>
              <Link
                to="/services"
                onClick={() => setDropdown(null)}
                className={cn(
                  "inline-flex min-h-[44px] items-center py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
                  onDarkHero
                    ? "focus-visible:outline-white"
                    : "focus-visible:outline-[#004CE0]",
                  dropdown === "services" || pathname.startsWith("/services")
                    ? onDarkHero
                      ? "text-[#A7B2F3]"
                      : "text-[#004CE0]"
                    : onDarkHero
                      ? "text-white/90 hover:text-white"
                      : "text-[#05121F]/75 hover:text-[#05121F]",
                )}
              >
                Services
              </Link>
              <button
                type="button"
                aria-label="Toggle Services menu"
                aria-expanded={dropdown === "services"}
                aria-controls="mega-menu-services"
                onClick={() => toggleMenu("services")}
                className={cn(
                  "inline-flex h-11 w-8 cursor-pointer touch-manipulation items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2",
                  onDarkHero
                    ? "text-white/85 hover:text-white focus-visible:ring-white"
                    : "text-[#05121F]/70 hover:text-[#004CE0] focus-visible:ring-[#004CE0]",
                )}
              >
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    dropdown === "services" &&
                      (onDarkHero ? "rotate-180 text-[#A7B2F3]" : "rotate-180 text-[#004CE0]"),
                  )}
                />
              </button>
            </div>

            <div className="relative flex items-center gap-0.5" onMouseEnter={() => openMenu("industries")}>
              <Link
                to="/industries"
                onClick={() => setDropdown(null)}
                className={cn(
                  "inline-flex min-h-[44px] items-center py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
                  onDarkHero
                    ? "focus-visible:outline-white"
                    : "focus-visible:outline-[#004CE0]",
                  dropdown === "industries" || pathname.startsWith("/industries")
                    ? onDarkHero
                      ? "text-[#A7B2F3]"
                      : "text-[#004CE0]"
                    : onDarkHero
                      ? "text-white/90 hover:text-white"
                      : "text-[#05121F]/75 hover:text-[#05121F]",
                )}
              >
                Industries
              </Link>
              <button
                type="button"
                aria-label="Toggle Industries menu"
                aria-expanded={dropdown === "industries"}
                aria-controls="mega-menu-industries"
                onClick={() => toggleMenu("industries")}
                className={cn(
                  "inline-flex h-11 w-8 cursor-pointer touch-manipulation items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2",
                  onDarkHero
                    ? "text-white/85 hover:text-white focus-visible:ring-white"
                    : "text-[#05121F]/70 hover:text-[#004CE0] focus-visible:ring-[#004CE0]",
                )}
              >
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    dropdown === "industries" &&
                      (onDarkHero ? "rotate-180 text-[#A7B2F3]" : "rotate-180 text-[#004CE0]"),
                  )}
                />
              </button>
            </div>

            <Link
              to="/work"
              onMouseEnter={() => setDropdown(null)}
              className={cn(
                "inline-flex min-h-[44px] items-center py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
                onDarkHero
                  ? "text-white/90 hover:text-white focus-visible:outline-white"
                  : "text-[#05121F]/75 hover:text-[#05121F] focus-visible:outline-[#004CE0]",
              )}
              activeProps={{
                className: onDarkHero ? "text-[#A7B2F3]" : "text-[#004CE0]",
              }}
            >
              Work
            </Link>

            <Link
              to="/about"
              onMouseEnter={() => setDropdown(null)}
              className={cn(
                "inline-flex min-h-[44px] items-center py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
                onDarkHero
                  ? "text-white/90 hover:text-white focus-visible:outline-white"
                  : "text-[#05121F]/75 hover:text-[#05121F] focus-visible:outline-[#004CE0]",
              )}
              activeProps={{
                className: onDarkHero ? "text-[#A7B2F3]" : "text-[#004CE0]",
              }}
            >
              About
            </Link>
          </nav>

          {/* Right Controls: CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="btn-glass-sweep hidden min-h-[44px] touch-manipulation items-center gap-2 bg-[#004CE0] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2 md:inline-flex"
            >
              <span className="relative z-10">Let&apos;s Talk</span>
              <ArrowUpRight aria-hidden="true" className="relative z-10 h-3.5 w-3.5" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              className={cn(
                "flex h-11 w-11 cursor-pointer touch-manipulation flex-col items-center justify-center gap-1.5 border transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 lg:hidden",
                onDarkHero
                  ? "border-white/35 bg-[#05121F]/55 hover:border-white focus-visible:ring-white"
                  : "border-[#05121F]/20 bg-white/80 hover:border-[#004CE0] focus-visible:ring-[#004CE0]",
              )}
            >
              <span
                className={cn(
                  "h-[1.5px] w-5 transition-transform duration-200",
                  onDarkHero ? "bg-white" : "bg-[#05121F]",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-[1.5px] w-5 transition-transform duration-200",
                  onDarkHero ? "bg-white" : "bg-[#05121F]",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>

        {/* Desktop Architectural Mega-Menu */}
        {dropdown && (
          <div
            id={`mega-menu-${dropdown}`}
            onMouseEnter={() => openMenu(dropdown)}
            onMouseLeave={scheduleClose}
            className="hidden border-t border-[#05121F]/12 bg-[#F0F0F0]/98 backdrop-blur-md lg:block"
          >
            <div className="mx-auto max-w-[1440px] px-12 py-8">
              {dropdown === "services" ? (
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004CE0]">
                      Four Connected Disciplines
                    </span>
                    <Link
                      to="/services"
                      onClick={() => setDropdown(null)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#111B4B] transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                    >
                      <span>View all capabilities</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 border-l border-t border-[#05121F]/12 bg-white">
                    {serviceMenuItems.map((item) => (
                      <Link
                        key={item.num}
                        to={item.to}
                        onClick={() => setDropdown(null)}
                        className="group border-b border-r border-[#05121F]/12 p-6 transition-colors hover:bg-[#E8EDFF] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0]"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-[#004CE0]">
                          <span>{item.num}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#05121F]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#05121F]/70">
                          {item.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004CE0]">
                      Who We Work With
                    </span>
                    <Link
                      to="/industries"
                      onClick={() => setDropdown(null)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#111B4B] transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                    >
                      <span>Explore all sectors</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 border-l border-t border-[#05121F]/12 bg-white">
                    {industryMenuItems.map((item) => (
                      <Link
                        key={item.num}
                        to={item.to}
                        onClick={() => setDropdown(null)}
                        className="group border-b border-r border-[#05121F]/12 p-6 transition-colors hover:bg-[#E8EDFF] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0]"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-[#004CE0]">
                          <span>{item.num}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#05121F]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#05121F]/70">
                          {item.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!open}
        inert={!open ? true : undefined}
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#F0F0F0] text-[#05121F] transition-opacity duration-200 lg:hidden",
          open ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <div className="mx-auto flex min-h-full max-w-lg flex-col justify-between px-6 pb-10 pt-24">
          <div className="divide-y divide-[#05121F]/12 border-y border-[#05121F]/12">
            {[
              { label: "Services", to: "/services" as const },
              { label: "Industries", to: "/industries" as const },
              { label: "Work", to: "/work" as const },
              { label: "About", to: "/about" as const },
              { label: "Insights", to: "/insights" as const },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] touch-manipulation items-center justify-between py-5 font-display text-2xl font-bold text-[#05121F] transition-colors hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
              >
                <span>{item.label}</span>
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#004CE0]" />
              </Link>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-glass-sweep flex min-h-[48px] w-full touch-manipulation items-center justify-center gap-2 bg-[#004CE0] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#111B4B] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] focus-visible:ring-offset-2"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <p className="text-center text-xs text-[#05121F]/65">
              Puducherry, India ·{" "}
              <a
                href="mailto:info@cravent.in"
                className="inline-flex min-h-[44px] items-center underline hover:text-[#004CE0]"
              >
                info@cravent.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
