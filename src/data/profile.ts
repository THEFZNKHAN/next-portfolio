// Every word on the site lives here. Edit this file to change content;
// the components only lay it out.

export const site = {
  url: "https://thefznkhan.vercel.app",
  title: "Faizan Khan",
  // Keep under ~160 characters so search results show it whole.
  description:
    "Faizan Khan is a full stack engineer and pod lead at WhatBytes, based in New Delhi. He builds AI, fintech, IoT and SaaS products with Django and Next.js.",
  // Bump when the content changes; feeds the sitemap and structured data.
  updated: "2026-12-25",
  twitter: "@THEFZNKHAN",
  keywords: [
    "Faizan Khan",
    "thefznkhan",
    "Full Stack Engineer",
    "Full Stack Developer",
    "Software Engineer New Delhi",
    "Full Stack Developer India",
    "Md Faizan Khan",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Django Developer",
    "Pod Lead",
    "WhatBytes",
    "Portfolio",
  ],
};

export const person = {
  name: "Faizan Khan",
  fullName: "Md Faizan Khan",
  handle: "THEFZNKHAN",
  role: "Full Stack Engineer",
  headline: "Software Engineer & Pod Lead at WhatBytes",
  location: "New Delhi, India",
  pitch:
    "I build and scale AI, fintech, IoT and SaaS products, and lead teams hands-on across backend, frontend and cloud",
  // Set to a real address to show the Email buttons. Empty hides them.
  email: "fkhan20040@gmail.com",
  // Public resume has no phone number. The phone version stays in doc/.
  resume: "/resume.pdf" as string | null,
  // `primary` links also show in the hero; all links show in Contact and the footer.
  links: [
    { label: "GitHub", href: "https://github.com/thefznkhan", primary: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thefznkhan/", primary: true },
    { label: "LeetCode", href: "https://leetcode.com/u/thefznkhan/", primary: true },
    { label: "X", href: "https://x.com/THEFZNKHAN" },
    { label: "Discord", href: "https://discord.com/users/1156287168986218666" },
  ],
};

export const stats = [
  { value: "14+", label: "Projects shipped" },
  { value: "800+", label: "LeetCode problems" },
  { value: "9.17", label: "CGPA" },
];

export type Role = { title: string; period: string; points: string[] };
export type Job = { company: string; location?: string; span: string; note?: string; roles: Role[] };

export const experience: Job[] = [
  {
    company: "WhatBytes",
    location: "Bengaluru (remote)",
    span: "Sep 2025 — Present",
    roles: [
      {
        title: "Software Engineer & Pod Lead",
        period: "Sep 2026 — Present",
        points: [
          "Lead engineering on 5–6 products at once, owning code review and releases while building in Django and Next.js",
          "Eliminated about 509,000 redundant PostgreSQL writes an hour and fixed a 2-minute production query with a partial index",
          "Cut third-party API usage by an estimated 83%, from 520,000 to 88,000 credits a month, with staggered polling and rate limits",
          "Built the full Next.js and TypeScript frontend of an AI video transcription platform and its CI/CD pipeline to AWS",
          "Implemented stablecoin payments, stuck-purchase recovery and race-condition fixes on blockchain investment platforms",
        ],
      },
      {
        title: "Pod Lead & Full Stack Developer Intern",
        period: "Feb 2026 — Aug 2026",
        points: [
          "Re-architected a failing solar IoT platform into separate API and Celery worker servers connected through SQS, raising capacity from under 100 to 1,000+ users",
          "Integrated solar inverter APIs, OAuth and Zoho CRM into a Django backend serving a mobile app and a Next.js dashboard",
          "Led the build of a voice AI assistant for field technicians with Vertex AI, RAG and Django on GCP Cloud Run",
          "Built the Django REST foundation of a construction management platform, with JWT and OTP login, role-based access, tests and automated deployment",
          "Created a Scrapy and Playwright data pipeline for government policy documents that now covers 67 sources",
        ],
      },
      {
        title: "Full Stack Developer Intern",
        period: "Sep 2025 — Feb 2026",
        points: [
          "Developed the Laravel backend of a multi-tenant AI recruiting platform, with role-based workspaces, Stripe payments and Calendly scheduling",
          "Integrated ElevenLabs avatar interviews and OpenAI candidate evaluation, then became the project’s technical lead",
          "Cut email-processing latency by 80% with asynchronous Celery and Redis workers",
          "Built Django REST APIs, LLM prompts and Stripe payments for an AI health-monitoring product",
        ],
      },
    ],
  },
  {
    company: "Educase India",
    location: "Hyderabad (remote)",
    span: "Aug 2025 — Jan 2026",
    roles: [
      {
        title: "Node.js Intern",
        period: "Aug 2025 — Jan 2026",
        points: [
          "Migrated school ERP modules from PHP to Node.js and Express REST APIs, verifying parity and building missing endpoints",
          "Optimized MySQL queries and added input validation to each migrated endpoint",
        ],
      },
    ],
  },
  {
    company: "Jayadhi Limited",
    location: "Lancaster, UK (remote)",
    span: "Jun 2025 — Jul 2025",
    roles: [
      {
        title: "Full Stack Web Developer Intern",
        period: "Jun 2025 — Jul 2025",
        points: [
          "Led a 6-person intern team that built a MERN learning platform with real-time Q&A, quizzes and AI document summaries",
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  badge?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "ACPP — Adaptive Coding Practice Platform",
    summary:
      "Built a platform that gives each student a seeded, reproducible variant of every problem, runs Python, JavaScript, Java and C++ in a Docker sandbox, and grades submissions through a Redis queue",
    stack: ["Next.js", "PostgreSQL", "Docker", "Redis"],
    badge: "Accepted paper",
    links: [],
  },
  {
    name: "Next Docs",
    summary:
      "Real-time collaborative document editor with live cursors, comments, sharing roles and Clerk authentication",
    stack: ["Next.js", "Liveblocks", "Clerk", "TypeScript"],
    links: [
      { label: "Live", href: "https://next-docs-beta.vercel.app" },
      { label: "Source", href: "https://github.com/thefznkhan/next-docs" },
    ],
  },
  {
    name: "Kept",
    summary:
      "Browser extension to save films, series, anime and books in one click, with details filled in automatically, ratings, progress and release reminders",
    stack: ["TypeScript", "Manifest V3", "TMDB", "Trakt"],
    links: [
      { label: "Demo", href: "https://youtu.be/uPh37mFAd7E" },
      { label: "Source", href: "https://github.com/thefznkhan/Kept" },
    ],
  },
  {
    name: "Price Tracker",
    summary:
      "Scrapes Amazon product pages on a schedule, keeps price history, and emails an alert the moment a price drops",
    stack: ["Next.js", "Cheerio", "MongoDB", "Nodemailer"],
    links: [
      { label: "Live", href: "https://v-price-tracker.vercel.app" },
      { label: "Source", href: "https://github.com/thefznkhan/price-tracker" },
    ],
  },
  {
    name: "Balanced Tree Visualizer",
    summary:
      "Interactive AVL and red-black trees that animate every insertion, rotation and traversal step by step",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    links: [
      { label: "Live", href: "https://balanced-tree-visualizer.vercel.app" },
      { label: "Source", href: "https://github.com/thefznkhan/balanced-tree-visualizer" },
    ],
  },
  {
    name: "The Celestial Observer",
    summary:
      "Prayer times, Hijri date, Qibla and a Sehri and Iftar countdown from the AlAdhan API, with city or coordinate lookup",
    stack: ["Next.js", "TypeScript"],
    links: [
      { label: "Live", href: "https://thecelestialobserver.vercel.app" },
      { label: "Source", href: "https://github.com/thefznkhan/thecelestialobserver" },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "PHP", "Java"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Django", "Django REST Framework", "Node.js", "Express", "Laravel", "Celery"] },
  { group: "Data", items: ["PostgreSQL", "Redis", "MySQL", "MongoDB", "Prisma"] },
  { group: "Cloud & DevOps", items: ["AWS", "GCP", "DigitalOcean", "Docker", "GitHub Actions", "Nginx", "Linux"] },
  { group: "AI & Integrations", items: ["OpenAI", "Vertex AI", "RAG", "ElevenLabs", "Stripe", "Zoho CRM"] },
];

// Newest first; "Ongoing" sits with the current year. `certification` marks
// credentials (shown with their issuer, and typed as credentials in the JSON-LD).
export const achievements: { title: string; detail: string; year: string; certification?: boolean }[] = [
  {
    title: "Research paper accepted",
    detail: "Deterministic Problem Variant Generation for Adaptive Coding Practice Platforms, ICIDS 2026",
    year: "2026",
  },
  {
    title: "National topper, NPTEL",
    detail: "Top 1% in Compiler Design (2025) and Software Engineering (2024)",
    year: "2024–25",
  },
  { title: "800+ problems on LeetCode", detail: "Data structures and algorithms practice", year: "Ongoing" },
  { title: "AWS Cloud Technical Essentials", detail: "Certification by Amazon Web Services", year: "2024", certification: true },
  { title: "Oracle Certified Foundations Associate, SQL", detail: "Certification by Oracle", year: "2024", certification: true },
  {
    title: "HackSquad 2023 — Top 20 of 2,100+",
    detail: "Also a Hacktoberfest Level 4 contributor the same year",
    year: "2023",
  },
];

export const education = {
  school: "Galgotias University",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2022 — 2026",
  note: "CGPA 9.17",
};
