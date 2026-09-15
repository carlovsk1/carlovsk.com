export const NAV = [
  { href: "/", label: "Home", icon: "home" as const },
  { href: "/about", label: "About", icon: "about" as const },
  { href: "/case-study", label: "Case study", icon: "case" as const },
  { href: "/services", label: "Services", icon: "services" as const },
  { href: "/blog", label: "Journal", icon: "journal" as const },
  { href: "/play-ground", label: "Playground", icon: "play" as const },
];

export const PROJECTS = [
  {
    date: "Mar 19, 2026",
    title: "Meridian Health",
    blurb: "When therapists spend less time clicking, they have more time for patients.",
    tags: ["Healthcare", "Workflow Design"],
    image: "/nudge/project-meridian.jpg",
    alt: "A group of people resting on a running track",
    color: "#36C5F0",
    ink: "#111212",
  },
  {
    date: "Mar 2, 2026",
    title: "StyleBook",
    blurb: "From 'I hate this system' to 'Can we show other salons?'",
    tags: ["SaaS", "Transformation"],
    image: "/nudge/project-stylebook.jpg",
    alt: "A man thinking about things",
    color: "#111212",
    ink: "#FFFFFF",
  },
  {
    date: "Jan 2, 2025",
    title: "Homestead",
    blurb: "Helping first-time homebuyers actually understand what they're looking at.",
    tags: ["Proptech", "0 -> 1"],
    image: "/nudge/project-homestead.jpg",
    alt: "Two dogs in front of a house",
    color: "#ECB22E",
    ink: "#111212",
  },
  {
    date: "Mar 19, 2026",
    title: "North Light",
    blurb: "Getting seven stakeholders to agree on what they're actually building.",
    tags: ["Strategy", "Enterprise"],
    image: "/nudge/project-northlight.jpg",
    alt: "A man walking in the desert",
    color: "#E01E5A",
    ink: "#FFFFFF",
  },
];

export const POSTS = [
  {
    slug: "ideas-need-silence",
    title: "Ideas Need Silence",
    date: "Jan 14, 2026",
    image: "/nudge/post-ideas-need-silence.jpg",
    alt: "A quiet workspace in soft light",
    icon: "/nudge/icon-flower-green.png",
    tint: "#D9F2E4",
  },
  {
    slug: "geometry-builds-trust",
    title: "Geometry Builds Trust",
    date: "Mar 9, 2026",
    image: "/nudge/post-geometry-builds-trust.jpg",
    alt: "Modern architecture with a geometric structure",
    icon: "/nudge/icon-clover-yellow.png",
    tint: "#FBEBC6",
  },
  {
    slug: "everyday-beauty",
    title: "Everyday Beauty",
    date: "Apr 22, 2026",
    image: "/nudge/post-everyday-beauty.jpg",
    alt: "A white desk lamp in a minimal space",
    icon: "/nudge/icon-clover-yellow.png",
    tint: "#FBEBC6",
  },
  {
    slug: "the-power-of-focus",
    title: "The Power of Focus",
    date: "Jun 5, 2026",
    image: "/nudge/post-the-power-of-focus.jpg",
    alt: "A woman working in a minimal room",
    icon: "/nudge/icon-hourglass-pink.png",
    tint: "#FBD3E2",
  },
  {
    slug: "a-greener-workspace",
    title: "A Greener Workspace",
    date: "Aug 17, 2026",
    image: "/nudge/post-a-greener-workspace.jpg",
    alt: "A workspace full of plants",
    icon: "/nudge/icon-hourglass-pink.png",
    tint: "#FBD3E2",
  },
  {
    slug: "the-creative-desk",
    title: "The Creative Desk",
    date: "Sep 2, 2026",
    image: "/nudge/post-the-creative-desk.jpg",
    alt: "A desk with a computer and plenty of artwork",
    icon: "/nudge/icon-flower-green.png",
    tint: "#D9F2E4",
  },
  {
    slug: "materials-and-memory",
    title: "Materials and Memory",
    date: "Jul 28, 2026",
    image: "/nudge/post-materials-and-memory.jpg",
    alt: "A modern architectural space with wooden details",
    icon: "/nudge/icon-clover-yellow.png",
    tint: "#FBEBC6",
  },
  {
    slug: "beyond-the-screen",
    title: "Beyond the Screen",
    date: "May 19, 2026",
    image: "/nudge/post-beyond-the-screen.jpg",
    alt: "A computer on a creative desk",
    icon: "/nudge/icon-clover-yellow.png",
    tint: "#FBEBC6",
  },
];

