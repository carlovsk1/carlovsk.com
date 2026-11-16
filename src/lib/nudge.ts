export const EMAIL = "carlovsk.edits@gmail.com";

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/carlovsk1" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/carlovsk" },
];

export const NAV = [
  { href: "/", label: "Home", icon: "home" as const },
  { href: "/about", label: "About", icon: "about" as const },
  { href: "/blog", label: "Blog", icon: "journal" as const },
];

export const PROJECTS = [
  {
    date: "Since 2026",
    title: "R.E. Cost Seg",
    blurb: "Cost segregation is bought on a call with a salesperson. I shipped self-checkout for it anyway.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    image: "/images/projects/recs-workflows.png",
    alt: "Make Core workflow health surface, showing run volume, failure rate, p95 duration and per-workflow activity sparklines",
    color: "#36C5F0",
    ink: "#111212",
  },
  {
    date: "2025",
    title: "arOS",
    blurb: "A multi-agent marketing OS that reached 30,000 users. I built the agent core every other feature leans on.",
    tags: ["Bubble", "Supabase", "n8n"],
    image: "/images/projects/aros.webp",
    alt: "The arOS agent builder open on a laptop",
    color: "#111212",
    ink: "#FFFFFF",
  },
  {
    date: "2025",
    title: "Hello Maia",
    blurb: "Teams with no engineers describe an assistant, upload what it should know, and launch it the same day.",
    tags: ["Bubble", "Supabase", "n8n"],
    image: "/images/projects/hello-maia.webp",
    alt: "The Hello Maia welcome screen open on a laptop",
    color: "#ECB22E",
    ink: "#111212",
  },
  {
    date: "2024",
    title: "FixaAí",
    blurb: "Founded it. Flashcards written in the shape of the questions the Brazilian vestibular actually asks.",
    tags: ["Bubble", "OpenAI", "Founder"],
    image: "/images/projects/fixaai.png",
    alt: "The FixaAí deck screen open on a laptop",
    color: "#E01E5A",
    ink: "#FFFFFF",
  },
];

/* What the pitch line cycles through: "I build ___ and ship it end to end." */
export const BUILDS = [
  "a cost seg SaaS",
  "a marketing OS for 30k users",
  "an AI assistant builder",
  "my own flashcard startup",
];

/* Planned posts. The cards stay unlinked until /blog/[slug] exists. */
export const POSTS = [
  {
    slug: "rebuilding-a-bubble-saas-in-nextjs",
    title: "Rebuilding a Bubble SaaS in Next.js",
    blurb: "What survives a rewrite, when the product already has customers depending on the old one.",
    date: "Coming soon",
    image: "/images/projects/recs-estimate.png",
    alt: "Client estimate screen showing projected tax savings and a depreciation comparison table",
    icon: "/nudge/icon-flower-green.png",
    tint: "#D9F2E4",
  },
  {
    slug: "the-agent-core-behind-aros",
    title: "The Agent Core Behind arOS",
    blurb: "The layer 30,000 users never see, and every other feature in the product leans on.",
    date: "Coming soon",
    image: "/images/projects/aros.webp",
    alt: "The arOS agent builder open on a laptop",
    icon: "/nudge/icon-clover-yellow.png",
    tint: "#FBEBC6",
  },
  {
    slug: "zero-to-a-thousand-students",
    title: "Zero to a Thousand Students",
    blurb: "Founding a flashcard product, and finding the first thousand people willing to study with it.",
    date: "Coming soon",
    image: "/images/projects/fixaai.png",
    alt: "The FixaAí deck screen open on a laptop",
    icon: "/nudge/icon-hourglass-pink.png",
    tint: "#FBD3E2",
  },
];

export const SKILLS = [
  { label: "Product Engineering", color: "#ECB22E", icon: "/nudge/icon-diamonds.png" },
  { label: "No-code Builds", color: "#2EB67D", icon: "/nudge/icon-flower-pink.svg" },
  { label: "Next.js & TypeScript", color: "#E01E5A", icon: "/nudge/icon-target.png" },
  { label: "AI Automations", color: "#36C5F0", icon: "/nudge/icon-diamonds.png" },
];

export const PRINCIPLES = [
  {
    title: "The tool follows the problem",
    body: "I pick code or no-code by what the problem needs, not by what I am used to. Bubble and Supabase when a SaaS has to exist in weeks, Next.js and TypeScript when the problem demands code. Seven years in, I have shipped enough of both to know which one the week in front of me is asking for.",
    color: "#D9F2E4",
    note: "no tool loyalty.",
  },
  {
    title: "Live beats perfect",
    body: "Two of my years went into Bubble on purpose, because an idea live in days beats a perfect one in months. Real users find the flaw your plan never mentions. I would rather ship the smaller thing and let it tell me what to build next.",
    color: "#F6E3AF",
    note: "ship, then learn.",
  },
  {
    title: "Small enough to review",
    body: "371 pull requests merged in five months, median 137 lines, at a 94% merge rate. That is not a speed record, it is the size that lets a teammate actually read the change before it goes out. AI writes plenty of it. A human still decides it should exist.",
    color: "#9BE0BC",
    note: "no heroic diffs.",
  },
  {
    title: "Give the ladder back",
    body: "Writing a Bubble plugin used to mean hours of trial and error, so I built the thing that generates and ships them and gave it to the people I came from. Same with the design skills, the timer, and this site. Tools outlive posts.",
    color: "#F9C9DA",
    note: "open by default.",
  },
];

export const TIMELINE = [
  {
    company: "R.E. Cost Seg",
    initials: "RE",
    logoColor: "#36C5F0",
    period: "Feb 2026 - Current",
    body: "I engineer a cost segregation SaaS for real estate investors in Next.js, React, TypeScript and Supabase, rebuilt from the Bubble app it used to be. The piece I care most about is Make Core, the internal engine that replaced Make, Zapier and HubSpot, and the first screen my team opens when something breaks.",
  },
  {
    company: "arOS",
    initials: "aO",
    logoColor: "#ECB22E",
    period: "2025 - 2026",
    body: "Built the multi-agent core of a marketing OS that reached 30,000 users, orchestrating AI workflows across Bubble, Supabase and n8n. Agents plan, write and publish campaigns, and partners run the whole product white labeled on their own domains.",
  },
  {
    company: "Hamurabi Apps",
    initials: "HA",
    logoColor: "#2EB67D",
    period: "2023 - 2025",
    body: "Client work, end to end: Bubble front ends backed by Supabase, Stripe and Pix payments, and n8n automations holding the seams together. Hello Maia, Fynance, Eu Na Europa and Mult Resorts all came out of that stretch.",
  },
  {
    company: "FixaAí",
    initials: "FA",
    logoColor: "#E01E5A",
    period: "2023 - 2025",
    body: "Founded an AI flashcard product for students studying for the Brazilian vestibular and took it from zero to a thousand people studying with it. Notes go in, a deck comes out, and a spaced repetition engine decides what you see next.",
  },
];
