import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type PostMeta = {
  title: string;
  summary: string;
  date: string;
  project: string;
  cover?: { src: string; alt: string };
  tint: string;
  icon: string;
};

export type Post = PostMeta & { slug: string; minutes: number };

const POSTS_DIR = path.join(process.cwd(), "src/content/blog");
const WORDS_PER_MINUTE = 230;

/** Slugs of the .mdx files to publish. Files starting with "_" are local drafts, listed only in development. */
export function listedSlugs(files: string[], env: string | undefined): string[] {
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length))
    .filter((slug) => !slug.startsWith("_") || env === "development");
}

export function readingMinutes(source: string): number {
  const prose = source
    .replace(/^export const metadata = \{[\s\S]*?^\};/m, "")
    .replace(/^import .*$/gm, "")
    .replace(/<[^>]*>/g, "");
  const words = prose.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPostDate(iso: string): string {
  return dateFormat.format(new Date(iso));
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function adjacentPosts(posts: Post[], slug: string): { newer?: Post; older?: Post } {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return { newer: posts[index - 1], older: posts[index + 1] };
}

export async function getPosts(): Promise<Post[]> {
  const slugs = listedSlugs(await readdir(POSTS_DIR), process.env.NODE_ENV);
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata } = (await import(`@/content/blog/${slug}.mdx`)) as { metadata: PostMeta };
      const minutes = readingMinutes(await readFile(path.join(POSTS_DIR, `${slug}.mdx`), "utf8"));
      return { ...metadata, slug, minutes };
    }),
  );
  return sortPosts(posts);
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((post) => post.slug === slug);
}
