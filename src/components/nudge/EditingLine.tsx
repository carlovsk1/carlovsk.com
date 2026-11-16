"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { BUILDS } from "@/lib/nudge";

const START = "software";
const FIRST_HOLD_MS = 1200;
const SELECT_MS = 500;
const TYPE_MS = 55;
const HOLD_MS = 2600;

/* The pitch line as a text layer Carlos is editing: the object of the sentence
   gets selected and retyped with each thing actually shipped. Runs only while in
   view; reduced motion keeps the plain sentence. */
export default function EditingLine({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const next = useRef(0);
  const [active, setActive] = useState(false);
  const [text, setText] = useState(START);
  const [selected, setSelected] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      await wait(FIRST_HOLD_MS);
      while (!cancelled) {
        const build = BUILDS[next.current];
        setSelected(true);
        await wait(SELECT_MS);
        if (cancelled) return;
        setSelected(false);
        setTyping(true);
        for (let i = 0; i <= build.length; i++) {
          if (cancelled) return;
          setText(build.slice(0, i));
          await wait(TYPE_MS);
        }
        setTyping(false);
        next.current = (next.current + 1) % BUILDS.length;
        await wait(HOLD_MS);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [active]);

  return (
    <div ref={ref} className="pitch">
      <p className="lede pitch-line">
        <span className="sr-only">I build and ship software end to end.</span>
        <span aria-hidden>
          I build{" "}
          <span className="edit-text" data-selected={selected || undefined}>
            {text}
            {/* An empty caret gets pushed onto the next line at a wrap, so it
                carries a word joiner, which also forbids a break before it. */}
            <span className="edit-caret" data-typing={typing || undefined}>
              {"\u2060"}
              <span>Carlos</span>
            </span>
          </span>{" "}
          and ship it end to end.
        </span>
      </p>
      {children}
    </div>
  );
}
