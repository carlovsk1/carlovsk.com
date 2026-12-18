"use client";

import { useEffect, useId, useRef } from "react";
import { Cursor } from "./chrome";

// The stroke's height as a share of its width, and the headroom above it that
// the dragged handle swings into.
const ASPECT = 0.096;
const HEADROOM = 0.4;
const PERIOD_MS = 9000;

/* The about band's rule, open in the pen tool: one smooth anchor selected and
   Carlos dragging its handle, so the stroke keeps swaying and the label written
   on it bends along. Rests off-screen; reduced motion keeps it still. */
export default function PenCurve({ label }: { label: string }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const arms = useRef<SVGPathElement>(null);
  const tipDot = useRef<SVGCircleElement>(null);
  const twinDot = useRef<SVGCircleElement>(null);
  const anchor = useRef<SVGRectElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = !window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    let w = 0;
    let h = 0;
    let top = 0;
    let raf = 0;
    let visible = false;

    const draw = (time: number) => {
      const a = (time / PERIOD_MS) * Math.PI * 2;
      const y = (v: number) => top + v * h;
      // On a phone the anchor moves left, so the swinging handle's name flag stays on screen.
      const mx = (w < 700 ? 0.5 : 0.6) * w;
      const my = y(0.06);
      // The handle swings and stretches on out-of-step waves, like a hand
      // dragging it, and the mirrored handle rocks the stroke into an S.
      const turn = 0.3 * Math.sin(a) + 0.08 * Math.sin(2.3 * a);
      const reach = 0.2 * w * (1 + 0.15 * Math.cos(a));
      const hx = reach * Math.cos(turn);
      const hy = reach * Math.sin(turn);
      const tx = mx + hx;
      const ty = my + hy;
      const sx = mx - hx;
      const sy = my - hy;

      path.current?.setAttribute(
        "d",
        `M0 ${y(0.99)}C${0.22 * w} ${y(0.6)} ${sx} ${sy} ${mx} ${my}C${tx} ${ty} ${0.93 * w} ${y(0.12)} ${w} ${y(0.45)}`,
      );
      arms.current?.setAttribute("d", `M${sx} ${sy}L${tx} ${ty}`);
      tipDot.current?.setAttribute("cx", `${tx}`);
      tipDot.current?.setAttribute("cy", `${ty}`);
      twinDot.current?.setAttribute("cx", `${sx}`);
      twinDot.current?.setAttribute("cy", `${sy}`);
      anchor.current?.setAttribute("x", `${mx - 4}`);
      anchor.current?.setAttribute("y", `${my - 4}`);
      if (cursor.current) cursor.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    };

    const tick = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(tick);
    };

    const play = () => {
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      w = el.clientWidth;
      h = w * ASPECT;
      top = h * HEADROOM;
      svg.current?.setAttribute("viewBox", `0 0 ${w} ${top + h}`);
      svg.current?.setAttribute("height", `${top + h}`);
      draw(still ? 0 : performance.now());
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    ro.observe(el);
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="pen-curve" aria-hidden>
      <svg ref={svg} width="100%" height="0">
        <path ref={path} id={id} className="pen-stroke" />
        <text className="hand" dy="-10">
          <textPath href={`#${id}`} startOffset="7%">
            {label}
          </textPath>
        </text>
        <path ref={arms} className="pen-arm" />
        <circle ref={twinDot} r="3.5" className="pen-knob" />
        <circle ref={tipDot} r="3.5" className="pen-knob" />
        <rect ref={anchor} width="8" height="8" className="pen-anchor" />
      </svg>
      <div ref={cursor} className="pen-cursor">
        <Cursor color="#0099ff" />
        <span>Carlos</span>
      </div>
    </div>
  );
}
