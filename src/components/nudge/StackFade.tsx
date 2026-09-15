"use client";

import { useEffect } from "react";

/* Dims a project card once the next one has slid over it. The cards are sticky,
   so a scroll-driven CSS timeline would freeze with them; a scroll read is the
   short way to the same effect. */
export default function StackFade() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>(".proj")];
    if (cards.length < 2) return;

    /* Full strength while the next card is still far below, fading out as it
       climbs the last stretch onto this one. */
    const RANGE = 520;
    let queued = false;
    const update = () => {
      queued = false;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const t = Math.min(Math.max(gap / RANGE, 0), 1);
        card.style.setProperty("--cover", String(0.3 + 0.7 * t));
      });
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
