"use client";

import { useEffect, useRef, useState } from "react";

/* The collaborator pointer: a dot plus a "YOU" flag, the way a design tool draws
   everyone else in the file. Elements can swap it for a labelled bubble with
   data-cursor="See". */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("cursor-hidden");

    const target = { x: innerWidth / 2, y: innerHeight / 2 };
    const at = { ...target };
    let raf = 0;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(el ? el.getAttribute("data-cursor") : null);
    };

    const tick = () => {
      // Trailing easing, so the flag lags the way a networked cursor does.
      at.x += (target.x - at.x) * 0.22;
      at.y += (target.y - at.y) * 0.22;
      if (ref.current) ref.current.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("cursor-hidden");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" data-on={visible || undefined} data-label={label || undefined} aria-hidden>
      <span className="cursor-dot">{label ? <em>{label}</em> : null}</span>
      <span className="cursor-you">You</span>
    </div>
  );
}
