"use client";

import { useEffect, useState } from "react";

const RAIL = [
  {
    id: "bio",
    label: "Bio",
    icon: (
      <path d="M2.8 8a5.2 5.2 0 1 0 10.4 0A5.2 5.2 0 1 0 2.8 8zM5.8 8a2.2 2.2 0 1 1 4.4 0a2.2 2.2 0 1 1-4.4 0zM5.6 2.4a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0zM5.6 13.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0zM0 8a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0zM11.2 8a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0zM1.8 4a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0zM9.8 4a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0zM1.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0zM9.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0z" />
    ),
  },
  {
    id: "story",
    label: "Story",
    icon: (
      <>
        <rect x="1" y="1" width="7.5" height="7" rx="1.8" />
        <rect x="7.5" y="8" width="7.5" height="7" rx="1.8" />
        <rect x="6" y="6" width="4" height="4" />
      </>
    ),
  },
  {
    id: "work",
    label: "Work",
    icon: <path d="M8 0l2.2 5.8L16 8l-5.8 2.2L8 16l-2.2-5.8L0 8l5.8-2.2z" />,
  },
];

/* Section switcher: the section crossing the upper part of the viewport is the
   active one, the way the template's rail follows the scroll. */
export default function AboutRail() {
  const [active, setActive] = useState(RAIL[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    RAIL.forEach((r) => {
      const el = document.getElementById(r.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="about-rail" aria-label="Sections">
      {RAIL.map((r) => (
        <a key={r.id} href={`#${r.id}`} aria-current={r.id === active ? "location" : undefined}>
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
            {r.icon}
          </svg>
          {r.label}
        </a>
      ))}
    </nav>
  );
}
