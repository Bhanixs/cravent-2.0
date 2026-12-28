import { useState, type ReactNode } from "react";

export function Ticker({ text, children }: { text?: string; children?: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={text ? "ticker" : "ticker sb-marquee-box"}
      data-paused={paused}
      aria-label={text ? undefined : "Agency highlights"}
    >
      <div className="ticker-viewport" aria-hidden={text ? true : undefined}>
        <div className="ticker-track">
          {text ? (
            <>
              <span>{text}</span>
              <span>{text}</span>
            </>
          ) : (
            children
          )}
        </div>
      </div>
      <button
        type="button"
        className="motion-toggle"
        aria-label={paused ? "Resume decorative motion" : "Pause decorative motion"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}
