import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { NAV } from "@/lib/nudge";

/* ---------- icons ---------- */

export function Rainbow({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.68} viewBox="0 0 26 18" fill="none" aria-hidden>
      <path d="M1.6 16.4a11.4 11.4 0 0 1 22.8 0" stroke="currentColor" strokeWidth="2.6" />
      <path d="M6.6 16.4a6.4 6.4 0 0 1 12.8 0" stroke="currentColor" strokeWidth="2.6" />
      <path d="M11.4 16.4a1.6 1.6 0 0 1 3.2 0" stroke="currentColor" strokeWidth="2.6" />
    </svg>
  );
}

const ICONS: Record<string, ReactNode> = {
  home: <path d="M8 1 15 7v8H9.8v-4.4H6.2V15H1V7z" />,
  about: (
    <path d="M7 0h2v5.2l3.7-3.7 1.4 1.4L10.4 6.7H16v2h-5.6l3.7 3.7-1.4 1.4L9 10.1V16H7v-5.9l-3.7 3.7-1.4-1.4L5.6 8.7H0v-2h5.6L1.9 3 3.3 1.6 7 5.2z" />
  ),
  case: <path d="M0 2h7v5H0zM9 2h7v5H9zM0 9h7v5H0zM9 9h7v5H9z" />,
  services: (
    <path d="M8 0a4 4 0 0 1 2.6 7 4 4 0 1 1-5.2 0A4 4 0 0 1 8 0zm0 9.2a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z" />
  ),
  journal: <path d="M7 16V9L1 1h4l3 4.4L11 1h4L9 9v7z" />,
  play: <path d="M0 11h4v5H0zM6 6h4v10H6zM12 0h4v16h-4z" />,
};

export function NavIcon({ name }: { name: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

export function Heart() {
  return (
    <svg width="13" height="12" viewBox="0 0 14 12" fill="currentColor" aria-hidden>
      <path d="M7 12 1.2 6.5a3.4 3.4 0 0 1 4.8-4.8L7 2.7l1-1a3.4 3.4 0 0 1 4.8 4.8z" />
    </svg>
  );
}

export function Arrow({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Chevrons() {
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" fill="currentColor" aria-hidden>
      <path d="M0 0h6l7 9-7 9H0l7-9zM13 0h6l7 9-7 9h-6l7-9z" />
    </svg>
  );
}

export function Bolt() {
  return (
    <svg width="13" height="14" viewBox="0 0 12 14" fill="#36c5f0" aria-hidden>
      <path d="M7 0 0 8h4l-1 6 7-8H6z" />
    </svg>
  );
}

/* A collaborator's cursor, pointing at whatever it is parked next to. */
export function Cursor({ color = "#e01e5a", flip = false }: { color?: string; flip?: boolean }) {
  return (
    <svg
      width="20"
      height="22"
      viewBox="0 0 20 22"
      fill={color}
      aria-hidden
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M0 0l19 8.4-8 2.2-2.6 8.2z" stroke="#111212" strokeWidth="1.2" />
    </svg>
  );
}

/* ---------- nav ---------- */

export function Nav({ active }: { active: string }) {
  return (
    <header className="nav">
      <Link href="/" className="nav-logo" aria-label="Nudge home">
        <Rainbow />
      </Link>
      <nav className="nav-links" aria-label="Main">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="nav-link"
            aria-current={item.href === active ? "page" : undefined}
          >
            <NavIcon name={item.icon} />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="nav-right">
        <span className="avatar" aria-hidden>
          EM
        </span>
        <span className="avatar" aria-hidden>
          PH
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="avatar" src="/nudge/portrait-smiling.png" alt="" width={28} height={28} />
        <Link href="/contact" className="nav-cta">
          <Heart />
          Contact
        </Link>
      </div>
    </header>
  );
}

/* ---------- canvas ---------- */

export function Ruler({ bottom = false }: { bottom?: boolean }) {
  const ticks = Array.from({ length: 29 }, (_, i) => i * 50);
  return (
    <div className={bottom ? "ruler ruler--bottom" : "ruler"} aria-hidden>
      {ticks.map((t) => (
        <span key={t} className="ruler-tick" style={{ left: t }} />
      ))}
      {ticks
        .filter((t) => t % 100 === 0)
        .map((t) => (
          <span key={`n${t}`} className="ruler-num" style={{ left: t }}>
            {t}
          </span>
        ))}
    </div>
  );
}

export function Frame({
  children,
  label,
  color,
  className,
  style,
}: {
  children: ReactNode;
  label?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={className ? `frame ${className}` : "frame"}
      style={color ? ({ ...style, "--sel": color } as CSSProperties) : style}
    >
      {label ? <span className="frame-label">{label}</span> : null}
      {children}
      <span className="handle-b" aria-hidden />
    </div>
  );
}

export function Sticky({
  children,
  color,
  rotate = 0,
  className,
  style,
}: {
  children: ReactNode;
  color: string;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={className ? `sticky ${className}` : "sticky"}
      style={
        {
          ...style,
          "--sticky": color,
          transform: `${style?.transform ?? ""} rotate(${rotate}deg)`.trim(),
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

export function Polaroid({
  src,
  alt,
  caption,
  width,
  className,
  style,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <figure className={className ? `polaroid ${className}` : "polaroid"} style={{ width, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      <figcaption className="hand" style={{ marginTop: 12, textAlign: "center" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

/* The squiggly underline a marker leaves under a hand-written word. */
export function Underline({ width = 120 }: { width?: number }) {
  return (
    <svg width={width} height="12" viewBox="0 0 120 12" fill="none" aria-hidden>
      <path d="M2 4c26 3 62 3 116-1" stroke="#111212" strokeWidth="1.4" />
      <path d="M8 9c24 2 58 2 104-2" stroke="#111212" strokeWidth="1.4" />
    </svg>
  );
}

export function HandArrow({
  width = 90,
  flip = false,
  style,
}: {
  width?: number;
  flip?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={width}
      height={width * 0.42}
      viewBox="0 0 90 38"
      fill="none"
      aria-hidden
      style={flip ? { ...style, transform: "scaleX(-1)" } : style}
    >
      <path d="M2 4c22 22 52 30 84 28" stroke="#111212" strokeWidth="1.6" />
      <path d="M74 26l12 6-9 5" stroke="#111212" strokeWidth="1.6" />
    </svg>
  );
}
