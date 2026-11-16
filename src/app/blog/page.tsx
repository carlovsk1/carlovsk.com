import type { Metadata } from "next";
import Footer from "@/components/nudge/Footer";
import SplitText from "@/components/nudge/SplitText";
import { Nav, Ruler } from "@/components/nudge/chrome";
import { POSTS } from "@/lib/nudge";

export const metadata: Metadata = {
  title: "Blog - Carlovsk",
};

export default function Blog() {
  return (
    <>
      <Nav active="/blog" />

      <main className="shell" style={{ paddingTop: 48 }}>
        <Ruler />

        <div style={{ marginTop: "clamp(48px, 7vw, 100px)" }}>
          <SplitText as="h1" className="display display--page" text="Blog" />
        </div>
        <p className="hand" style={{ marginTop: 14 }}>
          notes on what I&apos;m building. first ones landing soon!
        </p>

        <div className="folders">
          {POSTS.map((post) => (
            <article
              key={post.slug}
              className="folder reveal"
              style={{ "--tint": post.tint } as React.CSSProperties}
            >
              <div className="folder-top">
                <div className="folder-date">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.icon} alt="" />
                  {post.date}
                </div>
                <div className="folder-slope" aria-hidden />
              </div>

              <div className="folder-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt={post.alt} />
              </div>

              <div className="folder-cap">
                <h3>{post.title}</h3>
                <p>{post.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
