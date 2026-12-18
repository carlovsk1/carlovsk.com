import Clock from "@/components/nudge/Clock";
import EditingLine from "@/components/nudge/EditingLine";
import Footer from "@/components/nudge/Footer";
import PenCurve from "@/components/nudge/PenCurve";
import SplitText from "@/components/nudge/SplitText";
import StackFade from "@/components/nudge/StackFade";
import { Arrow, Bars, Cursor, Frame, Nav, Sticky, Underline } from "@/components/nudge/chrome";
import { EMAIL, PROJECTS, SKILLS } from "@/lib/nudge";

const COMMENT = "Hey, I'm Carlos 👋 scroll down, I'll show you what I've shipped.";

export default function Home() {
  return (
    <>
      <Nav active="/" />

      <main>
        <section className="hero">
          <Clock />

          <div className="hero-group">
            <p className="hand" style={{ fontSize: "clamp(22px, 2.4vw, 30px)" }}>
              my name is
            </p>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
              <Underline width={110} />
            </div>

            <div className="hero-namebox" data-lens>
              <Sticky
                color="#9be0bc"
                rotate={-7}
                className="sticky--tape hero-note"
                style={{ left: 0, bottom: "calc(100% + 10px)", width: 250 }}
              >
                Currently at R.E. Cost Seg
              </Sticky>
              <Sticky
                color="#f6e3af"
                rotate={6}
                className="sticky--tape hero-note intro-drag"
                style={{ right: 0, bottom: "calc(100% - 12px)", width: 250 }}
              >
                Previously at arOS
              </Sticky>

              <Frame className="hero-name">
                <SplitText as="h1" className="display display--xl" text="Carlovsk" />
              </Frame>

              <div className="intro-comment" aria-hidden>
                <span className="intro-pin">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/nudge/portrait.jpg" alt="" />
                </span>
                <div className="intro-bubble">
                  <p>
                    <b>Carlos</b>
                    <small>now</small>
                  </p>
                  <p>
                    {[...COMMENT].map((ch, i) => (
                      <span key={i} style={{ "--i": i } as React.CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="intro-cursor" aria-hidden>
                <Cursor color="#0099ff" />
                <span>Carlos</span>
              </div>
            </div>
          </div>

          <div className="hero-note tag-pair drift" data-flee style={{ left: "5%", top: "80%" }}>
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
              Product engineer
            </span>
            <span style={{ transform: "rotate(150deg) translateY(6px)" }}>
              <Cursor color="#ecb22e" />
            </span>
          </div>

          <div className="hero-note tag-pair drift-b" data-flee style={{ right: "6%", top: "68%" }}>
            <span style={{ transform: "rotate(-14deg)" }}>
              <Cursor color="#e01e5a" />
            </span>
            <span
              className="pointer-tag"
              style={{ "--tag": "#e01e5a", transform: "rotate(-4deg)" } as React.CSSProperties}
            >
              Porto Seguro, BA
            </span>
          </div>

        </section>

        <section className="shell">
          <EditingLine>
            <a href={`mailto:${EMAIL}`} className="btn-primary frame frame--hover" style={{ marginTop: 40 }}>
              <i>
                <Arrow size={16} />
              </i>
              Contact me
              <span className="handle-b" aria-hidden />
            </a>
          </EditingLine>
        </section>

        <section className="shell band" style={{ textAlign: "center" }}>
          <PenCurve label="about me!" />

          <Frame color="#111212" className="whats-up reveal">
            what&apos;s up
          </Frame>

          <p className="lede reveal" style={{ maxWidth: 900, margin: "clamp(50px, 6vw, 90px) auto 0" }}>
            I&apos;m Carlos{" "}
            <span className="photo-peek">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="inline-photo" src="/nudge/portrait.jpg" alt="" />
              <span className="polaroid photo-peek-card" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/nudge/portrait-scene.jpg" alt="" />
                <span className="hand">me</span>
              </span>
            </span>{" "}
            a product engineer in Brazil who picks the tool{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-mark mark-spin" src="/nudge/icon-clover-yellow.png" alt="" /> by
            the problem, not by habit{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="inline-mark mark-flip" src="/nudge/icon-hourglass-pink.png" alt="" />.
          </p>

          <ul className="skills">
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

        <section id="featured-works" className="shell" style={{ paddingTop: "clamp(40px, 6vw, 90px)" }}>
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
              Four products and the calls behind them. Not the tools I used, the decisions I made.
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
                <p className="proj-tab">
                  <Bars />
                  Project {String(i + 1).padStart(2, "0")}
                </p>
                <div className="proj-body">
                  <div className="proj-copy">
                    <p className="proj-date">{p.date}</p>
                    <h3 className="proj-title">{p.title}</h3>
                    <p className="proj-blurb">{p.blurb}</p>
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
                      <span>{p.image.split(".").pop()?.toUpperCase()}</span>
                      {p.image.split("/").pop()}
                    </span>
                  </Frame>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Footer />
      </main>

    </>
  );
}
