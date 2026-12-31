import { useEffect, useRef } from "react";

interface DiagonalGlassRibbonProps {
  scrollProgressRef: React.RefObject<number>;
}

const ASCII_CHARS = [".", ":", "-", "+", "=", "×", "·", "o", "8", "0"];

/**
 * 3D-projected diagonal cascade of smoked dark-blue/black-cravent extruded glass panes +
 * interactive horizontal ASCII glyph field on Cravent's White Cravent (#F0F0F0) ground.
 *
 * Strictly uses Cravent's permitted palette:
 *   Black Cravent (#05121F), Dark Blue (#111B4B), Blue Cravent (#004CE0),
 *   Lilac Cravent (#A7B2F3), Light Lilac (#E8EDFF), White Cravent (#F0F0F0).
 */
export function DiagonalGlassRibbon({ scrollProgressRef }: DiagonalGlassRibbonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, nx: 0, ny: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let canvasRect = canvas.getBoundingClientRect();
    let isVisible = true;
    let lastDrawTime = 0;
    let lastScroll = -1;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1 : 1.5);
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

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !isVisible) return;
      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;
      pointerRef.current = {
        x,
        y,
        nx: width > 0 ? (x / width - 0.5) * 2 : 0,
        ny: height > 0 ? (y / height - 0.5) * 2 : 0,
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const projectPoint = (
      x: number,
      y: number,
      z: number,
      rx: number,
      ry: number,
      rz: number,
      cx: number,
      cy: number,
      focal: number,
    ) => {
      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x1 = x * cosZ - y * sinZ;
      const y1 = x * sinZ + y * cosZ;

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x2 = x1 * cosY + z * sinY;
      const z2 = -x1 * sinY + z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y3 = y1 * cosX - z2 * sinX;
      const z3 = y1 * sinX + z2 * cosX;

      const scale = focal / (focal + z3 + 460);
      return {
        x: cx + x2 * scale,
        y: cy + y3 * scale,
      };
    };

    const easeOutCubic = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);

    let smoothNx = 0;
    let smoothNy = 0;

    const draw = (now: number) => {
      if (!reducedMotion && !isVisible) {
        rafId = 0;
        return;
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }

      const scroll = Math.min(1.25, Math.max(0, scrollProgressRef.current ?? 0));
      const scrollChanged = Math.abs(scroll - lastScroll) > 0.0005;
      const minInterval = width < 768 ? 33 : 16;
      if (!reducedMotion && !scrollChanged && now - lastDrawTime < minInterval) {
        return;
      }
      lastDrawTime = now;
      lastScroll = scroll;

      ctx.clearRect(0, 0, width, height);
      const elapsed = reducedMotion ? 2.5 : (now - startTime) / 1000;
      const ptr = pointerRef.current;

      const targetNx = ptr.active ? ptr.nx : 0;
      const targetNy = ptr.active ? ptr.ny : 0;
      smoothNx += (targetNx - smoothNx) * 0.08;
      smoothNy += (targetNy - smoothNy) * 0.08;

      // 1. Crisp mid-screen ASCII glyph wave field (quantized globalAlpha + 2 fixed colors)
      const cell = width < 640 ? 28 : 26;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      const bandCenterY = height * 0.44;
      const bandHalfH = height * 0.24;

      ctx.font = '600 11px "DM Sans", ui-sans-serif, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        const py = r * cell + cell * 0.5;
        const dyBand = Math.abs(py - bandCenterY) / bandHalfH;
        const bandMask = Math.max(0, 1 - dyBand * dyBand);
        if (bandMask < 0.03 && !ptr.active) continue;

        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;

          let hover = 0;
          if (ptr.active) {
            const dist = Math.hypot(px - ptr.x, py - ptr.y);
            if (dist < 195) hover = Math.pow(1 - dist / 195, 1.7);
          }

          if (bandMask < 0.03 && hover < 0.05) continue;

          const wave =
            Math.sin(c * 0.22 - elapsed * 1.45 + Math.cos(r * 0.35 + elapsed * 0.7)) * 0.5 + 0.5;
          const fadeHorizontal = Math.sin((px / Math.max(1, width)) * Math.PI);
          const baseAlpha = bandMask * fadeHorizontal * (0.1 + 0.17 * wave);
          const alpha = Math.min(0.92, baseAlpha + hover * 0.75);
          if (alpha < 0.04) continue;

          const idx = Math.floor(
            (c * 7 + r * 13 + (hover > 0.2 ? elapsed * 9 : elapsed * 1.6)) % ASCII_CHARS.length,
          );
          const ch = ASCII_CHARS[Math.abs(idx)]!;

          const qAlpha = hover > 0.2 ? Math.round(alpha * 10) / 10 : Math.round(alpha * 0.78 * 10) / 10;
          if (qAlpha <= 0) continue;
          ctx.globalAlpha = qAlpha;
          ctx.fillStyle = hover > 0.2 ? "#004CE0" : "#111B4B";
          ctx.fillText(ch, px, py);
        }
      }
      ctx.globalAlpha = 1;

      // 2. Sculptural 3D Diagonal Cascade of 18 Smoked Dark-Blue / Black Cravent Glass Panes
      // Deep contrast against #F0F0F0 so every panel pops cleanly off the light canvas
      const paneCount = width < 640 ? 12 : 18;
      const baseSize = width < 640 ? Math.min(width * 0.52, 200) : Math.min(width * 0.27, 365);
      const focal = 900;

      // Scroll-out sweep: glides up & off to the top-right as user scrolls down
      const scrollShiftX = scroll * width * 0.58;
      const scrollShiftY = -scroll * height * 0.68;

      for (let i = 0; i < paneCount; i++) {
        const u = i / (paneCount - 1);

        const enterDelay = u * 0.5;
        const enterT = easeOutCubic((elapsed - enterDelay) / 0.8);
        if (enterT <= 0.001) continue;

        // Clean diagonal path sweeping top-left-center -> lower-right
        const startX = width * (width < 640 ? 0.16 : 0.2);
        const endX = width * (width < 640 ? 0.9 : 0.78);
        const startY = height * 0.04;
        const endY = height * (width < 640 ? 0.68 : 0.82);

        const curveOffset = Math.sin(u * Math.PI) * (width * 0.06);
        const cx =
          startX +
          (endX - startX) * u +
          curveOffset -
          (1 - enterT) * 160 +
          scrollShiftX +
          smoothNx * (14 + u * 28);
        const cy =
          startY +
          (endY - startY) * u -
          (1 - enterT) * 125 +
          scrollShiftY +
          smoothNy * (10 + u * 18);

        const breath = reducedMotion ? 0 : Math.sin(elapsed * 0.85 + u * 3.8) * 0.045;
        const ry = -0.82 + u * 0.64 + smoothNx * 0.16 + breath;
        const rx = 0.2 + u * 0.22 - smoothNy * 0.12;
        const rz = -0.22 + u * 0.52 + (1 - enterT) * 0.26;

        const half = baseSize * (0.52 + u * 0.52) * (0.76 + 0.24 * enterT) * 0.5;
        const thickness = 11 + u * 9;
        const zFront = (1 - u) * 240;
        const zBack = zFront + thickness;

        const f0 = projectPoint(-half, -half, zFront, rx, ry, rz, cx, cy, focal);
        const f1 = projectPoint(half, -half, zFront, rx, ry, rz, cx, cy, focal);
        const f2 = projectPoint(half, half, zFront, rx, ry, rz, cx, cy, focal);
        const f3 = projectPoint(-half, half, zFront, rx, ry, rz, cx, cy, focal);

        const b0 = projectPoint(-half, -half, zBack, rx, ry, rz, cx, cy, focal);
        const b1 = projectPoint(half, -half, zBack, rx, ry, rz, cx, cy, focal);
        const b2 = projectPoint(half, half, zBack, rx, ry, rz, cx, cy, focal);
        const b3 = projectPoint(-half, half, zBack, rx, ry, rz, cx, cy, focal);

        const paneAlpha = enterT * (0.42 + u * 0.54) * Math.max(0, 1 - scroll * 0.85);

        ctx.save();

        // Back glass edge rim (gives unmistakable 3D depth)
        ctx.beginPath();
        ctx.moveTo(b0.x, b0.y);
        ctx.lineTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.lineTo(b3.x, b3.y);
        ctx.closePath();
        ctx.strokeStyle = `rgba(17, 27, 75, ${0.32 * paneAlpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Subtle translucent beveled side connectors
        ctx.beginPath();
        ctx.moveTo(f0.x, f0.y);
        ctx.lineTo(b0.x, b0.y);
        ctx.moveTo(f1.x, f1.y);
        ctx.lineTo(b1.x, b1.y);
        ctx.moveTo(f2.x, f2.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.moveTo(f3.x, f3.y);
        ctx.lineTo(b3.x, b3.y);
        ctx.strokeStyle = `rgba(0, 76, 224, ${0.42 * paneAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Front glass pane face
        ctx.beginPath();
        ctx.moveTo(f0.x, f0.y);
        ctx.lineTo(f1.x, f1.y);
        ctx.lineTo(f2.x, f2.y);
        ctx.lineTo(f3.x, f3.y);
        ctx.closePath();

        // Crystalline Cravent blue/lilac glass gradient tailored to light canvas
        const fillGrad = ctx.createLinearGradient(f0.x, f0.y, f2.x, f2.y);
        fillGrad.addColorStop(0, `rgba(232, 237, 255, ${0.58 * paneAlpha})`);
        fillGrad.addColorStop(0.42, `rgba(167, 178, 243, ${0.34 * paneAlpha})`);
        fillGrad.addColorStop(0.78, `rgba(0, 76, 224, ${0.24 * paneAlpha})`);
        fillGrad.addColorStop(1, `rgba(17, 27, 75, ${0.26 * paneAlpha})`);
        ctx.fillStyle = fillGrad;
        ctx.fill();

        // Specular diagonal light reflection band across each pane
        const sheen = ctx.createLinearGradient(f0.x, f0.y, f1.x, f2.y);
        sheen.addColorStop(0, `rgba(255, 255, 255, ${0.65 * paneAlpha})`);
        sheen.addColorStop(0.32, `rgba(255, 255, 255, ${0.06 * paneAlpha})`);
        sheen.addColorStop(0.7, `rgba(167, 178, 243, ${0.22 * paneAlpha})`);
        sheen.addColorStop(1, `rgba(0, 76, 224, ${0.14 * paneAlpha})`);
        ctx.fillStyle = sheen;
        ctx.fill();

        // Outer soft Blue Cravent beveled glow (double-stroke instead of CPU shadowBlur)
        if (width >= 768) {
          ctx.strokeStyle = `rgba(0, 76, 224, ${0.22 * paneAlpha})`;
          ctx.lineWidth = 6;
          ctx.stroke();
        }
        ctx.strokeStyle = `rgba(0, 76, 224, ${0.84 * paneAlpha})`;
        ctx.lineWidth = 1.9;
        ctx.stroke();

        // Crisp specular inner rim
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.82 * paneAlpha})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        ctx.restore();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          canvasRect = canvas.getBoundingClientRect();
          if (!reducedMotion && rafId === 0) {
            rafId = window.requestAnimationFrame(draw);
          }
        } else if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );
    if (wrapperRef.current) io.observe(wrapperRef.current);

    if (reducedMotion) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Atmospheric Lilac aura (pure radial-gradient, zero filter blur) */}
      <div
        className="absolute left-[50%] top-[42%] h-[680px] w-[1160px] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(167, 178, 243, 0.36) 0%, rgba(232, 237, 255, 0.42) 40%, rgba(240, 240, 240, 0) 70%)",
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
