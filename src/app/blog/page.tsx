import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/nudge/Footer";
import SplitText from "@/components/nudge/SplitText";
import { Nav, Ruler } from "@/components/nudge/chrome";
import { POSTS } from "@/lib/nudge";

export const metadata: Metadata = {
  title: "Journal - Nudge",
};

export default function Blog() {
  return (
    <>
      <Nav active="/blog" />
      <Ruler />

      <main className="shell" style={{ paddingTop: "clamp(50px, 7vw, 110px)" }}>
        <SplitText as="h1" className="display display--lg" text="Journal" />

        <div className="posts">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="post reveal"
              data-cursor="See"
              style={{ "--tint": post.tint } as React.CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.image} alt={post.alt} />
              <div className="post-meta">
                <i>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.icon} alt="" />
                </i>
                <div>
                  <h3>{post.title}</h3>
                  <time>{post.date}</time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
      <Ruler bottom />
    </>
  );
}
