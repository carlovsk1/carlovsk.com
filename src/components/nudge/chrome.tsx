import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { EMAIL, NAV } from "@/lib/nudge";

/* ---------- icons ---------- */

/* The favicon itself (src/app/icon.svg), so the tab and the nav never drift apart. */
export function Mark({ size = 30 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/icon.svg" alt="" width={size} height={size} />;
}

const ICONS: Record<string, ReactNode> = {
  home: (
    <>
      <rect x="1" y="1" width="6.2" height="6.2" rx="1.6" />
      <rect x="8.8" y="1" width="6.2" height="6.2" rx="1.6" />
      <rect x="1" y="8.8" width="6.2" height="6.2" rx="1.6" />
      <rect x="8.8" y="8.8" width="6.2" height="6.2" rx="1.6" />
    </>
  ),
  about: (
    <>
      <circle cx="8" cy="4.6" r="3.4" />
      <path d="M1.6 15.2a6.4 5.6 0 0 1 12.8 0z" />
    </>
  ),
  journal: <path d="M10.6 1.6a1.4 1.4 0 0 1 2 0l1.8 1.8a1.4 1.4 0 0 1 0 2L5.2 14.6 1 15l.4-4.2z" />,
};

export function Bars() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M0 11h4v5H0zM6 6h4v10H6zM12 0h4v16h-4z" />
    </svg>
  );
}

export function NavIcon({ name }: { name: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

export function Mail() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" fillRule="evenodd" aria-hidden>
      <path d="M2.6 2.8h10.8A1.6 1.6 0 0 1 15 4.4v7.2a1.6 1.6 0 0 1-1.6 1.6H2.6A1.6 1.6 0 0 1 1 11.6V4.4a1.6 1.6 0 0 1 1.6-1.6zM2.6 5.2 8 9.2l5.4-4v1.8L8 11 2.6 7z" />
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
      <Link href="/" className="nav-logo" aria-label="Carlovsk home">
        <Mark />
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="avatar" src="/nudge/portrait.jpg" alt="" width={28} height={28} />
        <a href={`mailto:${EMAIL}`} className="nav-cta" aria-label="Contact">
          <Mail />
          <span>Contact</span>
        </a>
      </div>
    </header>
  );
}

/* ---------- canvas ---------- */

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
