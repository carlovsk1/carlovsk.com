import { test } from "node:test";
import assert from "node:assert/strict";
import { adjacentPosts, formatPostDate, listedSlugs, readingMinutes, sortPosts, type Post } from "./posts.ts";

const post = (slug: string, date: string): Post =>
  ({ slug, date, title: slug, summary: "", project: "", tint: "", icon: "", minutes: 1 });

test("listedSlugs hides underscore drafts outside development", () => {
  const files = ["b.mdx", "_style-check.mdx", "notes.txt"];
  assert.deepEqual(listedSlugs(files, "production"), ["b"]);
  assert.deepEqual(listedSlugs(files, "development"), ["b", "_style-check"]);
});

test("readingMinutes counts prose at 230 wpm, minimum 1", () => {
  assert.equal(readingMinutes("word ".repeat(1150)), 5);
  assert.equal(readingMinutes(""), 1);
});

test("readingMinutes ignores the metadata export, imports and JSX tags", () => {
  const source = `export const metadata = {\n  title: "${"x ".repeat(500)}",\n};\n\nimport Foo from "./foo";\n\n${"word ".repeat(230)}\n<Shot\n  src="/a.png"\n  alt="${"y ".repeat(300)}"\n/>\n`;
  assert.equal(readingMinutes(source), 1);
});

test("formatPostDate is stable in a UTC-3 timezone", () => {
  assert.equal(formatPostDate("2026-11-16"), "16 Nov 2026");
});

test("sortPosts orders by date desc, then slug asc", () => {
  const sorted = sortPosts([post("a", "2026-11-01"), post("c", "2026-11-16"), post("b", "2026-11-16")]);
  assert.deepEqual(sorted.map((p) => p.slug), ["b", "c", "a"]);
});

test("adjacentPosts returns neighbours and nothing past the ends", () => {
  const posts = [post("b", "2026-11-16"), post("c", "2026-11-16"), post("a", "2026-11-01")];
  assert.equal(adjacentPosts(posts, "b").newer, undefined);
  assert.equal(adjacentPosts(posts, "b").older?.slug, "c");
  assert.equal(adjacentPosts(posts, "a").newer?.slug, "c");
  assert.equal(adjacentPosts(posts, "a").older, undefined);
  assert.deepEqual(adjacentPosts(posts, "missing"), {});
});
