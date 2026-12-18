# Blog Posts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn `/blog` into a working MDX blog with a post page, a linked index, per-post share images, and the first three R.E. Cost Seg posts.

**Architecture:** Posts are `src/content/blog/<slug>.mdx` files exporting a `metadata` object. A server-only module, `src/lib/posts.ts`, lists the files, imports each post's metadata, computes reading time and sorts the posts. The index, the post page (`/blog/[slug]`, statically generated) and the share image all read from that module. Shared MDX components (`Shot`, `Aside`, `Frame`) are wired through `src/mdx-components.tsx`.

**Tech Stack:** Next.js 16.2.4 App Router, React 19.2, `@next/mdx`, Node 22 built-in test runner with `--experimental-strip-types` (no test dependency), `next/og`.

**Spec:** `docs/superpowers/specs/2026-11-16-blog-posts-design.md`

## Global Constraints

- Before writing Next code, read `node_modules/next/dist/docs/01-app/02-guides/mdx.md` and the `opengraph-image` file-convention doc under `node_modules/next/dist/docs/01-app/03-api-reference/` (per `AGENTS.md`). In Next 16, `params` is a Promise.
- No em dash (U+2014) or en dash (U+2013) in any copy: titles, summaries, captions, body, labels.
- Posts are in English, first person, Carlos's voice; authorship rules from the spec's Anti-goals section are binding.
- Never write: PartnerStack, Jev, TypeSafe, advisor firm names, commission rates, prices, conversion numbers, client names, emails or dollar amounts from client data, "top author", "four days".
- Edit `src/app/globals.css` only with the Edit tool. If CSS stops hot-reloading: stop `next dev`, `rm -rf .next/dev`, restart.
- Visual work is done only after it is seen rendering in headless Chrome over the DevTools Protocol at 1440px and 390px (the CDP script pattern in the project memory; no Playwright).
- Reuse `Nav`, `Ruler`, `Frame`, `Sticky` from `src/components/nudge/chrome.tsx`, `SplitText`, `Footer`, `.reveal`, `.hand`.
- **Before Task 1:** the branch carries uncommitted Nudge work (`git status`). Do not let blog commits absorb it; Carlos decides whether it is committed first.

## Review Focus

- A post dated `2026-11-16` shown as "15 Nov 2026" because the reader is in Brazil (UTC-3): dates format in UTC. Pinned in Task 1 (`TZ=America/Bahia` in the test script).
- Three posts published the same day: order and newer/older links must be deterministic. Pinned in Task 1 (date desc, then slug asc).
- A long post title at 390px: no horizontal page scroll on the post page or the index. Checked in Tasks 2 and 3 with the fixture's long title.
- A post without `cover`: typographic cover on both the post page and the index card. Checked in Tasks 2 and 3 (the fixture has no cover).
- `_style-check` must 404 in production and unknown slugs must 404. Pinned in Task 1 (`listedSlugs`) and checked in Task 4 with `next build && next start`.

---

### Task 1: MDX pipeline and the posts module

**Files:**
- Modify: `package.json` (deps + `test` script), `next.config.ts`, `tsconfig.json`
- Create: `src/mdx-components.tsx`, `src/lib/posts.ts`, `src/lib/posts.test.ts`

**Interfaces:**
- Produces (`src/lib/posts.ts`):
  - `type PostMeta = { title: string; summary: string; date: string; project: string; cover?: { src: string; alt: string }; tint: string; icon: string }`
  - `type Post = PostMeta & { slug: string; minutes: number }`
  - `listedSlugs(files: string[], env: string | undefined): string[]`
  - `readingMinutes(source: string): number`
  - `formatPostDate(iso: string): string`
  - `sortPosts(posts: Post[]): Post[]`
  - `adjacentPosts(posts: Post[], slug: string): { newer?: Post; older?: Post }`
  - `getPosts(): Promise<Post[]>` (sorted), `getPost(slug: string): Promise<Post | undefined>`
- Produces: `src/mdx-components.tsx` exporting `useMDXComponents(components: MDXComponents): MDXComponents` (Task 2 adds entries).

- [ ] **Step 1: Install and configure MDX**

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
```

Wrap the existing config in `next.config.ts` with `createMDX()` (no plugins) and set `pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"]`, keeping `images.qualities`. Create `src/mdx-components.tsx` returning `components` unchanged. Add `"allowImportingTsExtensions": true` to `tsconfig.json` (needed by the test's `./posts.ts` import; valid because `noEmit` is on). Add the script:

```json
"test": "TZ=America/Bahia node --experimental-strip-types --test src/lib/posts.test.ts"
```

- [ ] **Step 2: Write the failing tests in `src/lib/posts.test.ts`**

```ts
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
```

- [ ] **Step 3: Run `npm test`.** Expected: FAIL, `./posts.ts` not found.

- [ ] **Step 4: Implement `src/lib/posts.ts`**

