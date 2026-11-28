export interface ProjectItem {
  gateNumber: string;
  shortTitle: string;
  gate: string;
  title: string;
  desc: string;
  tags: string[];
  url: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface SocialLink {
  label: string;
  href: string;
  primary?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    gateNumber: "I",
    shortTitle: "Aqueduct",
    gate: "Gate I · 2025",
    title: "Aqueduct — Distributed Telemetry Engine",
    desc: "A high-throughput event ingestion and stream-routing platform built to carry millions of real-time metrics across edge regions with zero packet loss.",
    tags: ["Rust", "TypeScript", "ClickHouse", "WebSockets"],
    url: "#projects",
  },
  {
    gateNumber: "II",
    shortTitle: "Forum OS",
    gate: "Gate II · 2024",
    title: "Forum OS — Collaborative Design Canvas",
    desc: "Multiplayer browser workspace with CRDT state synchronization, crisp vector rendering, and sub-frame keyboard navigation.",
    tags: ["TypeScript", "React", "Canvas 2D", "Yjs"],
    url: "#projects",
  },
  {
    gateNumber: "III",
    shortTitle: "Via Appia",
    gate: "Gate III · 2023",
    title: "Via Appia — Developer Route Profiler",
    desc: "Zero-config edge latency tracer and bundle waterfall analyzer that maps every request hop from origin to browser.",
    tags: ["Go", "Next.js", "SQLite", "Tailwind CSS"],
    url: "#projects",
  },
  {
    gateNumber: "IV",
    shortTitle: "Pantheon",
    gate: "Gate IV · 2022",
    title: "Pantheon — Multi-Brand Token Compiler",
    desc: "Automated design token pipeline translating YAML specifications into accessible CSS variables, Tailwind themes, and Figma kits.",
    tags: ["Node.js", "Style Dictionary", "YAML", "WCAG AA"],
    url: "#projects",
  },
  {
    gateNumber: "V",
    shortTitle: "Circus",
    gate: "Gate V · 2021",
    title: "Circus — Live Auction & Bidding Engine",
    desc: "Fault-tolerant real-time bidding rooms supporting thousands of concurrent participants with optimistic UI reconciliation.",
    tags: ["Elixir", "Phoenix", "PostgreSQL", "Redis"],
    url: "#projects",
  },
  {
    gateNumber: "VI",
    shortTitle: "Tabularium",
    gate: "Gate VI · 2020",
    title: "Tabularium — Archival Document Search",
    desc: "Full-text semantic archive and OCR indexing tool built for historians and municipal records collections.",
    tags: ["Python", "FastAPI", "Meilisearch", "React"],
    url: "#projects",
  },
];

export const HYPOGEUM_SECRET: Omit<ProjectItem, "gateNumber" | "shortTitle"> = {
  gate: "Gate VII · Hypogeum (Secret)",
  title: "The Subterranean Workshop",
  desc: "Hidden beneath the sand of the arena: custom chiseled CSS animations, SVG masonry, and modular Next.js craftsmanship.",
  tags: ["Secret", "Easter Egg", "SVG Craft", "Next.js"],
  url: "#projects",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2023 — Present",
    role: "Senior Software Engineer",
    company: "Vespera Systems",
    summary:
      "Leading frontend architecture and real-time collaborative canvas tooling for distributed engineering teams.",
  },
  {
    period: "2021 — 2023",
    role: "Full-Stack Web Developer",
    company: "Aurelia Cloud",
    summary:
      "Built customer-facing observability dashboards, GraphQL APIs, and design system primitives in TypeScript.",
  },
  {
    period: "2019 — 2021",
    role: "Frontend Engineer",
    company: "Meridian Studio",
    summary:
      "Crafted responsive editorial web applications and interactive data visualizations for cultural institutions.",
  },
  {
    period: "2017 — 2019",
    role: "Junior Developer",
    company: "Civic Digital",
    summary:
      "Developed accessible public-sector web portals and automated end-to-end testing pipelines.",
  },
];

export const LATIN_MOTTOES =
  "Veni, vidi, vici \u00A0♦\u00A0 Carpe diem \u00A0♦\u00A0 Fortes fortuna adiuvat \u00A0♦\u00A0 Ad astra per aspera \u00A0♦\u00A0";

export const LATIN_TRANSLATIONS = [
  "Veni, vidi, vici → I came, I coded, I shipped",
  "Carpe diem → Ship before Friday",
  "Fortes fortuna adiuvat → Fortune favors clean commits",
  "Ad astra per aspera → To production through the bugs",
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Email", href: "mailto:ivan@hashmi.dev", primary: true },
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X / Twitter", href: "https://x.com" },
];
