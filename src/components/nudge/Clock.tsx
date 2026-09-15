"use client";

import { useEffect, useState } from "react";

/* The canvas header shows a live clock, so it can only render once the client knows the time. */
export default function Clock() {
  const [now, setNow] = useState<string>("");

  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="hero-clock" suppressHydrationWarning>
      {now}
    </p>
  );
}
