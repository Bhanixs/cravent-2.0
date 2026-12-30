import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface CraventSilkFieldCanvasProps {
  /** Respect prefers-reduced-motion by rendering a single serene sculpted frame */
  reducedMotion: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Stripe / Apple-grade sculpted fluid cobalt & silk light field
// Strictly bound to Cravent's 6-swatch palette — zero off-brand hues, zero shapes, seamless edge dissolve
const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  uniform vec3 uBgColor;
  uniform vec3 uLilacLight;
  uniform vec3 uLilacMid;
  uniform vec3 uCobalt;

  varying vec2 vUv;

  // Compact 2D simplex noise for silky, artifact-free organic currents
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Sculpted silk heightfield using gentle domain warping
  float silkHeight(vec2 p, float t, vec2 pointerPos, float pointerAmp) {
    // Diagonal architectural drift from lower-left toward upper-right
    vec2 q = vec2(
      snoise(p * 1.15 + vec2(t * 0.11, -t * 0.07)),
      snoise(p * 1.15 + vec2(-t * 0.08 + 4.3, t * 0.09 + 1.7))
    );

    // Subtle pointer wake that gently parts the silk surface
    vec2 toPointer = p - pointerPos;
    float dist = length(toPointer);
    float ripple = exp(-dist * 2.4) * sin(dist * 7.5 - t * 2.1) * 0.14 * pointerAmp;
    vec2 pointerPush = normalize(toPointer + vec2(0.0001)) * exp(-dist * 2.2) * 0.16 * pointerAmp;

    vec2 r = p + q * 0.42 + pointerPush;
    float n1 = snoise(r * 1.45 + vec2(t * 0.06, t * 0.05));
    float n2 = snoise(r * 2.65 - vec2(t * 0.09, -t * 0.06)) * 0.42;
    float wave = sin(r.x * 2.1 - r.y * 1.35 + n1 * 1.4 + t * 0.18) * 0.35;

    return n1 * 0.55 + n2 * 0.3 + wave + ripple;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Aspect-corrected coordinate space centered slightly right so editorial copy on left breathes
    vec2 p = (uv - vec2(0.56, 0.50)) * vec2(aspect, 1.0);
    vec2 ptr = (uPointer - vec2(0.56, 0.50)) * vec2(aspect, 1.0);

    float t = uTime;

    // Sample sculpted surface + hardware screen-space derivatives (3x fewer noise evals)
    float h = silkHeight(p * 0.86, t, ptr * 0.86, uPointerStrength);
    float dScale = max(uResolution.y, 1.0) * 0.016;
    vec3 normal = normalize(vec3(-dFdx(h) * dScale, -dFdy(h) * dScale, 1.0));
    vec3 lightDir = normalize(vec3(0.45, 0.65, 0.78));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);

    float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
    float spec = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 14.0);
    float sheen = smoothstep(-0.42, 0.82, h);
    float ribbon = smoothstep(0.06, 0.74, h + 0.24 * diff);

    // Composition mask: keeps left headline column serene & crisp while sculpting rich light waves across the right & diagonal horizon
    float rightFlow = smoothstep(-0.58, 0.66, p.x * 0.68 - p.y * 0.26 + h * 0.22);
    float softHorizon = smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.86, uv.y);

    // Light mode palette: White Cravent (#F0F0F0) + Light Lilac (#E8EDFF) + Lilac Cravent (#A7B2F3) + Blue Cravent (#004CE0)
    vec3 col = mix(uBgColor, uLilacLight, clamp(sheen * 0.82 + 0.14, 0.0, 1.0));
    col = mix(col, uLilacMid, rightFlow * smoothstep(0.24, 0.86, sheen) * 0.56);
    col = mix(col, uCobalt, rightFlow * ribbon * 0.24);
    // Delicate alabaster-white silk highlight along sculpted crests
    col += vec3(0.98, 0.99, 1.0) * spec * rightFlow * 0.22;

    // Seamless edge dissolve into exact page background at bottom & top so zero seam ever shows
    float edgeBlend = smoothstep(0.0, 0.20, uv.y) * smoothstep(1.0, 0.92, uv.y);
    col = mix(uBgColor, col, clamp(edgeBlend * (0.45 + 0.55 * softHorizon), 0.0, 1.0));

    // Ultra-subtle filmic micro-dither to prevent 8-bit gradient banding on wide displays
    float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    col += dither * (1.0 / 255.0);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function CraventSilkFieldCanvas({ reducedMotion }: CraventSilkFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(reducedMotion);
  const [webglFailed, setWebglFailed] = useState(false);

  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: "default",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 1.8 },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth || 1440, container.clientHeight || 900),
      },
      uPointer: { value: new THREE.Vector2(0.68, 0.48) },
      uPointerStrength: { value: 0.0 },
      uBgColor: { value: new THREE.Color("#F0F0F0") },
      uLilacLight: { value: new THREE.Color("#E8EDFF") },
      uLilacMid: { value: new THREE.Color("#A7B2F3") },
      uCobalt: { value: new THREE.Color("#004CE0") },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let containerRect = container.getBoundingClientRect();

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const maxInternalW = w < 768 ? 360 : 720;
      const scale = Math.min(1, maxInternalW / w);
      renderer.setPixelRatio(scale);
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(Math.max(1, w * scale), Math.max(1, h * scale));
      containerRect = container.getBoundingClientRect();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Smooth pointer wake tracked on window so text layers remain crisp & selectable
    const targetPointer = new THREE.Vector2(0.68, 0.48);
    let targetStrength = 0;
    let isVisible = true;
    let scrollingUntil = 0;

    const handleScroll = () => {
      scrollingUntil = performance.now() + 140;
      if (isVisible) {
        containerRect = container.getBoundingClientRect();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotionRef.current || e.pointerType !== "mouse" || !isVisible) return;
      if (e.clientY > containerRect.bottom + 40) {
        targetStrength = 0;
        return;
      }
      const nx = (e.clientX - containerRect.left) / Math.max(1, containerRect.width);
      const ny = 1.0 - (e.clientY - containerRect.top) / Math.max(1, containerRect.height);
      targetPointer.set(THREE.MathUtils.clamp(nx, 0, 1), THREE.MathUtils.clamp(ny, 0, 1));
      targetStrength = 1.0;
    };

    const handlePointerLeave = () => {
      targetStrength = 0;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost, false);

    const timer = new THREE.Timer();
    timer.connect(document);

    const FRAME_INTERVAL = 1000 / 30;
    let lastRender = 0;
    let rafId = 0;

    const renderFrame = (now: number) => {
      if (!isVisible || reducedMotionRef.current) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(renderFrame);

      if (now < scrollingUntil || now - lastRender < FRAME_INTERVAL) return;
      lastRender = now;

      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);

      uniforms.uTime.value += dt * 0.85;
      uniforms.uPointer.value.lerp(targetPointer, Math.min(1, dt * 4.2));
      uniforms.uPointerStrength.value +=
        (targetStrength - uniforms.uPointerStrength.value) * Math.min(1, dt * 3.5);

      renderer.render(scene, camera);
    };

    // Pause GPU loop cleanly when hero scrolls out of viewport
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          containerRect = container.getBoundingClientRect();
          if (!reducedMotionRef.current && rafId === 0) {
            rafId = window.requestAnimationFrame(renderFrame);
          }
        } else if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    // Draw initial frame immediately so first paint is never blank
    renderer.render(scene, camera);
    if (!reducedMotionRef.current) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      timer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 72% 46%, rgba(167,178,243,0.34) 0%, rgba(232,237,255,0.65) 48%, #F0F0F0 84%)",
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
