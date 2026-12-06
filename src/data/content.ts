/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to update your portfolio; you don't need to
 *  touch any component or stylesheet.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };

/** A flagship project, shown as a full case study with a screenshot or a flow diagram. */
export type CaseStudy = {
  title: string;
  role: string;
  summary: string;
  problem: string;
  built: string;
  /** The hardest engineering problem and how you solved it. */
  hardPart: string;
  /** One measurable result. Shown highlighted. */
  result: string;
  stack: string[];
  live?: string;
  github?: string;
  /** Screenshot in /public/projects (16:10 works best). */
  image?: { src: string; alt: string };
  /** Slug of a post in src/data/posts.ts that tells the story of this project. */
  writeup?: string;
  /** Used when there's no screenshot: the request path, step by step. `key` marks the critical step. */
  flow?: { label: string; detail: string; key?: boolean }[];
};

/** A smaller project, shown in the compact "More projects" list. */
export type MiniProject = {
  title: string;
  description: string;
  stack: string[];
  live?: string;
  github?: string;
};

export type Job = {
  company: string;
  title: string;
  dates: string;
  location?: string;
  points: string[];
};

/**
 * Your own domain, e.g. "raghavkedia.dev". Leave empty to use the GitHub Pages address.
 * See "Custom domain" in README.md for the DNS and GitHub settings.
 */
const customDomain = "";

export const site = {
  /**
   * Public URL of the deployed site, used for SEO and social previews.
   * On GitHub Pages without a custom domain the base path is added automatically
   * (https://raghavkedia05.github.io/Portfolio-Website).
   */
  url: customDomain
    ? `https://${customDomain}`
    : `https://raghavkedia05.github.io${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`,
  title: "Raghav Kedia | Backend & Data Engineer",
  description:
    "Raghav Kedia is a backend and data engineer and Data Science & Engineering student at MIT Manipal who builds systems that stay correct under real traffic.",
};

export const profile = {
  name: "Raghav Kedia",
  initials: "RK",
  headline: "Backend & data engineer",
  valueStatement: "I build systems that stay correct under real traffic.",
  location: "India",
  status: "Open to SWE, backend & data engineering roles",
  email: "raghavkedia2205@gmail.com",
  /** Put your photo at /public/profile.jpg and set this to "/profile.jpg". Leave empty to show initials. */
  photo: "",
  /** Put your resume at /public/resume.pdf and set this to "/resume.pdf". Leave empty to hide the button. */
  resume: "",
  bio: [
    "I'm a B.Tech Data Science & Engineering student at MIT Manipal (class of 2027) who enjoys the unglamorous part of software: making sure money isn't spent twice, bookings don't collide and permissions hold up.",
    "Across two internships and a handful of production projects I've built concurrency-safe backends, role-based access control, REST APIs and data pipelines, and I test what I ship.",
  ],
};

/** The "At a glance" numbers in the hero card: facts about you. Digits count up on load. */
export const highlights = [
  { value: "'27", label: "B.Tech Data Science & Engineering, MIT Manipal" },
  { value: "2", label: "internships: software development + data analytics" },
  { value: "7", label: "programming languages, from Python to C++" },
  { value: "200+", label: "member club I lead PR for, The Data Alchemists" },
];

export const socials: Link[] = [
  { label: "GitHub", href: "https://github.com/RaghavKedia05" },
  { label: "LinkedIn", href: "https://linkedin.com/in/raghav-kedia-" },
  { label: "Email", href: "mailto:raghavkedia2205@gmail.com" },
];

export type Tech = {
  name: string;
  /** File in /public/logos (most come from the MIT-licensed Devicon set). */
  logo: string;
  /** Set for black or very dark logos so they're lightened in dark mode. */
  dark?: boolean;
};

const tech = (name: string, logo: string, dark = false): Tech => ({ name, logo: `/logos/${logo}.svg`, dark });

