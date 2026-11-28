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
  location?: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  primary?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    gateNumber: "I",
    shortTitle: "Yappi",
    gate: "Gate I · AI & Full-Stack",
    title: "Yappi — Multilingual AI Language Learning Platform",
    desc: "Architected a multilingual AI tutor (Spanish, French, Italian) using React, Vite, and the Google Gemini API with 21+ roleplay personas, real-time grammar feedback, and spaced-repetition flashcards. Backed by a Vercel serverless proxy with multi-model rate-limit failover, Supabase PostgreSQL with RLS, Gemini Neural TTS (PCM-to-WAV), and Web Speech API voice practice.",
    tags: ["React", "Vite", "Gemini API", "Supabase", "Vercel", "Web Speech API"],
    url: "http://yappi-tau.vercel.app/",
  },
  {
    gateNumber: "II",
    shortTitle: "Bright Land",
    gate: "Gate II · Live Portal",
    title: "Bright Land — Premium Full-Stack Real Estate Portal",
    desc: "Engineered a dynamic variation engine managing multi-tier pricing structures and complex media sub-galleries with sub-100ms UI render times. Implemented optimized backend query pipelines using Mongoose regex, reducing search latency by 40% for case-insensitive operations.",
    tags: ["Next.js", "React", "Tailwind CSS", "MongoDB", "Mongoose", "Vercel"],
    url: "https://bright-land.vercel.app/",
  },
  {
    gateNumber: "III",
    shortTitle: "RFID System",
    gate: "Gate III · Embedded IoT",
    title: "RFID-Based Attendance System",
    desc: "Developed bare-metal C++ firmware for ESP8266 with an MFRC522 SPI driver for sub-1-second RFID scanning cycles, complete with GPIO pin mapping, power management, and asynchronous HTTP/API retry logic. Integrated with a Node.js + MongoDB backend and web-based administrative attendance dashboard.",
    tags: ["ESP8266", "MFRC522", "C/C++", "SPI", "Node.js", "MongoDB"],
    url: "https://github.com/ivanhashmi/RFID_sensor_frontend",
  },
  {
    gateNumber: "IV",
    shortTitle: "Metatron",
    gate: "Gate IV · macOS Desktop AI",
    title: "Metatron — macOS Meeting & Coding Assistant Overlay",
    desc: "A minimal, frameless always-on-top macOS overlay built with Electron, Deepgram (nova-3), Gemini, and Groq. Features dual-stream live audio transcription (microphone & system audio via AudioWorklet), multi-provider LLM switching with vision guards, and global keyboard shortcuts.",
    tags: ["Electron", "JavaScript", "Deepgram", "Gemini", "Groq", "macOS"],
    url: "https://github.com/ivanhashmi/Metatron",
  },
];

export const HYPOGEUM_SECRET: Omit<ProjectItem, "gateNumber" | "shortTitle"> = {
  gate: "Gate V · Hypogeum (Secret)",
  title: "The Subterranean Workshop",
  desc: "Hidden beneath the sand of the arena: custom chiseled CSS animations, SVG masonry, and modular Next.js craftsmanship.",
  tags: ["Secret", "Easter Egg", "SVG Craft", "Next.js"],
  url: "#projects",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "June 2026 — August 2026",
    role: "Software Development Intern",
    company: "Kaksha Live",
    location: "New Delhi, India",
    summary:
      "Collaborated with senior engineers in an agile environment to design, develop, and deploy scalable software features, APIs, and bug fixes across the application lifecycle, while reviewing repository documentation and code structure for ongoing updates.",
  },
  {
    period: "2023 — May 2027 (Ongoing)",
    role: "B.Tech in Electrical Engineering",
    company: "Jamia Millia Islamia",
    location: "New Delhi, India",
    summary:
      "Pursuing Electrical Engineering while building full-stack AI web applications, REST APIs, and bare-metal C/C++ embedded IoT systems.",
  },
  {
    period: "May 2022",
    role: "Senior Secondary School Certificate (89.6%)",
    company: "Delhi Public School, Bokaro Steel City",
    summary:
      "Completed Senior Secondary education with a strong foundation in mathematics, physics, and computer fundamentals.",
  },
  {
    period: "2020",
    role: "Secondary School Certificate (95%)",
    company: "Delhi Public School, Bokaro Steel City",
    summary: "Completed Secondary School education with 95% aggregate.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Web & AI",
    items: [
      "React",
      "Next.js",
      "Vite",
      "Node.js",
      "MongoDB",
      "Supabase (PostgreSQL)",
      "Tailwind CSS",
      "Google Gemini API",
      "REST APIs",
    ],
  },
  {
    category: "Embedded Systems",
    items: [
      "C/C++",
      "Microcontroller Programming",
      "Peripheral Integration",
      "Driver Development",
    ],
  },
  {
    category: "Hardware & Integration",
    items: [
      "GPIO Programming",
      "SPI Communication",
      "Circuit Design",
      "Component Datasheets",
      "Power Regulation",
    ],
  },
  {
    category: "Tools & Practices",
    items: ["Git / Version Control", "MATLAB", "Debugging", "Hardware Schematics"],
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
  { label: "Email", href: "mailto:hashmiivan@gmail.com", primary: true },
  { label: "GitHub", href: "https://github.com/ivanhashmi" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ivan-hashmi-81ab792b6",
  },
  { label: "+91 9113377155", href: "tel:+919113377155" },
];
