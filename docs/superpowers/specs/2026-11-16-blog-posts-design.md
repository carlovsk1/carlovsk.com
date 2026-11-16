# Blog: Post Pages and the First Three Posts — Design

**Date:** 2026-11-16
**Owner:** Carlos (carlovsk)
**Branch:** `feat/nudge-clone`

## Intent

`/blog` today is three unlinked folder cards marked "Coming soon", fed by the `POSTS` array in
`src/lib/nudge.ts`. There is no page to read a post on. This work turns it into a working blog and
publishes the first three posts.

The blog exists to get Carlos hired. Its readers are **recruiters**, who skim for signal (what he
shipped, at what scale, which decision was his), and **prospective clients**, who want proof he
ships products that go live and hold up. Every post tells one decision on shipped work and what came
of it. It is not a tutorial and not a diary.

Going forward most posts will come from the many projects Carlos built inside R.E. Cost Seg's
`recs-core` monorepo, mined from the code, specs and Linear rather than dictated by him. The setup
built here has to make each new post cheap to add, including posts that need a custom component.

## Goals

- A post page at `/blog/[slug]` in the site's existing Nudge visual language.
- The `/blog` index linking each card to a real post, with real date, project and reading time.
- Posts authored as MDX files in the repo, with the option to import a custom component per post.
- Three launch posts, written in English, in Carlos's first-person voice.
- A share image per post, because recruiters mostly arrive through links posted on LinkedIn.

## Non-goals (for now)

- Syntax highlighting (code blocks start as plain mono), RSS, search, comments, newsletter, tag or
  project filters (revisit past ~20 posts), CMS, translations.
- Posts on **arOS** and **FixaAí**. Carlos has no material beyond the two or three sentences already on
  the site, so they stay on the home and About pages and leave the blog. Their two `POSTS` entries
  (`the-agent-core-behind-aros`, `zero-to-a-thousand-students`) are removed.
- A post on the **Intake gate** experiment (`experiments/jev-intake-gate`). Its README says "Nothing
  here is product code" and it names a model vendor. Held until Carlos clears it.
- A post on the **MCP app** (cost seg inside ChatGPT and Claude). It is live but not launched; it may be
  drafted later but not published before the launch.

## Anti-goals

- **Invented facts.** Every claim in a post must trace to recs-core code, a spec or design doc, a
  commit, Linear, or copy already on the site. A recruiter will ask about the post in an interview.
- **Overstated authorship.** Claims match what Carlos built, confirmed by him on 2026-11-16:
  - The Next.js rewrite was team work ("we"). Carlos **decided and led the Bubble data migration** ("I").
  - Make Core was his idea and he built all of the first version; Pedro only applied updates later.
    The event-system rules were his idea too, although Alexandre committed them.
  - Selling through self-checkout was a company decision that already existed in the Bubble app.
    Carlos built the self-checkout in the new app; the Stripe payments layer under it is Alexandre's.
  - Do not claim he is the repo's top author: Rodrigo commits under two emails and has more commits.
- **Leaked sensitive data.** Never name advisor firms (including the migration pilot firm),
  PartnerStack, model vendors (Jev/TypeSafe), commission rates, pricing internals, conversion numbers,
  client names, emails, addresses or dollar amounts, or show real client documents, recordings or
  HubSpot data.
- **Reads as AI-written.** No em dash or en dash in any copy (titles, captions, body, metadata). No
  generated-landing tells. Concrete numbers inside real sentences instead of stat strips.
- **Developer-only.** A recruiter who cannot code must get the point of every post.

## Constraints

- Next.js 16.2.4 (App Router), React 19.2, Tailwind 4. Per `AGENTS.md`, read the bundled docs before
  writing code: MDX is `node_modules/next/dist/docs/01-app/02-guides/mdx.md` (`@next/mdx`,
  `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`, plus the required `mdx-components.tsx`).
- Reuse the Nudge components and CSS already in the repo: `Nav`, `Ruler`, `Frame`, `Sticky`,
  `Polaroid`, `HandArrow`, `Cursor` (`src/components/nudge/chrome.tsx`), `SplitText`, `Footer`, the
  `.reveal` motion, and the folder card styles (`.folders`, `.folder*` around line 1213 of
  `src/app/globals.css`, mobile rules near line 1763).
- Fonts: Archivo Black display, IBM Plex Mono, the handwritten face used by `.hand`, the body face
  used across pages (see `src/app/fonts/` and `layout.tsx`).
