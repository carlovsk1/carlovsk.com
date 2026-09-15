import Link from "next/link";
import Clock from "@/components/nudge/Clock";
import Footer from "@/components/nudge/Footer";
import SplitText from "@/components/nudge/SplitText";
import StackFade from "@/components/nudge/StackFade";
import { Arrow, Cursor, Frame, Nav, Polaroid, Ruler, Sticky, Underline } from "@/components/nudge/chrome";
import { PROJECTS, SKILLS } from "@/lib/nudge";

export default function Home() {
  return (
    <>
      <Nav active="/" />
      <Ruler />

      <main>
        <section className="shell hero">
          <Clock />

          <p className="hand" style={{ marginTop: 56, fontSize: "clamp(22px, 2.4vw, 30px)" }}>
            my name is
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
            <Underline width={110} />
          </div>

          <Sticky
            color="#9be0bc"
            rotate={-7}
            className="sticky--tape hero-note"
            style={{ left: "22%", top: 140, width: 220 }}
          >
            Currently at Meridian Health
          </Sticky>
          <Sticky
            color="#f6e3af"
            rotate={6}
            className="sticky--tape hero-note"
            style={{ right: "22%", top: 140, width: 220 }}
          >
            Previously at Searchless AI
          </Sticky>

          <div>
            <Frame className="hero-name">
              <SplitText as="h1" className="display display--xl" text="Bejaman" />
            </Frame>
          </div>

          <p className="hero-available">Available for thoughtful projects</p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="float-avatar"
            src="/nudge/portrait-desk.png"
            alt=""
            style={{ left: "7%", top: 420 }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="float-avatar"
            src="/nudge/portrait-about.jpg"
            alt=""
            style={{ right: "9%", top: 520 }}
          />

          <div className="hero-note tag-pair drift" style={{ left: "12%", top: 520 }}>
            <span
              className="pointer-tag"
              style={
                {
                  "--tag": "#ecb22e",
                  "--tag-ink": "#111212",
                  transform: "rotate(-8deg)",
                } as React.CSSProperties
              }
            >
              Product designer
            </span>
            <span style={{ transform: "rotate(150deg) translateY(6px)" }}>
              <Cursor color="#ecb22e" />
            </span>
          </div>

          <div className="hero-note tag-pair drift-b" style={{ right: "14%", top: 500 }}>
            <span style={{ transform: "rotate(-14deg)" }}>
              <Cursor color="#e01e5a" />
            </span>
            <span
              className="pointer-tag"
              style={{ "--tag": "#e01e5a", transform: "rotate(-4deg)" } as React.CSSProperties}
            >
              Chicago, IL
            </span>
          </div>

          <p className="lede" style={{ maxWidth: 780, margin: "clamp(70px, 9vw, 150px) auto 0" }}>
            I design{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-mark" src="/nudge/icon-target.png" alt="" /> outstanding digital
            products{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-mark" src="/nudge/icon-flower-pink.svg" alt="" />.
          </p>

          <Link href="/contact" className="btn-primary frame frame--hover" style={{ marginTop: 40 }}>
            <i>
              <Arrow size={16} />
            </i>
            Contact me
            <span className="handle-b" aria-hidden />
          </Link>
        </section>

        <section className="shell band" style={{ textAlign: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/nudge/hand-curve.svg"
            alt=""
            style={{ position: "absolute", top: 0, left: 0, width: "100%", opacity: 0.55 }}
          />

          <p className="hand" style={{ textAlign: "left", marginBottom: 60 }}>
            about me!
          </p>

          <Frame color="#111212" className="whats-up reveal">
            what&apos;s up
          </Frame>

          <Polaroid
            src="/nudge/portrait-smiling.png"
            alt="Bejaman smiling at a desk"
            caption="2026"
            width={175}
            className="hero-note"
            style={{ left: "3%", top: 300, transform: "rotate(-7deg)" }}
          />
          <Polaroid
            src="/nudge/workspace.png"
            alt="A tidy home workspace"
            caption="my workspace"
            width={185}
            className="hero-note"
            style={{ right: "2%", top: 290, transform: "rotate(6deg)" }}
          />

          <p className="lede reveal" style={{ maxWidth: 900, margin: "clamp(50px, 6vw, 90px) auto 0" }}>
            I&apos;m Bejaman{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-photo" src="/nudge/portrait-desk.png" alt="" /> a product
            designer in Chicago who gets excited{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-mark" src="/nudge/icon-clover-yellow.png" alt="" /> about making
            complicated things simple{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-mark" src="/nudge/icon-hourglass-pink.png" alt="" />.
          </p>

          <ul className="skills reveal">
            {SKILLS.map((s) => (
              <li key={s.label} className="skill" style={{ "--chip": s.color } as React.CSSProperties}>
                <b>{s.label}</b>
                <i>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" />
                </i>
              </li>
            ))}
          </ul>
        </section>

        <section className="shell" style={{ paddingTop: "clamp(40px, 6vw, 90px)" }}>
          <div style={{ textAlign: "center" }}>
            <p className="hand">explore my work!</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Underline width={140} />
            </div>
            <div style={{ marginTop: 18 }}>
              <SplitText as="h2" className="display display--lg" text={"Featured\nWorks"} />
            </div>
            <Sticky
              color="#f6e3af"
              rotate={-3}
              className="sticky--tape"
              style={{ display: "inline-block", marginTop: 40, maxWidth: 330, textAlign: "left" }}
            >
              This is a showcase of what happens when curiosity drives the process.
            </Sticky>
          </div>

          <StackFade />
          <div className="stack">
            {PROJECTS.map((p, i) => (
              <article
                key={p.title}
                className="proj"
                style={{ "--i": i, "--c": p.color, "--ci": p.ink } as React.CSSProperties}
              >
                <p className="proj-tab">Project {String(i + 1).padStart(2, "0")}</p>
                <div className="proj-body">
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <p className="proj-date">{p.date}</p>
                    <h3 className="proj-title">{p.title}</h3>
                    <p className="proj-blurb">{p.blurb}</p>
                    <Link href="/case-study" className="proj-link" data-cursor="Open">
                      View project
                      <Arrow />
                    </Link>
                    <div className="proj-tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <Frame className="proj-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.alt} />
                    <span className="file-badge">
                      <span>JPG</span>
                      Image.jpg
                    </span>
                  </Frame>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Footer />
      </main>

      <Ruler bottom />
    </>
  );
}
