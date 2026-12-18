"use client";

import { useEffect, useRef } from "react";

// The viewBox pads the 200-unit body so the eyes' resting spot can be given in
// the same percentages the template uses: centre at 63% across, 35% down.
const BOX = 217.4;
const EYES_X = 0.63;
const EYES_Y = 0.35;
// The eyes travel this share of the pointer's distance, up to this share of the
// mascot's width, so they never leave the body.
const LOOK_PULL = 0.04;
const LOOK_MAX = 0.11;

/* The mascot: sways, spins every few seconds, blinks, and its eyes follow the
   pointer. */
export default function Mascot() {
  const ref = useRef<HTMLDivElement>(null);
  const eyes = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const look = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box || !eyes.current) return;
      const dx = e.clientX - (box.left + box.width * EYES_X);
      const dy = e.clientY - (box.top + box.height * EYES_Y);
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(d * LOOK_PULL, box.width * LOOK_MAX);
      // Screen px to viewBox units, since the offset is applied inside the SVG.
      const k = (reach / d) * (BOX / box.width);
      eyes.current.style.translate = `${(dx * k).toFixed(2)}px ${(dy * k).toFixed(2)}px`;
    };

    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <div ref={ref} className="mascot" aria-hidden>
      <svg className="mascot-sway" viewBox={`-8.7 -8.7 ${BOX} ${BOX}`} width="100%" height="100%">
        <path
          d="M99.9995 168.564C29.6713 227.335 -27.3348 170.329 31.4359 100C-27.3348 29.6718 29.6713 -27.3343 99.9995 31.4363C170.314 -27.3343 227.334 29.6718 168.563 100C227.334 170.275 170.314 227.335 99.9995 168.564Z"
          transform="rotate(5 100 100)"
          fill="#2eb67d"
          stroke="#111212"
          strokeWidth="1"
        />
        <g ref={eyes} className="mascot-eyes" fill="#111212">
          <rect x="107.65" y="49.8" width="15.7" height="35.2" rx="7.85" />
          <rect x="133.25" y="49.8" width="15.7" height="35.2" rx="7.85" />
        </g>
      </svg>
    </div>
  );
}