- Only approved photos of Carlos: `public/nudge/portrait.jpg` and `portrait-scene.jpg`.
- Dev-server gotcha in this worktree: edit `globals.css` with the Edit tool (shell writes do not reach
  Turbopack's watcher); if CSS stops updating, stop `next dev`, `rm -rf .next/dev`, restart.
- Nothing visual counts as done until it has been seen rendering in a browser (headless Chrome over
  the DevTools Protocol; no Playwright in this repo).

## Approaches

1. **MDX files in the repo (chosen).** One `.mdx` per post: Markdown for prose, and any React
   component imported where a post needs it. Officially supported by Next 16 through `@next/mdx`.
   Publishing means a commit and a merge, which already deploys on Vercel. Carlos picked it because
   he will want custom components on some pages.
2. **One TSX page per post.** No dependencies and total freedom, but long prose in JSX is hard to read
   and edit. Fine for three posts, painful at fifteen.
3. **Headless CMS (Notion, Sanity).** Lets someone edit in a UI, but the posts are drafted from code by
   the same person who commits them, so a CMS only adds an external service and a sync. Dropped.

## Decisions

### Content model

- Posts live at `src/content/blog/<slug>.mdx`. The file name is the slug.
- Each post exports a `metadata` object with at least: `title`, `summary` (the one-line blurb, also
  the meta description), `date` (ISO, real publish date), `project` (e.g. `"R.E. Cost Seg"`),
  `cover` (optional `{ src, alt }`), `tint` and `icon` (the folder colour and icon the index already
  uses, from the existing `public/nudge/icon-*` set).
- The MDX metadata is the single source of truth: the `POSTS` array in `src/lib/nudge.ts` is replaced
  by data read from the posts, ordered by `date`, newest first.
- Pages are statically generated (`generateStaticParams`, unknown slugs 404).
- Reading time is computed from the post's word count, not typed by hand.
- Shared MDX element styles and the components every post may use (a screenshot with caption, the
  `Sticky` aside, `Frame`) are wired through `mdx-components.tsx`. A one-off component is imported
  directly inside the post that needs it, and lives next to it or under `src/components/blog/`.

### Post page (`/blog/[slug]`)

```
[nav]  [ruler]
R.E. COST SEG · 16 NOV 2026 · 6 MIN            ← mono, small
REBUILDING A BUBBLE                            ← display, very large (SplitText)
SAAS IN NEXT.JS
  what survives a rewrite...                   ← summary as a handwritten note
┌ Frame ─────────────────────────────┐
│  cover screenshot                  │         ← or a typographic cover when no image
└────────────────────────────────────┘
      body in one column, about 680px
      screenshots with captions inside the text
      Sticky asides pushed into the margin ──▶ [sticky]   (inline on mobile)
      code blocks in plain mono
──────────────
"Built at R.E. Cost Seg" → link back to that project on the home page
← previous post · next post →
[footer, which already carries "Let's talk"]
```

- The result of the story appears in the first paragraph, so a 30-second reader leaves with the signal.
- `generateMetadata` per post: title `"<Post title> - Carlovsk"` (matching the existing page titles),
  description from `summary`.
- **Typographic cover:** a post without `cover` shows its title large on its `tint` colour, both at
  the top of the post and in its index card.
- Exact spacing, the margin behaviour of asides and the end-of-post block are tuned on localhost with
  Carlos looking at the real page.

### Index (`/blog`)

- Folder cards stay. Each becomes a link to its post.
- The tab shows the real date instead of "Coming soon"; the caption keeps title and summary and adds
  project and reading time.
- The handwritten note "notes on what I'm building. first ones landing soon!" is removed (replacement,
  if any, is the builder's call; no em dashes).
- The two-column grid stays; no filters yet.

### Share image

- Each post gets its own Open Graph image with the post title, built with `next/og` like the root
  `src/app/opengraph-image.tsx` (reuse its font-loading approach). Its look should match the Nudge
  pages, not the older wall design the root card still uses.

### Where a post's visuals come from

In this order, for this and every future post:

1. A screenshot already in the repo (`public/images/projects/`).
2. A screenshot captured from recs-core running locally (`packages/web`, `npm run dev`, which points
   at a remote Supabase project). This needs a login; how Carlos provides one is decided when the first
   post needs it. Every capture is checked for real client data before use.
3. A component built for the post with fictional data, when no screenshot exists or the real screen
   only holds sensitive data.

The three launch posts need only (1), plus (3) where a story is clearer shown than told.

The existing screenshots show Carlos's work email and an "Earn $500 / Give 10%" referral card in the
bottom-left of the app sidebar. Blog covers use crops without that strip (my call: the images are
already public on the home page, so they are otherwise kept as they are; the estimate figures belong
to a test property).

### Writing rules

- English, first person ("I"), Carlos's voice as on the About page. Carlos reviews every post before
  merge.
- One decision and its result per post; result up front; roughly 900 to 1,400 words (4 to 6 minutes).
- Readable without code; at most a short snippet or two for technical readers.
- Keep a source list for each post (file paths, spec names, commit hashes) in the pull request
  description, not in the post.
- End with the link back to the project; the footer's "Let's talk" does the asking.

## The three launch posts

All three are launched features at R.E. Cost Seg. Material lives in
`~/Apps/recs-core/recs-core` (note: `specs/` and `docs/` are gitignored there, so they cannot be
attributed through git).

### 1. Moving a live SaaS out of Bubble

- Slug: `rebuilding-a-bubble-saas-in-nextjs` (kept from the current card). The final title is the
  builder's call but must not imply Carlos rebuilt the whole app alone.
- Angle: the team rebuilt the product in Next.js; Carlos decided and led how every client, study,
  document and Form 3115 moved out of the live Bubble app without breaking anyone. **Result for the
  first paragraph: every client and every record that lived in Bubble has been migrated.** (Do not
  claim the Bubble app was shut down; that was not confirmed.) Team numbers (DORA, release notes) are
  "we"; migration decisions are "I".
- Sources: `README.md`, `TECH_STACK.md`; the migration at `packages/api/src/functions/migration/`
  (`phases/`, `dictionaries/`, `identity/`, `__fixtures__/`) and its history since 2026-08-10;
  `docs/audits/dora-baseline.md` and `scripts/dora/`; the changelog at
  `packages/web/src/app/(internal)/changelog/`; git history.
- Facts already established: repo started 2026-03-19 (by Alexandre), first production deploy
  2026-05-15; about 9,400 commits across 5+ engineers; the migration framework is Carlos's (about 107 of
  170 commits, first one 2026-08-10); release notes from 1.0.13 to 2.5.29. DORA baseline
  (Apr 7 to Aug 5): 1.75 deploys a week, median lead time 5.9 days, change failure rate 3.3%. The
  migration's preview runs the same code as the real run with writes off unless `--apply`; it emits no
  events on purpose so the backfill cannot flood HubSpot, and a test enforces that; rollback
  hard-deletes because a soft delete would duplicate on the next run. The site also states 371 PRs in
  five months, median 137 lines, 94% merge rate.
- Cover: `public/images/projects/recs-questionnaire.png`.
- Avoid: the name of the migration pilot's advisor firm.

### 2. Make Core

- Slug and final title: builder's call (e.g. `make-core`).
- Angle: the engine Carlos conceived and built to replace Make, Zapier and HubSpot workflows, and the
  first screen the team opens when something breaks. Includes the lifecycle event system underneath
  it: "emit is required, not optional", a rule born from an event that was dead its whole life
  (`document.deliverable_uploaded`), and every event forced to have a workflow-trigger catalog entry by
  the compiler (`UncataloguedEvent`). These rules were Carlos's idea; Alexandre committed them in
  `108426f85` (2026-08-17). Carlos created `WORKFLOW_TRIGGER_CATALOG` with Make Core (`df0f03841`,
  2026-06-22).
- Sources: `specs/dev-1691-make-core-workflows/` (spec, plan, research, design-notes, data-model);
  `packages/api/src/functions/workflows/` (`graphs/`, `modules/`);
  `packages/web/src/app/(dashboard)/admin/workflows/`; `packages/api/src/events/CLAUDE.md`;
  `specs/dev-1656-recs-core-hubspot/`.
- Cover: `public/images/projects/recs-workflows.png`.

### 3. Self-checkout for a service sold on the phone

- Slug and final title: builder's call.
- Angle: cost segregation is a high-ticket service usually bought on a call with a salesperson. The
  company already sold it through self-checkout in the Bubble app (not Carlos's decision). Carlos built
  the self-checkout in the new app (spec 2026-04-30, commits 2026-05-04 to 05-13, PR #83, reverted
  05-14 and re-applied 05-20) on top of Alexandre's Stripe payments layer, then hardened every way the
  flow could take someone's money and give nothing back (see the ACH commit-release design and the
  fixes around 2026-09-01 to 09-04). **Result:** he ran the embedded checkout experiment (DEV-3520,
  conversion event captured server-side from the Stripe webhook, analytics URLs scrubbed of IDs and
  personal data); it ended on 2026-11-10 with the embedded arm winning (DEV-3748, `4653cf0c6`), and
  every client now pays at `/pay`. Say it won; give no conversion numbers.
- Do not use the "four days" figure from older site copy: there is no source and Carlos does not
  recall it.
- Sources: `specs/client-buy-flow-mvp/`, `docs/client-buy-flow-mvp/user-stories.md`,
  `docs/superpowers/specs/2026-05-12-checkout-otp-signin-design.md`,
  `docs/superpowers/specs/2026-09-03-ach-commit-release-design.md`,
  `packages/web/src/components/checkout/`, `packages/web/src/lib/payments/`,
  `packages/api/src/functions/payments/`, `TECH_STACK.md` (analytics relay, around line 660),
  `.claude/rules/experiments.md`, commits under DEV-3520.
- Cover: `public/images/projects/recs-estimate.png` (the estimate a client reads before buying, with no
  salesperson on the call).
- Avoid: conversion numbers, prices and pricing rules.

## Workflow for future posts

Pick the topic by hiring signal → confirm it is launched and that the work is Carlos's → mine
recs-core, specs and Linear → draft the `.mdx` → produce visuals (order above) → Carlos reviews on
localhost → merge publishes.

Next in line after launch: Ask the study (inspection recordings and study chat), then the MCP app
once launched. Candidate list from the 2026-11-16 survey: multi-firm workspaces, partner
commissions and the advisor portal, the platform health page, study share links, DORA and changelog,
API keys and mailer QR links, the advisor library.

## Left to the builder

- Exact `metadata` field names and types, and how the post list is enumerated.
- Slugs and final titles for posts 2 and 3; the body copy of all three (within the rules above).
- Reading-time formula.
- Whether any launch post gets a built component.
- Visual tuning of both pages, done on localhost with Carlos.
