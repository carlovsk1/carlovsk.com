import type { CSSProperties } from "react";
import type { Metadata } from "next";
import AboutRail from "@/components/nudge/AboutRail";
import Footer from "@/components/nudge/Footer";
import RiseLines from "@/components/nudge/RiseLines";
import SplitText from "@/components/nudge/SplitText";
import { Cursor, Frame, HandArrow, Nav, Polaroid, Ruler, Sticky } from "@/components/nudge/chrome";
import { PRINCIPLES, TIMELINE } from "@/lib/nudge";

export const metadata: Metadata = {
  title: "About - Carlovsk",
};

/* A collaborator parked on the section's frame, idly drifting over it. */
function Collab({ label, color, ink = "#111212", style }: { label: string; color: string; ink?: string; style: CSSProperties }) {
  return (
    <div className="collab" aria-hidden style={style}>
      <Cursor color={color} />
      <span className="pointer-tag" style={{ "--tag": color, "--tag-ink": ink } as CSSProperties}>
        {label}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <>
      <Nav active="/about" />

      <main className="shell" style={{ paddingTop: 48 }}>
        <Ruler />

        <div className="about-layout" style={{ marginTop: "clamp(48px, 7vw, 100px)" }}>
          <AboutRail />

          <div className="about-body">
            <div>
              <SplitText as="h1" className="display display--page" text="About" />
            </div>

            <section id="bio">
              <Frame color="#ecb22e" label="Main bio" style={{ padding: "clamp(28px, 4vw, 60px)" }}>
                <RiseLines className="lede" style={{ fontSize: "clamp(26px, 3.2vw, 42px)" }}>
                  I&apos;m Carlos{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="inline-photo" src="/nudge/portrait.jpg" alt="" /> a product
                  engineer in Brazil who ships SaaS{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="inline-mark" src="/nudge/icon-clover-yellow.png" alt="" /> end to
                  end, in code and no-code{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="inline-mark" src="/nudge/icon-hourglass-pink.png" alt="" />.
                </RiseLines>

                <p>
                  I spend my days on software people run a business on: cost segregation studies,
                  marketing agents, booking and billing. Code is the cheap part now. Deciding what
                  to build, and refusing the states the product must never reach, is the job.
                </p>
                <p>
                  I started in digital marketing before I could legally drive, then opened the
                  Shopify editor to fix one thing on a dropshipping store and did not close it for
                  years. Three stores, R$150K a year, breaking even every single month: tuition, not
                  salary. After that came two years building professionally in Bubble, because an
                  idea live in days beats a perfect one in months, and now Next.js and TypeScript on
                  the days the problem asks for code.
                </p>

                <div className="bio-notes">
                  <Sticky color="#f6e3af" className="bio-note-now">
                    Right now I&apos;m at R.E. Cost Seg, engineering a cost segregation SaaS in
                    Next.js, TypeScript and Supabase, rebuilt from the Bubble app it used to be.
                    Before that I built the agent core of arOS, a marketing OS that reached 30,000
                    users.
                  </Sticky>
                  <Polaroid
                    src="/nudge/portrait-scene.jpg"
                    alt="Carlos at a vineyard at sunset"
                    caption="me"
                    width={165}
                    className="bio-polaroid"
                  />
                  <Sticky color="#f6e3af" rotate={4} className="bio-note-off">
                    When I&apos;m not shipping, I&apos;m usually building the tool I wished existed:
                    a plugin builder for the Bubble developers I came from, two Claude Code skills, a
                    free menu bar timer written the evening the paid one stopped being free. Usually
                    with coffee.
                  </Sticky>
                </div>
              </Frame>

              <Collab label="carlovsk" color="#ecb22e" style={{ top: "37%", right: "4%" }} />
            </section>

            <section id="story">
              <Frame
                color="#e01e5a"
                label="My story"
                style={{ padding: "clamp(28px, 4vw, 56px)" }}
              >
                <p className="hand" style={{ fontSize: "clamp(22px, 2.6vw, 34px)" }}>
                  how I work
                </p>

                <div className="principles">
                  {PRINCIPLES.map((p, i) => {
                    const right = i % 2 === 1;
                    return (
                      <div key={p.title} className="principle-row reveal" data-side={right ? "right" : "left"}>
                        <div className="principle" style={{ "--sticky": p.color } as CSSProperties}>
                          <h3>{p.title}</h3>
                          <p>{p.body}</p>
                        </div>
                        {/* The arrow starts at the card and points out at its note. */}
                        <div className="principle-note">
                          {right ? (
                            <>
                              <span className="hand">{p.note}</span>
                              <HandArrow width={72} flip />
                            </>
                          ) : (
                            <>
                              <HandArrow width={72} />
                              <span className="hand">{p.note}</span>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Frame>

              <Collab label="My story" color="#e01e5a" ink="#ffffff" style={{ top: "44%", right: "-1%" }} />
            </section>

            <section id="work">
              <Frame color="#36c5f0" label="My work" style={{ padding: "clamp(28px, 4vw, 56px)" }}>
                <h2 className="timeline-title">Timeline</h2>
                {TIMELINE.map((job) => {
                  const current = job.period.endsWith("Current");
                  return (
                    <article key={job.company} className="job reveal">
                      <div className="job-head">
                        <span
                          aria-hidden
                          className="job-logo"
                          style={{ background: job.logoColor }}
                        >
                          {job.initials}
                        </span>
                        <h3>{job.company}</h3>
                      </div>
                      <p>{job.body}</p>
                      <p className="job-period" data-current={current || undefined}>
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                          {current ? (
                            <path d="M10 0 2 9.5h5.2L6 16l8-9.6H8.8z" />
                          ) : (
                            <path d="M1 4.5a3.5 3.5 0 0 1 7 0v3.5H4.5A3.5 3.5 0 0 1 1 4.5zM8 4.5a3.5 3.5 0 0 1 7 0A3.5 3.5 0 0 1 11.5 8H8zM1 11.5A3.5 3.5 0 0 1 4.5 8H8v3.5a3.5 3.5 0 0 1-7 0zM8 8h3.5a3.5 3.5 0 1 1-3.5 3.5z" />
                          )}
                        </svg>
                        {job.period}
                      </p>
                    </article>
                  );
                })}
              </Frame>

              <Collab label="My work" color="#36c5f0" style={{ top: "30%", right: "1%" }} />
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