export const skills: { category: string; items: Tech[] }[] = [
  {
    category: "Languages",
    items: [
      tech("Python", "python"),
      tech("SQL", "sql"),
      tech("Java", "java"),
      tech("C++", "cplusplus"),
      tech("JavaScript", "javascript"),
      tech("TypeScript", "typescript"),
      tech("PHP", "php"),
    ],
  },
  {
    category: "Backend",
    items: [
      tech("Django REST Framework", "django", true),
      tech("Flask", "flask", true),
      tech("FastAPI", "fastapi"),
      tech("Node.js", "nodejs"),
      tech("Express", "express", true),
      tech("CodeIgniter 4", "codeigniter"),
    ],
  },
  { category: "Frontend", items: [tech("React", "react"), tech("Next.js", "nextjs", true)] },
  {
    category: "Data & ML",
    items: [
      tech("Apache Spark", "apachespark"),
      tech("HDFS (Hadoop)", "hadoop"),
      tech("Pandas", "pandas", true),
      tech("NumPy", "numpy"),
      tech("TensorFlow", "tensorflow"),
      tech("Power BI", "powerbi"),
    ],
  },
  {
    category: "Databases",
    items: [
      tech("PostgreSQL", "postgresql"),
      tech("MySQL", "mysql", true),
      tech("SQL Server", "microsoftsqlserver"),
      tech("Redis", "redis"),
    ],
  },
  {
    category: "DevOps & Cloud",
    items: [
      tech("Docker", "docker"),
      tech("GitHub Actions", "githubactions"),
      tech("AWS", "amazonwebservices", true),
      tech("Git", "git"),
      tech("Linux", "linux", true),
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title: "Fest Food Coupon System",
    role: "Backend developer",
    summary: "A digital food wallet that replaced paper coupons at a college fest.",
    problem:
      "Paper coupons for 1,000+ students were slow at the counter, easy to copy and impossible to reconcile at the end of the day.",
    built:
      "A wallet where students pay with single-use QR codes, stalls see balances update live, and organisers get exact totals.",
    hardPart:
      "At peak, the same wallet could be charged from two stalls at once. Every debit runs in an atomic transaction with a row-level lock, so concurrent payments wait their turn instead of overspending.",
    result: "1,000+ students, 500+ payments an hour at peak, zero double-spends",
    stack: ["Django REST", "PostgreSQL", "Redis", "WebSockets", "Next.js"],
    writeup: "zero-double-spends",
    flow: [
      { label: "Scan", detail: "Student shows a single-use QR code at the stall" },
      { label: "Validate", detail: "Django REST API checks the code hasn't been used" },
      { label: "Debit", detail: "Row-level lock + atomic transaction in PostgreSQL", key: true },
      { label: "Push", detail: "Redis + WebSockets update the live balance" },
    ],
  },
  {
    title: "ShareCircle",
    role: "Full-stack developer",
    summary: "A community lending app: list what you own, borrow what you need.",
    problem:
      "People buy things they need for a few days because there's no trusted way to borrow from neighbours.",
    built:
      "Search and request items, owner approval, one-time handover codes at pickup and return, and trust profiles built from ratings.",
    hardPart:
      "Two people requesting the same item for the same dates. Loans move through a table-driven state machine and bookings use optimistic locking, so a conflicting request fails cleanly instead of double-booking.",
    result: "Live on Render, covered by 109 automated tests",
    stack: ["Flask", "PostgreSQL", "Pytest", "Render"],
    live: "https://communtiy-resourse-sharing.onrender.com/",
    github: "https://github.com/RaghavKedia05/Communtiy-Resourse-Sharing",
    image: { src: "/projects/sharecircle.webp", alt: "ShareCircle browse page with search, categories and available items" },
  },
  {
    title: "Apex Auto",
    role: "Full-stack developer",
    summary: "A car dealership platform with a showroom, online reservations and a dealer console.",
    problem:
      "Buyers know what they need, not model names, and the dealer has to take reservations without selling the same car twice.",
    built:
      "A showroom with a plain-English car finder and side-by-side comparison, reservations with no online payment, and an admin console for inventory, orders and enquiries.",
    hardPart:
      "Two buyers reserving the last car at the same moment. Stock is decremented with an atomic update inside a transaction, so the second reservation is refused instead of overselling.",
    result: "39 tests at 84.8% coverage; CI/CD with Trivy security scans and load checks",
    stack: ["React", "Node / Express", "PostgreSQL", "JWT", "Docker"],
    live: "https://car-dealership-myax.vercel.app/",
    github: "https://github.com/RaghavKedia05/Car-Dealership",
    image: { src: "/projects/apex-auto.webp", alt: "Apex Auto home page: Find the car that fits your life" },
  },
];

export const moreProjects: MiniProject[] = [
  {
    title: "Perm Portal",
    description:
      "Campus permission and gate verification with barcode checks, two-step approvals and append-only audit logs. RBAC across 8 roles.",
    stack: ["Django REST", "Next.js", "PostgreSQL", "Docker", "AWS"],
  },
  {
    title: "Financial News Signal Pipeline",
    description:
      "Predicts market direction from news headlines with FinBERT sentiment and an LSTM over price history: 72% directional accuracy vs a 50% baseline.",
    stack: ["Python", "TensorFlow", "FinBERT", "LSTM"],
  },
  {
    title: "SentinelURL",
    description:
      "Defensive URL threat analyzer that returns an explainable verdict from VirusTotal data without ever visiting the URL. JWT + Argon2 auth and audit records.",
    stack: ["FastAPI", "React", "PostgreSQL", "Docker", "Kubernetes"],
    github: "https://github.com/RaghavKedia05/Secure-Containerized-URL-Threat-Analyzer",
  },
];

export const experience: Job[] = [
  {
    company: "Global InfoCloud",
    title: "Software Development Intern",
    dates: "May – Jul 2026",
    points: [
      "Built a multi-tenant SaaS HRMS (CodeIgniter 4, MySQL) that provisions a separate database for each company.",
      "Engineered a 15-state recruitment workflow, from requisition to onboarding, enforced on the server.",
      "Enforced RBAC across 5 roles with company-scoped queries and transactional multi-table writes.",
    ],
  },
  {
    company: "Avaada Electro",
    title: "Data Analytics Intern",
    dates: "Dec 2025 – Jan 2026",
    points: [
      "Consolidated 50,000+ production records from 5 inconsistent formats into one KPI model.",
      "Built 7 automated Power BI dashboards for plant leadership.",
      "Cut daily reporting from 1–2 hours for 3 people to a few minutes.",
    ],
  },
];

export const education = [
  {
    title: "B.Tech, Data Science & Engineering",
    org: "Manipal Institute of Technology (MIT Manipal)",
    dates: "Expected 2027",
    detail: "Coursework includes deep learning and big data analytics.",
  },
];

export const leadership = [
  {
    title: "PRO Head",
    org: "The Data Alchemists",
    detail: "Lead outreach and public relations for a 200+ member AI and data science club.",
  },
];

/** Add certifications as { name, issuer, year, href? }. The block hides itself while this is empty. */
export const certifications: { name: string; issuer: string; year: string; href?: string }[] = [];
