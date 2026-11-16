import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import TypeCover from "@/components/blog/TypeCover";
import Footer from "@/components/nudge/Footer";
import SplitText from "@/components/nudge/SplitText";
import { Nav, Ruler } from "@/components/nudge/chrome";
import { formatPostDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog - Carlovsk",
};

export default async function Blog() {
  const posts = await getPosts();

  return (
    <>
      <Nav active="/blog" />

      <main className="shell" style={{ paddingTop: 48 }}>
        <Ruler />

        <div style={{ marginTop: "clamp(48px, 7vw, 100px)" }}>
          <SplitText as="h1" className="display display--page" text="Blog" />
        </div>
        <p className="hand" style={{ marginTop: 14 }}>
          the decisions behind work that shipped
        </p>

        <div className="folders">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="folder reveal"
              style={{ "--tint": post.tint } as CSSProperties}
            >
              <div className="folder-top">
                <div className="folder-date">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.icon} alt="" />
                  {formatPostDate(post.date)}
                </div>
                <div className="folder-slope" aria-hidden />
              </div>

              <div className="folder-img">
                {post.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.cover.src} alt={post.cover.alt} />
                ) : (
                  <TypeCover title={post.title} tint={post.tint} />
                )}
              </div>

              <div className="folder-cap">
                <p className="mono-label folder-meta">
                  {post.project} · {post.minutes} min
                </p>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
