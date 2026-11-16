import SplitText from "./SplitText";
import { Chevrons } from "./chrome";
import { EMAIL, SOCIALS } from "@/lib/nudge";

/* The mascot: a quatrefoil drawn as four 270-degree arcs, with two eyes. */
function Blob() {
  return (
    <svg viewBox="0 0 220 220" width="100%" height="100%" aria-hidden>
      <path
        d="M60 60A40 40 0 1 1 140 60A40 40 0 1 1 140 140A40 40 0 1 1 60 140A40 40 0 1 1 60 60Z"
        fill="#2eb67d"
        stroke="#111212"
        strokeWidth="4.5"
      />
      <rect x="84" y="64" width="14" height="40" rx="7" fill="#111212" />
      <rect x="112" y="64" width="14" height="40" rx="7" fill="#111212" />
    </svg>
  );
}

function Bolts() {
  return (
    <svg className="bolts" viewBox="0 0 1200 620" preserveAspectRatio="none" aria-hidden>
      <g fill="#522e29">
        <path d="M-40 640 C 150 460 250 330 390 120 L 300 350 C 250 460 150 560 40 640 Z" />
        <path d="M430 640 C 620 460 720 330 860 120 L 770 350 C 720 460 620 560 510 640 Z" />
        <path d="M900 640 C 1090 460 1190 330 1330 120 L 1240 350 C 1190 460 1090 560 980 640 Z" />
      </g>
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <section className="shell talk reveal">
        <div style={{ width: "min(440px, 70vw)", justifySelf: "center" }}>
          <Blob />
        </div>
        <div>
          <SplitText as="h2" className="display display--md" text="Let's Talk" />
          <p>
            I&apos;m at my best on products that have to go live and hold up: a SaaS that has to
            take money safely, a flow that has to survive real users. If that is what you are
            building, write to me.
          </p>
        </div>
      </section>

      <div className="shell">
        <a
          href={`mailto:${EMAIL}`}
          className="contact-banner reveal"
          data-cursor="Say hi"
          style={{ marginTop: -24 }}
        >
          <Bolts />
          <span className="contact-btn">
            <i>
              <Chevrons />
            </i>
            <span>Contact</span>
            <i>
              <Chevrons />
            </i>
          </span>
        </a>

        <div className="site-end">
          <span>Carlos Henrique, Porto Seguro BA</span>
          <span style={{ display: "flex", gap: 18 }}>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
            <a href={`mailto:${EMAIL}`}>Email</a>
          </span>
        </div>
      </div>
    </>
  );
}
