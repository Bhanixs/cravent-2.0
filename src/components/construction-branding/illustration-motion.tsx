import { useEffect, useRef, useState, type ReactNode } from "react";

export function IllustrationMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      element.dataset["visible"] = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-visible="false" aria-hidden="true">
      {children}
    </div>
  );
}

export function RocketMotion({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [activated, setActivated] = useState(false);
  const launched = hovered || activated;

  return (
    <div className="rocket-art" data-launched={launched}>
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
