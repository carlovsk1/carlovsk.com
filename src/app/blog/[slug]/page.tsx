import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TypeCover from "@/components/blog/TypeCover";
import Footer from "@/components/nudge/Footer";
import SplitText from "@/components/nudge/SplitText";
import { Arrow, Frame, Nav, Ruler } from "@/components/nudge/chrome";
import { adjacentPosts, formatPostDate, getPost, getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} - Carlovsk`,
    description: post.summary,
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  const { newer, older } = adjacentPosts(posts, slug);

  return (
    <>
      <Nav active="/blog" />

      <main className="shell" style={{ paddingTop: 48 }}>
        <Ruler />

        <article className="post">
          <header className="post-head">
            <p className="mono-label">
              {post.project} · {formatPostDate(post.date)} · {post.minutes} min
            </p>
            <SplitText as="h1" className="display display--post" text={post.title} />
            <p className="hand post-summary">{post.summary}</p>
          </header>

          <Frame className="post-cover">
            {post.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.cover.src} alt={post.cover.alt} />
            ) : (
              <TypeCover title={post.title} tint={post.tint} />
            )}
          </Frame>

          <div className="post-body">
            <Body />
          </div>

          <footer className="post-end">
            <Link href="/#featured-works" className="post-built">
              Built at {post.project} <Arrow size={18} />
            </Link>
            {newer || older ? (
              <nav className="post-nav" aria-label="More posts">
                {newer ? (
                  <Link href={`/blog/${newer.slug}`} className="post-nav-newer">
                    <span className="mono-label">← Newer</span>
                    {newer.title}
                  </Link>
                ) : null}
                {older ? (
                  <Link href={`/blog/${older.slug}`} className="post-nav-older">
                    <span className="mono-label">Older →</span>
                    {older.title}
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </footer>
        </article>
      </main>

      <Footer />
    </>
  );
}