Top-level imports only `node:fs/promises` and `node:path` (plus `import type`), so Node can load it without the `@/` alias; no enums or other non-strippable TS. `readingMinutes`: drop the `export const metadata = {...}` block, `import` lines and `<...>` tags (multi-line), count tokens containing a letter or digit, `Math.max(1, Math.round(words / 230))`. `formatPostDate`: `Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })`. `getPosts`: `readdir(path.join(process.cwd(), "src/content/blog"))` → `listedSlugs(files, process.env.NODE_ENV)` → for each slug, `import(\`@/content/blog/${slug}.mdx\`)` for `metadata` and `readFile` for `readingMinutes` → `sortPosts`. `sortPosts` returns a new array.

- [ ] **Step 5: Run `npm test` and `npx tsc --noEmit`.** Expected: all 6 tests PASS; no type errors.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json src/mdx-components.tsx src/lib/posts.ts src/lib/posts.test.ts
git commit -m "feat(blog): add MDX pipeline and posts module"
```

---

### Task 2: Post page and MDX components

**Files:**
- Create: `src/app/blog/[slug]/page.tsx`, `src/components/blog/Shot.tsx`, `src/components/blog/Aside.tsx`, `src/components/blog/TypeCover.tsx`, `src/content/blog/_style-check.mdx`
- Modify: `src/mdx-components.tsx`, `src/app/globals.css` (new `/* ---------- post ---------- */` block after the blog block), `src/app/page.tsx` (add `id="featured-works"` to the Featured Works `<section>`)

**Interfaces:**
- Consumes: everything Task 1 produces.
- Produces:
  - `Shot({ src, alt, caption }: { src: string; alt: string; caption?: string })`: the screenshot in a `Frame`, caption in `.hand`.
  - `Aside({ children, color }: { children: ReactNode; color?: string })`: a `Sticky` (default `#f6e3af`) that sits in the right margin at ≥1200px and inline below.
  - `TypeCover({ title, tint }: { title: string; tint: string })`: the post title set large on its tint; used by the post page and (Task 3) the index card.
  - `useMDXComponents` now returns `{ ...components, Shot, Aside, Frame }`.

- [ ] **Step 1: Write the fixture `src/content/blog/_style-check.mdx`.** No `cover`. Title long on purpose: `"A Deliberately Long Title That Has To Wrap Cleanly On A Phone Screen"`. Body exercises h2, h3, paragraphs, a link, ordered and unordered lists, a blockquote, inline code, a fenced code block, one `<Shot>` using `/images/projects/recs-workflows.png`, and one `<Aside>`. It is a permanent local style reference (hidden in production by `listedSlugs`).

- [ ] **Step 2: Build the page**

`generateStaticParams()` from `getPosts()`; `export const dynamicParams = false`; `generateMetadata` → title `` `${post.title} - Carlovsk` ``, description `summary`, `openGraph: { type: "article", publishedTime: date }`. Body via `await import(\`@/content/blog/${slug}.mdx\`)`. Layout follows the spec's "Post page" sketch: `Nav active="/blog"`, `Ruler`, meta line `{project} · {formatPostDate(date)} · {minutes} min` in mono, title with `SplitText` (new `display--post` size, smaller than `display--page`), summary as a `.hand` note, cover in a `Frame` or `TypeCover`, body in `.post-body` (about 680px), then the end block: "Built at {project}" linking to `/#featured-works`, and newer/older links from `adjacentPosts`, then `Footer`.

- [ ] **Step 3: Verify in the browser.** With `npm run dev`, capture `/blog/_style-check` at 1440px and 390px, scrolling viewport by viewport. Expected: every element styled; the aside in the margin at 1440px and inline at 390px; `document.documentElement.scrollWidth <= 390` at 390px; no console errors.

- [ ] **Step 4: Commit**

```bash
git add "src/app/blog/[slug]/page.tsx" src/components/blog src/content/blog/_style-check.mdx src/mdx-components.tsx src/app/globals.css src/app/page.tsx
git commit -m "feat(blog): add post page and shared MDX components"
```

---

### Task 3: Index wired to posts, and the home blurb

**Files:**
- Modify: `src/app/blog/page.tsx`, `src/lib/nudge.ts` (delete `POSTS`; change `PROJECTS[0].blurb`), `src/app/globals.css` (`.folder` as a link, `.folder-meta`)

**Interfaces:**
- Consumes: `getPosts`, `formatPostDate`, `Post`, `TypeCover`.

- [ ] **Step 1: Rewire the index.** The page becomes async over `getPosts()`. Each `.folder` is a `Link` to `/blog/{slug}`; the tab shows `icon` + `formatPostDate(date)`; the image area shows `cover` or `TypeCover`; the caption keeps title and summary and adds `{project} · {minutes} min`. Delete the "notes on what I'm building. first ones landing soon!" note. Delete `POSTS` from `src/lib/nudge.ts` after `grep -rn "POSTS" src` shows no other use.

- [ ] **Step 2: Replace the home blurb.** In `PROJECTS[0]` (R.E. Cost Seg), set exactly:

```ts
blurb: "I built Make Core, the engine that replaced Make and Zapier, and led the move of every client out of Bubble.",
```

- [ ] **Step 3: Verify in the browser.** Capture `/blog` and `/` at 1440px and 390px. Expected: the fixture card shows its typographic cover, date and "min"; clicking a card opens its post; no horizontal scroll at 390px; the R.E. Cost Seg card on the home shows the new blurb.