export const SKILLS = [
  { label: "Interaction Design", color: "#ECB22E", icon: "/nudge/icon-diamonds.png", iconBg: "#ECB22E" },
  { label: "Prototyping", color: "#2EB67D", icon: "/nudge/icon-flower-pink.svg", iconBg: "#2EB67D" },
  { label: "User Research", color: "#E01E5A", icon: "/nudge/icon-target.png", iconBg: "#E01E5A" },
  { label: "Motion Design", color: "#36C5F0", icon: "/nudge/icon-diamonds.png", iconBg: "#36C5F0" },
];

export const PRINCIPLES = [
  {
    title: "Starting with why, not what",
    body: "Before jumping into wireframes, I want to understand what problem we're actually solving. Sometimes the thing people ask for isn't the thing they need. My favorite projects start with good questions and end with solutions that feel obvious in hindsight.",
    color: "#D9F2E4",
    note: "think first, draw later.",
  },
  {
    title: "Designing for real constraints",
    body: "Perfect conditions don't exist. Budgets are tight, timelines are aggressive, legacy systems are messy, and sometimes you just can't talk to users directly. I'm comfortable making smart decisions with imperfect information and finding creative solutions within real limitations.",
    color: "#F6E3AF",
    note: "no perfect world here!",
  },
  {
    title: "Collaboration over hero design",
    body: "The best work happens when designers, engineers, and product folks are actually talking to each other, not throwing things over the wall. I genuinely enjoy the back-and-forth of figuring out what's possible, what's practical, and what's going to create the most value.",
    color: "#9BE0BC",
    note: "we, not me.",
  },
  {
    title: "Making the invisible visible",
    body: "Some of the most impactful design work isn't flashy. It's the progress indicator that keeps people oriented, the auto-save that prevents panic, the validation message that actually helps instead of just saying 'error.' These details build trust.",
    color: "#F9C9DA",
    note: "details build trust.",
  },
];

export const TIMELINE = [
  {
    company: "Meridian Health",
    logo: "/nudge/logo-meridian.svg",
    period: "Sep 2025 - Current",
    body: "Designing across scheduling, case management, treatment planning, and clinical documentation for mental health practices. The challenge is balancing what clinicians need with what administrators need, often very different things, while keeping everything HIPAA-compliant and actually usable.",
  },
  {
    company: "StyleBook",
    logo: "/nudge/logo-stylebook.svg",
    period: "Mar 2024 - Aug 2025",
    body: "Redesigned everything from appointment booking to inventory management for a salon management platform. Worked directly with salon owners and stylists to understand their workflows, then rebuilt features to match how they actually work instead of how we thought they worked.",
  },
  {
    company: "Northlight Consulting",
    logo: "/nudge/logo-northlight.svg",
    period: "Feb 2024 - Dec 2024",
    body: "Led UX strategy and discovery for enterprise clients. Facilitated workshops with stakeholders who had very different ideas about what they were building, then helped everyone land on the same page. Also mentored junior designers, which taught me how to articulate my process instead of just doing it.",
  },
  {
    company: "Homestead",
    logo: "/nudge/logo-homestead.svg",
    period: "Jan 2022 - Dec 2023",
    body: "Joined when the product was technically functional but deeply confusing. Talked to users who were struggling, mapped out where the interface was failing them, and redesigned the core experience to actually make sense. Also helped establish initial brand direction.",
  },
];
