"use client";

import { useEffect, useState } from "react";

const SCRIPT = ["Hey there!", "Welcome!"];
const TYPE_MS = 62;
const ERASE_MS = 34;
const HOLD_MS = 620;

/* Survives the double-invoked effect React runs in development: the boot plays
   once per page load, not once per mount. */
let played = false;

/* Boot sequence: a text layer on the canvas types itself out, twice, then the
   file opens. The document starts with data-boot set by an inline script, so the
   page is never painted before this runs. */
export default function Preloader() {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      played = true;
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      delete document.documentElement.dataset.boot;
      setDone(true);
    };

    if (played || document.documentElement.dataset.boot !== "1") {
      finish();
      return;
    }

    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      for (const line of SCRIPT) {
        for (let i = 1; i <= line.length; i++) {
          if (cancelled) return;
          setText(line.slice(0, i));
          await wait(TYPE_MS);
        }
        await wait(HOLD_MS);
        for (let i = line.length - 1; i >= 0; i--) {
          if (cancelled) return;
          setText(line.slice(0, i));
          await wait(ERASE_MS);
        }
        await wait(160);
      }
      if (!cancelled) finish();
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  if (done) return null;

  return (
    <div className="boot" aria-hidden>
      <p className="boot-box">
        {text}
        <i />
      </p>
    </div>
  );
}