- [ ] **Step 4: Commit**

```bash
git add src/app/blog/page.tsx src/lib/nudge.ts src/app/globals.css
git commit -m "feat(blog): link the index to real posts and correct the R.E. Cost Seg blurb"
```

---

### Task 4: Share image per post

**Files:**
- Create: `src/lib/og-font.ts`, `src/app/blog/[slug]/opengraph-image.tsx`
- Modify: `src/app/opengraph-image.tsx` (import the moved loader)

**Interfaces:**
- Produces: `loadArchivoBlack(): Promise<ArrayBuffer | null>`, moved unchanged from the local `archivoBlack()` in `src/app/opengraph-image.tsx` (Satori cannot read the Technor woff2).

- [ ] **Step 1: Build the image.** 1200×630 PNG with the post title in Archivo Black, its tint, the project and `carlovsk.com/blog`, in the Nudge look (white ground, faint grid). Static for every slug from `getPosts()`.

- [ ] **Step 2: Verify.** Open `/blog/_style-check/opengraph-image` in Chrome and look at it: the long title wraps inside the card. The post page `<head>` contains an `og:image` pointing at it. Then `npm run build && npm run start` and check: `curl -s -o /dev/null -w "%{http_code}" localhost:3000/blog/_style-check` → `404`; `/blog/does-not-exist` → `404`; `/blog` lists no fixture.

- [ ] **Step 3: Commit**

```bash
git add src/lib/og-font.ts src/app/opengraph-image.tsx "src/app/blog/[slug]/opengraph-image.tsx"
git commit -m "feat(blog): add per-post share images"
```

---

### Tasks 5 to 7: The three posts

Each post is one task with the same steps. Material, angle, authorship and what to avoid are in the spec section "The three launch posts"; the writing rules are in the spec section "Writing rules". All three use `project: "R.E. Cost Seg"` and `date: "2026-11-16"` (update to the real merge date if it slips).

| Task | Slug | Working title | Cover source | tint / icon |
|---|---|---|---|---|
| 5 | `moving-a-live-saas-out-of-bubble` | Moving a Live SaaS Out of Bubble | `recs-questionnaire.png` | `#D9F2E4` / `/nudge/icon-flower-green.png` |
| 6 | `make-core` | Make Core: One Engine Instead of Make, Zapier and HubSpot | `recs-workflows.png` | `#FBEBC6` / `/nudge/icon-clover-yellow.png` |
| 7 | `self-checkout-without-a-salesperson` | Self-Checkout Without a Salesperson | `recs-estimate.png` | `#FBD3E2` / `/nudge/icon-hourglass-pink.png` |

The Task 5 slug replaces the spec's `rebuilding-a-bubble-saas-in-nextjs`: that card was never linked, and the slug should match the new title.

**Files (per post):** Create `src/content/blog/<slug>.mdx` and `public/images/blog/<slug>-cover.png`.

- [ ] **Step 1: Build the fact sheet.** Read every source the spec lists for the post (in `~/Apps/recs-core/recs-core`) and write `<scratchpad>/<slug>-sources.md`: one line per claim the post will make, each with its file path, spec name or commit hash. A claim without a source does not go in the post.

- [ ] **Step 2: Crop the cover.** Copy the source screenshot and crop it with `sips` (`-c <height> <width> --cropOffset <y> <x>`) so the sidebar's bottom strip (referral card and account email) is gone. Open the result and confirm nothing personal or client-related is visible.

- [ ] **Step 3: Write the post.** Export `metadata` with the table's values, a one-line `summary` and `cover: { src: "/images/blog/<slug>-cover.png", alt }`. Result in the first paragraph; 900 to 1,400 words; `Shot` and `Aside` where they help; a built component only if a part is clearer shown than told.

- [ ] **Step 4: Run the copy checks.** Each command must print nothing except the word count:

```bash
grep -nE $'—|–' src/content/blog/<slug>.mdx
grep -niE "partnerstack|jev|typesafe|recostseg\.com|top author|four days" src/content/blog/<slug>.mdx
sed '/^export const metadata/,/^};/d' src/content/blog/<slug>.mdx | wc -w   # 900 to 1400
```

- [ ] **Step 5: Verify in the browser.** Capture `/blog/<slug>` at 1440px and 390px. Expected: cover, meta line with 4 to 6 min, every `Shot` and `Aside` renders, newer/older links point at the other posts, no horizontal scroll.

- [ ] **Step 6: Carlos reviews.** Send him the localhost link and the fact sheet; apply his edits; rerun Steps 4 and 5.

- [ ] **Step 7: Commit**

```bash
git add src/content/blog/<slug>.mdx public/images/blog/<slug>-cover.png
git commit -m "feat(blog): publish <working title>"
```

---

### Final check (after Task 7)

- [ ] `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass.
- [ ] `/blog` at 1440px and 390px shows exactly the three posts, newest first and in slug order within the same date, each with cover, date, project and minutes.
- [ ] The pull request description carries the three fact sheets as the source list.
