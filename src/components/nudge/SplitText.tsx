"use client";

import { type ElementType, useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /* Letters per second is fixed; this shifts the whole run. */
  offset?: number;
};

/* Reveals a line letter by letter once it scrolls into view, the way the
   template stamps its display type onto the canvas. Words stay whole so the
   line still wraps normally, and the accessible name is the plain string. */
export default function SplitText({ text, as: Tag = "span", className, offset = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let n = offset;
  const lines = text.split("\n");

  return (
    <Tag ref={ref} className={className ? `split ${className}` : "split"} data-in={shown || undefined} aria-label={text}>
      {lines.map((line, li) => (
        <span key={li} className="split-line" aria-hidden>
          {line.split(" ").map((word, wi, words) => (
            <span key={wi}>
              <span className="split-word">
                {[...word].map((ch, ci) => (
                  <span key={ci} className="split-char" style={{ "--i": n++ } as React.CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
              {/* The break opportunity lives outside the nowrap word. */}
              {wi < words.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
