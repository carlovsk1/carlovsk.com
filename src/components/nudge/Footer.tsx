import Mascot from "./Mascot";
import SplitText from "./SplitText";
import { Chevrons } from "./chrome";
import { EMAIL, SOCIALS } from "@/lib/nudge";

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
        <Mascot />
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
