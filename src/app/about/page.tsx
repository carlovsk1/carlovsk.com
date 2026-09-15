import type { Metadata } from "next";
import Footer from "@/components/nudge/Footer";
import SplitText from "@/components/nudge/SplitText";
import { Cursor, Frame, HandArrow, Nav, Polaroid, Ruler, Sticky } from "@/components/nudge/chrome";
import { PRINCIPLES, TIMELINE } from "@/lib/nudge";

export const metadata: Metadata = {
  title: "About - Nudge",
};

const RAIL = [
  {
    id: "bio",
    label: "Bio",
    icon: (
      <path d="M8 1.6 9.6 5l3.6.2-2.7 2.4.9 3.5L8 9.2l-3.4 1.9.9-3.5L2.8 5.2 6.4 5z" />
    ),
  },
  {
    id: "story",
    label: "Story",
    icon: <path d="M2 2h6v4H5.5v4H10v-2l4 3.5L10 15v-2H2z" />,
  },
  {
    id: "work",
    label: "Work",
    icon: <path d="M8 0l2.2 5.8L16 8l-5.8 2.2L8 16l-2.2-5.8L0 8l5.8-2.2z" />,
  },
];

export default function About() {
  return (
    <>
      <Nav active="/about" />
      <Ruler />

      <main className="shell" style={{ paddingTop: "clamp(50px, 7vw, 110px)" }}>
        <div style={{ marginBottom: "clamp(40px, 5vw, 80px)" }}>
          <SplitText as="h1" className="display display--lg" text="About" />
        </div>

        <div className="about-layout">
          <nav className="about-rail" aria-label="Sections">
            {RAIL.map((r) => (
              <a key={r.id} href={`#${r.id}`}>
                <i>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                    {r.icon}
                  </svg>
                </i>
                {r.label}
              </a>
            ))}
          </nav>

          <div className="about-body">
            <section id="bio" style={{ scrollMarginTop: 80 }}>
              <Frame color="#ecb22e" label="Main bio" style={{ padding: "clamp(28px, 4vw, 60px)" }}>
                <p className="lede" style={{ fontSize: "clamp(26px, 3.2vw, 42px)" }}>
                  I&apos;m Bejaman{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="inline-photo" src="/nudge/portrait-about.jpg" alt="" /> a product
                  designer in Chicago who gets excited{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="inline-mark" src="/nudge/icon-clover-yellow.png" alt="" /> about
                  making complicated things simple{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="inline-mark" src="/nudge/icon-hourglass-pink.png" alt="" />.
                </p>

                <p>
                  I spend my days designing for healthcare platforms, booking systems, and other
                  products where &apos;just figure it out&apos; isn&apos;t an option. The people
                  using these tools are busy, stressed, and have actual work to do. My job is to get
                  out of their way.
                </p>
                <p>
                  I&apos;ve worked on teams of two and teams of twenty. I&apos;ve had access to
                  endless user research and I&apos;ve had to make educated guesses with limited
                  data. I&apos;ve worked within strict component libraries and I&apos;ve built
                  design systems from scratch. What stays consistent is asking good questions,
                  collaborating with people who know more than me, and shipping things that actually
                  help.
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 28,
                    alignItems: "flex-end",
                    marginTop: 36,
                  }}
                >
                  <Sticky color="#f6e3af" style={{ maxWidth: 400 }}>
                    Currently, I&apos;m at Meridian Health working on experiences for mental health
                    clinicians and administrators. Before that, I spent almost two years at
                    StyleBook helping salons manage their businesses (and discovering that stylists
                    have very strong opinions about scheduling interfaces, which I deeply respect).
                  </Sticky>
                  <Polaroid
                    src="/nudge/portrait-smiling.png"
                    alt="Bejaman smiling"
                    caption="it's me"
                    width={165}
                    style={{ transform: "rotate(5deg)" }}
                  />
                </div>

                <p style={{ marginTop: 36 }}>
                  When I&apos;m not designing, you&apos;ll find me thinking about why some
                  interfaces feel intuitive and others make you want to throw your laptop out a
                  window. Usually with coffee.
                </p>
              </Frame>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 14 }}>
                <Cursor color="#ecb22e" />
                <span
                  className="pointer-tag"
                  style={
                    { "--tag": "#ecb22e", "--tag-ink": "#111212" } as React.CSSProperties
                  }
                >
                  Bejaman
                </span>
              </div>
            </section>

            <section id="story" style={{ marginTop: "clamp(70px, 9vw, 140px)", scrollMarginTop: 80 }}>
              <Frame
                color="#e01e5a"
                label="My story"
                style={{ padding: "clamp(28px, 4vw, 60px) clamp(20px, 3vw, 44px)" }}
              >
                <p className="hand" style={{ fontSize: "clamp(22px, 2.6vw, 34px)" }}>
                  dive into my work
                </p>

                <div className="principles">
                  {PRINCIPLES.map((p, i) => (
                    <div key={p.title} className="reveal">
                      <div
                        className="principle"
                        style={{ "--sticky": p.color } as React.CSSProperties}
                      >
                        <h3>{p.title}</h3>
                        <p>{p.body}</p>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginTop: 14,
                          justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                          paddingInline: 24,
                        }}
                      >
                        {/* The arrow always points back at the note it annotates. */}
                        {i % 2 === 0 ? (
                          <>
                            <HandArrow width={80} flip />
                            <span className="hand">{p.note}</span>
                          </>
                        ) : (
                          <>
                            <span className="hand">{p.note}</span>
                            <HandArrow width={80} />
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Frame>
            </section>

            <section id="work" style={{ marginTop: "clamp(70px, 9vw, 140px)", scrollMarginTop: 80 }}>
              <Frame
                color="#36c5f0"
                label="Timeline"
                style={{ padding: "clamp(20px, 3vw, 46px)" }}
              >
                {TIMELINE.map((job) => (
                  <article key={job.company} className="job reveal">
                    <div className="job-head">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={job.logo} alt="" />
                      <h3>{job.company}</h3>
                    </div>
                    <p>{job.body}</p>
                    <p className="job-period">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/nudge/icon-diamonds.png" alt="" width={13} height={13} />
                      {job.period}
                    </p>
                  </article>
                ))}
              </Frame>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <Ruler bottom />
    </>
  );
}
