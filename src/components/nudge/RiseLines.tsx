"use client";

import { Children, type ReactNode, useLayoutEffect, useRef, useState } from "react";

/* A paragraph whose lines rise out of their own baseline one after another, the
   template's entrance for the bio lede. Words keep their source spacing, inline
   images ride along as words, and the line of each is measured after layout. */
export default function RiseLines({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let line = -1;
    let top = -Infinity;
    el.querySelectorAll<HTMLElement>(".rise").forEach((w) => {
      if (w.offsetTop > top + 4) {
        line++;
        top = w.offsetTop;
      }
      w.style.setProperty("--line", String(line));
    });
    setShown(true);
  }, []);

  const parts = Children.toArray(children).flatMap((c) =>
    typeof c === "string" ? c.split(/(\s+)/).filter(Boolean) : [c],
  );

  return (
    <p ref={ref} className={className} style={style} data-in={shown || undefined}>
      {parts.map((p, i) =>
        typeof p === "string" && !p.trim() ? (
          " "
        ) : (
          <span key={i} className="rise">
            <span>{p}</span>
          </span>
        ),
      )}
    </p>
  );
}
