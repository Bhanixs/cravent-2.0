import { useEffect, useRef } from "react";

const GLYPHS = ["·", "·", "+", "×", "▪", "·", "—", "×"];

const PANE_SPECS = [
  { angle: -20, tilt: 14, scale: 0.84, opacity: 0.56, accent: "#111B4B", glow: "rgba(0,76,224,0.28)" },
  { angle: -13, tilt: 10, scale: 0.92, opacity: 0.76, accent: "#004CE0", glow: "rgba(0,76,224,0.46)" },
  { angle: -6, tilt: 7, scale: 1.0, opacity: 0.9, accent: "#004CE0", glow: "rgba(167,178,243,0.46)" },
  { angle: 0, tilt: 4, scale: 1.06, opacity: 1, accent: "#A7B2F3", glow: "rgba(0,76,224,0.62)" },
  { angle: 6, tilt: 7, scale: 1.0, opacity: 0.9, accent: "#004CE0", glow: "rgba(167,178,243,0.46)" },
  { angle: 13, tilt: 10, scale: 0.92, opacity: 0.76, accent: "#004CE0", glow: "rgba(0,76,224,0.46)" },
  { angle: 20, tilt: 14, scale: 0.84, opacity: 0.56, accent: "#111B4B", glow: "rgba(0,76,224,0.28)" },
];

export function GlassPaneField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panesRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, nx: 0, ny: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nx = width > 0 ? (x / width - 0.5) * 2 : 0;
      const ny = height > 0 ? (y / height - 0.5) * 2 : 0;
      pointerRef.current = { x, y, nx, ny, active: true };

      if (panesRef.current && !reducedMotion) {
        panesRef.current.style.transform = `translate3d(${nx * -18}px, ${ny * -10}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      if (panesRef.current) {
        panesRef.current.style.transform = "translate3d(0, 0, 0)";
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const cell = 30;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = reducedMotion ? 0 : time * 0.00075;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      const ptr = pointerRef.current;

      ctx.font = '500 12px "DM Sans", ui-sans-serif, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const bandY = height * 0.38;
      const radius = 210;

      for (let r = 0; r < rows; r++) {
        const py = r * cell + cell * 0.5;
        const bandDist = Math.abs(py - bandY) / (height * 0.52);
        const bandBoost = Math.max(0, 1 - bandDist * 1.15);

        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;
          const wave = Math.sin(c * 0.28 + t * 2.1 + Math.cos(r * 0.24 - t)) * 0.5 + 0.5;

          let hoverInfluence = 0;
          if (ptr.active) {
            const dx = px - ptr.x;
            const dy = py - ptr.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              hoverInfluence = Math.pow(1 - d / radius, 1.8);
            }
          }

          const intensity = Math.min(1, 0.1 + bandBoost * 0.22 * wave + hoverInfluence * 0.85);
          if (intensity < 0.1) continue;

          const glyphIndex =
            hoverInfluence > 0.35
              ? (c + r + Math.floor(t * 4)) % GLYPHS.length
              : (c * 3 + r * 5) % GLYPHS.length;
          const glyph = hoverInfluence > 0.52 ? "×" : GLYPHS[glyphIndex]!;

          if (hoverInfluence > 0.25) {
            ctx.fillStyle =
              hoverInfluence > 0.55
                ? `rgba(167, 178, 243, ${Math.min(0.95, intensity)})`
                : `rgba(0, 76, 224, ${Math.min(0.92, intensity + 0.15)})`;
          } else {
            ctx.fillStyle = `rgba(167, 178, 243, ${intensity * 0.72})`;
          }

          ctx.fillText(glyph, px, py);
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Architectural blue luminance behind the glass band */}
      <div
        className="absolute left-1/2 top-[38%] h-[360px] w-[920px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 76, 224, 0.5) 0%, rgba(17, 27, 75, 0.3) 48%, rgba(5, 18, 31, 0) 76%)",
        }}
      />

      {/* Interactive Cursor-Tracking Character Matrix */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Horizontal Ribbon of Architectural Square Glass Panes */}
      <div className="absolute inset-x-0 top-[21%] sm:top-[20%] lg:top-[22%] flex items-center justify-center overflow-hidden">
        <div
          ref={panesRef}
          className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-6 transition-transform duration-500 ease-out"
          style={{ perspective: "1200px" }}
        >
          {PANE_SPECS.map((pane, idx) => (
            <div
              key={idx}
              className="relative h-24 w-24 sm:h-36 sm:w-36 md:h-40 md:w-40 lg:h-48 lg:w-48 shrink-0"
              style={{
                opacity: pane.opacity,
                transform: `rotateY(${pane.angle}deg) rotateX(${pane.tilt}deg) scale(${pane.scale})`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Outer glass square pane */}
              <div
                className="relative h-full w-full border border-[#A7B2F3]/35 backdrop-blur-[10px]"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(232,237,255,0.16) 0%, rgba(17,27,75,0.46) 46%, rgba(5,18,31,0.74) 100%)",
                  boxShadow: `inset 0 1px 0 rgba(232,237,255,0.38), inset 0 -1px 0 rgba(0,76,224,0.45), 0 24px 60px -16px ${pane.glow}`,
                }}
              >
                {/* Specular diagonal refraction sheen */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(125deg, rgba(167,178,243,0.22) 0%, transparent 44%, ${pane.accent}44 100%)`,
                  }}
                />
                {/* Crisp inner corner hairline + Cravent brand node */}
                <div className="absolute inset-3 border border-[#E8EDFF]/12" />
                <div className="absolute left-3 top-3 h-1.5 w-1.5 bg-[#A7B2F3]/90" />
                <div className="absolute bottom-3 right-3 text-[10px] font-medium tracking-[0.14em] text-[#E8EDFF]/55">
                  0{idx + 1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom smooth vignette into Black Cravent for razor-sharp headline legibility */}
      <div
        className="absolute inset-x-0 bottom-0 h-[52%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,18,31,0) 0%, rgba(5,18,31,0.76) 48%, rgba(5,18,31,0.99) 100%)",
        }}
      />
    </div>
  );
}
