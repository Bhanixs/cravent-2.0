import "@/styles/service-layout.css";
import "@/styles/service-motion.css";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function IllustrationMotion({
  className,
  children,
  decorative = true,
}: {
  className: string;
  children: ReactNode;
  decorative?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      element.dataset["visible"] = "true";
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      element.dataset["visible"] = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-visible="false" aria-hidden={decorative || undefined}>
      {children}
    </div>
  );
}

export function RocketMotion({
  children,
  className = "rocket-art",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [activated, setActivated] = useState(false);
  const launched = hovered || activated;

  return (
    <div className={className} data-launched={launched}>
      <div className="rocket-visual" aria-hidden="true">
        {children}
      </div>
      <button
        className="rocket-trigger"
        type="button"
        aria-label="Rocket launch"
        aria-pressed={launched}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onClick={(event) => {
          if (event.detail === 0 || !hovered) setActivated(!launched);
        }}
        onBlur={() => setActivated(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setActivated(false);
            setHovered(false);
          }
        }}
      />
    </div>
  );
}

export function RocketImage({ src }: { src: string }) {
  return (
    <RocketMotion className="sb-rocket-wrap">
      <img className="rocket-body" src={src} alt="" width={152} height={194} />
      <img className="rocket-smoke" src={src} alt="" width={152} height={194} />
    </RocketMotion>
  );
}
