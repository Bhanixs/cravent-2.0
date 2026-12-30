import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const SPOTLIGHT_CHARS = [".", ":", "+", "×", "·", "0", "8", "-"];

function CursorAsciiBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let lastDrawTime = 0;
    let canvasRect = canvas.getBoundingClientRect();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvasRect = canvas.getBoundingClientRect();
    };

    resize();
    window.addEventListener("resize", resize);

    const onScroll = () => {
      if (isVisible) {
        canvasRect = canvas.getBoundingClientRect();
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !isVisible) return;
      pointerRef.current = {
        x: e.clientX - canvasRect.left,
        y: e.clientY - canvasRect.top,
        active: true,
      };
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const cell = 24;
    const FRAME_INTERVAL = 42;

    const draw = (time: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(draw);

      if (time - lastDrawTime < FRAME_INTERVAL) return;
      lastDrawTime = time;

      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0012;
      const ptr = pointerRef.current;

      const cx = ptr.active ? ptr.x : width * 0.84;
      const cy = ptr.active ? ptr.y : height * 0.64;
      const radius = ptr.active ? 220 : 190;

      ctx.font = '500 11px "DM Sans", ui-sans-serif, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const startC = Math.max(0, Math.floor((cx - radius) / cell));
      const endC = Math.min(Math.ceil(width / cell), Math.ceil((cx + radius) / cell));
      const startR = Math.max(0, Math.floor((cy - radius) / cell));
      const endR = Math.min(Math.ceil(height / cell), Math.ceil((cy + radius) / cell));

      for (let r = startR; r <= endR; r++) {
        const py = r * cell + cell * 0.5;
        for (let c = startC; c <= endC; c++) {
          const px = c * cell + cell * 0.5;
          const dist = Math.hypot(px - cx, py - cy);
          if (dist > radius) continue;
          const falloff = Math.pow(1 - dist / radius, 1.7);
          const idx = Math.floor((c * 5 + r * 9 + t * 5) % SPOTLIGHT_CHARS.length);
          const ch = SPOTLIGHT_CHARS[Math.abs(idx)]!;
          const qAlpha = Math.round((falloff > 0.5 ? falloff * 0.68 : falloff * 0.55) * 10) / 10;
          if (qAlpha <= 0) continue;
          ctx.globalAlpha = qAlpha;
          ctx.fillStyle = falloff > 0.5 ? "#A7B2F3" : "#004CE0";
          ctx.fillText(ch, px, py);
        }
      }
      ctx.globalAlpha = 1;
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          canvasRect = canvas.getBoundingClientRect();
          if (rafId === 0) {
            rafId = window.requestAnimationFrame(draw);
          }
        } else if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/** Vertical slot-machine rolling digit driven purely by MotionValue (zero React re-renders) */
function OdometerDigit({ digit, progress }: { digit: number; progress: MotionValue<number> }) {
  const y = useTransform(progress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    const eased = 1 - Math.pow(1 - clamped, 3);
    return `-${eased * digit * 10}%`;
  });

  return (
    <span className="relative inline-block h-[1.12em] w-[0.66em] overflow-hidden align-bottom">
      <motion.span className="flex flex-col" style={{ y }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="flex h-[1.12em] items-center justify-center leading-none">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

const stats = [
  { label: "CONNECTED DISCIPLINES", digits: [0, 4], suffix: "" },
  { label: "BRANDS & ORGANISATIONS", digits: [1, 5], suffix: "+" },
  { label: "CORE GROWTH SECTORS", digits: [0, 5], suffix: "" },
];

function DesktopScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const odometerProgress = useTransform(scrollYProgress, [0, 0.72, 0.94, 1], [0, 0, 1, 1]);

  // Statement 1: enters 0.0 -> 0.08, holds, exits 0.28 -> 0.36
  const stmt1Opacity = useTransform(scrollYProgress, [0, 0.08, 0.28, 0.36, 1], [0, 1, 1, 0, 0]);
  const stmt1Y = useTransform(scrollYProgress, [0, 0.08, 0.28, 0.36, 1], [28, 0, 0, -24, -24]);

  // Statement 2: enters 0.34 -> 0.44, holds, exits as rising panel covers it (0.60 -> 0.68)
  const stmt2Opacity = useTransform(scrollYProgress, [0, 0.34, 0.44, 0.6, 0.68, 1], [0, 0, 1, 1, 0, 0]);
  const stmt2Y = useTransform(scrollYProgress, [0, 0.34, 0.44, 0.6, 0.68, 1], [28, 28, 0, 0, -24, -24]);

  // Rising expanding panel: pure GPU compositor transform (zero clip-path repaint or snap-back)
  const panelY = useTransform(scrollYProgress, [0, 0.54, 0.76, 1], ["100%", "100%", "0%", "0%"]);
  const panelScale = useTransform(scrollYProgress, [0, 0.58, 0.78, 1], [0.88, 0.88, 1, 1]);

  // Inside Light Lilac panel: "This is where Cravent comes in."
  const revealOpacity = useTransform(scrollYProgress, [0, 0.7, 0.8, 1], [0, 0, 1, 1]);
  const revealY = useTransform(scrollYProgress, [0, 0.7, 0.8, 1], [32, 32, 0, 0]);

  return (
    <section
      ref={containerRef}
      aria-label="Why Cravent"
      className="relative h-[340svh] bg-[#05121F] text-white"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#05121F]">
        <CursorAsciiBackdrop />

        {/* Beat 2A — First Masked Statement */}
        <motion.div
          style={{ opacity: stmt1Opacity, y: stmt1Y }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
        >
          <p className="max-w-3xl font-display text-[clamp(1.85rem,4.4vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white">
            Most growing businesses still run
            <br className="hidden sm:inline" /> on disconnected agencies.
          </p>
        </motion.div>

        {/* Beat 2B — Second Masked Statement */}
        <motion.div
          style={{ opacity: stmt2Opacity, y: stmt2Y }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
        >
          <p className="max-w-4xl font-display text-[clamp(1.75rem,4.2vw,3.45rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-white">
            Brand in one silo, ads in another,
            <br className="hidden sm:inline" /> technology built last—and nothing
            <br className="hidden sm:inline" /> truly compounds.
          </p>
        </motion.div>

        {/* Rising Expanding Panel — Light Lilac (#E8EDFF) */}
        <motion.div
          style={{
            y: panelY,
            scale: panelScale,
            transformOrigin: "50% 100%",
          }}
          className="absolute inset-0 z-20 flex w-full flex-col justify-between overflow-hidden border-t border-[#05121F]/10 bg-[#E8EDFF] text-[#05121F]"
        >
          {/* Centered "This is where Cravent comes in." */}
          <motion.div
            style={{ opacity: revealOpacity, y: revealY }}
            className="flex flex-1 flex-col items-center justify-center px-6 pt-16 text-center"
          >
            <h2 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#05121F]">
              This is where <span className="text-[#004CE0]">Cravent</span>
              <br />
              comes in.
            </h2>
          </motion.div>

          {/* Bottom 3-Column Rolling Odometer Metrics Strip */}
          <motion.div
            style={{ opacity: revealOpacity }}
            className="mx-auto w-full max-w-[1440px] px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16"
          >
            <div className="grid grid-cols-1 gap-8 border-t border-[#05121F]/14 pt-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111B4B]/65">
                    {stat.label}
                  </span>
                  <div className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tabular-nums leading-none tracking-[-0.03em] text-[#05121F]">
                    {stat.digits.map((d, i) => (
                      <OdometerDigit key={i} digit={d} progress={odometerProgress} />
                    ))}
                    {stat.suffix && <span className="text-[#004CE0]">{stat.suffix}</span>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function HomeScrollStory() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (prefersReducedMotion || !isDesktop) {
    return (
      <section aria-label="Why Cravent" className="relative bg-[#05121F] text-white">
        <div
          className="relative overflow-hidden px-6 py-20 text-center sm:py-28"
          style={{
            background:
              "radial-gradient(circle at 82% 68%, rgba(0,76,224,0.22) 0%, rgba(17,27,75,0.16) 38%, rgba(5,18,31,0) 72%)",
          }}
        >
          <div className="relative z-10 mx-auto max-w-4xl space-y-10">
            <p className="font-display text-[clamp(1.85rem,4.4vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white">
              Most growing businesses still run
              <br className="hidden sm:inline" /> on disconnected agencies.
            </p>
            <p className="font-display text-[clamp(1.75rem,4.2vw,3.45rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-white">
              Brand in one silo, ads in another,
              <br className="hidden sm:inline" /> technology built last—and nothing
              <br className="hidden sm:inline" /> truly compounds.
            </p>
          </div>
        </div>

        <div className="bg-[#E8EDFF] text-[#05121F]">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
            <h2 className="mx-auto max-w-4xl text-center font-display text-[clamp(2.4rem,6vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#05121F]">
              This is where <span className="text-[#004CE0]">Cravent</span>
              <br />
              comes in.
            </h2>

            <div className="grid grid-cols-1 gap-8 border-t border-[#05121F]/14 pt-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111B4B]/65">
                    {stat.label}
                  </span>
                  <div className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tabular-nums leading-none tracking-[-0.03em] text-[#05121F]">
                    {stat.digits.join("")}
                    {stat.suffix && <span className="text-[#004CE0]">{stat.suffix}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return <DesktopScrollStory />;
}
