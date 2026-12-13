// Every word on the site lives here. Edit this file to change content;
// the components only lay it out.

export const site = {
  url: "https://thefznkhan.vercel.app",
  title: "Faizan Khan",
  // Keep under ~160 characters so search results show it whole.
  description:
    "Faizan Khan is a full stack engineer and pod lead at WhatBytes, building with Next.js, React, Node.js, Django and the cloud. See his projects and experience.",
  // Bump when the content changes; feeds the sitemap and structured data.
  updated: "2026-12-13",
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
    "I build production systems end to end: Django and Node.js backends, Next.js frontends, cloud deployments, and AI features that hold up with real users",
  // Set to a real address to show the Email buttons. Empty hides them.
  email: "fkhan20040@gmail.com",
  // Put the PDF at public/resume.pdf, then set this to "/resume.pdf". Null hides the buttons.
  resume: null as string | null,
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
          "Built an AI technician guide on Google Vertex AI with retrieval-augmented generation",
        ],
      },
      {
        title: "Pod Lead & Full Stack Developer Intern",
        period: "Feb 2026 — Aug 2026",
        points: [
          "Set up CI/CD pipelines across AWS, GCP and DigitalOcean",
          "Built a real-time sync pipeline that kept 300+ live users in step with zero data loss",
        ],
      },
      {
        title: "Full Stack Developer Intern",
        period: "Sep 2025 — Feb 2026",
        points: [
          "Built an RBAC-secured Django platform",
          "Aggregated data from 20+ government portals into one system",
        ],
      },
    ],
  },
  {
    company: "Educase India",
    location: "Bengaluru (remote)",
    span: "Aug 2025 — Jan 2026",
    roles: [
      {
        title: "Node.js Intern",
        period: "Aug 2025 — Jan 2026",
        points: ["Built REST APIs with Node.js and Express, and made MySQL queries faster"],
      },
    ],
  },
  {
    company: "Jayadhi Limited",
    location: "Bengaluru (remote)",
    span: "Jun 2025 — Jul 2025",
    roles: [
      {
        title: "Full Stack Web Developer Intern",
        period: "Jun 2025 — Jul 2025",
        points: ["Shipped features with React and Node.js"],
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
      "Generates a unique, reproducible variant of each problem for every student, runs code sandboxed in Docker behind a Redis queue, and returns verdicts instantly",
    stack: ["Next.js", "PostgreSQL", "Docker", "Redis"],
    badge: "Published paper",
    links: [],
  },
  {
    name: "Next Docs",
    summary:
      "Real-time collaborative document editor with live cursors, conflict-free syncing, authentication and version history",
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
      "Prayer times computed from the sun's position for 5,000+ cities, with a live Sehri and Iftar countdown, Hijri calendar and Qibla direction",
    stack: ["Next.js", "TypeScript"],
    links: [
      { label: "Live", href: "https://thecelestialobserver.vercel.app" },
      { label: "Source", href: "https://github.com/thefznkhan/thecelestialobserver" },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "PHP", "C", "SQL"] },
  { group: "Frontend", items: ["Next.js", "React", "Redux", "Tailwind CSS", "Material UI", "NextAuth"] },
  { group: "Backend", items: ["Node.js", "Express", "Django", "Laravel", "Celery", "Scrapy"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Prisma"] },
  { group: "Cloud & DevOps", items: ["AWS", "GCP", "DigitalOcean", "Docker", "SQS", "CI/CD", "Git", "Linux", "Bash"] },
  { group: "AI", items: ["Google Vertex AI", "RAG"] },
];

// Newest first; "Ongoing" sits with the current year. `certification` marks
// credentials (shown with their issuer, and typed as credentials in the JSON-LD).
export const achievements: { title: string; detail: string; year: string; certification?: boolean }[] = [
  {
    title: "Research paper accepted",
    detail: "Deterministic Problem Variant Generation for Adaptive Coding Practice Platforms",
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
    detail: "Also a Hacktoberfest contributor the same year",
    year: "2023",
  },
];

export const education = {
  school: "Galgotias University",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2022 — 2026",
  note: "CGPA 9.17",
};
