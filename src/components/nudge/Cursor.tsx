"use client";

import { useEffect, useRef, useState } from "react";

// How the flags dodge the pointer: reach, top displacement, and how fast they
// ease toward it.
const FLEE_REACH = 260;
const FLEE_PUSH = 150;
const FLEE_EASE = 0.05;

/* The collaborator pointer: a dot plus a "YOU" flag, the way a design tool draws
   everyone else in the file. Elements can swap it for a labelled bubble with
   data-cursor="See". */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [lens, setLens] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("cursor-hidden");

    const target = { x: innerWidth / 2, y: innerHeight / 2 };
    const at = { ...target };
    let inside = false;
    let raf = 0;

    // Elements that refuse to be caught: they slide away from the YOU cursor.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flee = calm
      ? []
      : [...document.querySelectorAll<HTMLElement>("[data-flee]")].map((el) => ({ el, dx: 0, dy: 0 }));

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      inside = true;
      setVisible(true);
      const hit = e.target as Element | null;
      const el = hit?.closest?.("[data-cursor]");
      setLabel(el ? el.getAttribute("data-cursor") : null);
      setLens(!!hit?.closest?.("[data-lens]"));
    };

    const tick = () => {
      // Trailing easing, so the flag lags the way a networked cursor does.
      at.x += (target.x - at.x) * 0.22;
      at.y += (target.y - at.y) * 0.22;
      if (ref.current) ref.current.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;

      for (const f of flee) {
        // Measured live, minus the push already applied, so the resting spot
        // stays correct while the drift animation keeps moving the element.
        const r = f.el.getBoundingClientRect();
        const vx = r.left + r.width / 2 - f.dx - at.x;
        const vy = r.top + r.height / 2 - f.dy - at.y;
        const d = Math.hypot(vx, vy) || 1;
        // Closer pointer, harder shove, always straight away from the cursor.
        const k = inside && d < FLEE_REACH ? ((1 - d / FLEE_REACH) ** 1.5 * FLEE_PUSH) / d : 0;
        f.dx += (vx * k - f.dx) * FLEE_EASE;
        f.dy += (vy * k - f.dy) * FLEE_EASE;
        // translate/rotate are separate from the transform the drift keyframes own.
        f.el.style.translate = `${f.dx.toFixed(1)}px ${f.dy.toFixed(1)}px`;
        f.el.style.rotate = `${(f.dx * 0.04).toFixed(2)}deg`;
      }

      raf = requestAnimationFrame(tick);
    };

    const leave = () => {
      inside = false;
      setVisible(false);
      setLens(false);
    };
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
    <div
      ref={ref}
      className="cursor"
      data-on={visible || undefined}
      data-label={label || undefined}
      data-lens={lens || undefined}
      aria-hidden
    >
      {/* A marquee dragged out of the pointer. White under difference blending,
          so whatever it covers reads inverted. */}
      <span className="cursor-lens frame">
        <span className="handle-b" />
      </span>
      <span className="cursor-dot">{label ? <em>{label}</em> : null}</span>
      <span className="cursor-you">You</span>
    </div>
  );
}
