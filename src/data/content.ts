/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to update your portfolio; you don't need to
 *  touch any component or stylesheet.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  description: string;
  role: string;
  /** One measurable result. Shown highlighted on the card. */
  impact: string;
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

export const site = {
  /**
   * Public URL of the deployed site, used for SEO and social previews.
   * The base path is added automatically on GitHub Pages project sites
   * (e.g. https://raghavkedia05.github.io/Portfolio-Website).
   */
  url: `https://raghavkedia05.github.io${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`,
  title: "Raghav Kedia | Backend & Data Engineer",
  description:
    "Raghav Kedia is a backend and data engineer and Data Science & Engineering student at MIT Manipal who builds systems that stay correct under real traffic.",
};

export const profile = {
  name: "Raghav Kedia",
  initials: "RK",
  headline: "Backend & data engineer",
  /** Phrases the hero cycles through with a typing effect. The first should match your headline. */
  roles: ["Backend & data engineer", "API & systems builder", "Data pipeline engineer", "Concurrency-safe by default"],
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
  quickFacts: [
    { label: "Education", value: "B.Tech DSE, MIT Manipal '27" },
    { label: "Internships", value: "2 (software + data analytics)" },
    { label: "Focus", value: "Backends, APIs, data pipelines" },
    { label: "Leadership", value: "PRO Head, The Data Alchemists" },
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

export const projects: Project[] = [
  {
    title: "Fest Food Coupon System",
    description:
      "Digital food wallet that replaced paper coupons at a college fest, with single-use QR codes and live balances over WebSockets.",
    role: "Backend developer",
    impact: "1,000+ students, 500+ payments/hour at peak, zero double-spending",
    stack: ["Django REST", "PostgreSQL", "Next.js", "Redis"],
  },
  {
    title: "ShareCircle",
    description:
      "Community lending app: list what you own, borrow what you need. Loans protected by handover codes, trust profiles and double-booking prevention.",
    role: "Full-stack developer",
    impact: "109 automated tests; optimistic locking stops double bookings",
    stack: ["Flask", "PostgreSQL", "Pytest", "Render"],
    live: "https://communtiy-resourse-sharing.onrender.com/",
    github: "https://github.com/RaghavKedia05/Communtiy-Resourse-Sharing",
  },
  {
    title: "Apex Auto",
    description:
      "Car dealership platform with a plain-English car finder, online reservations and an admin dashboard for inventory and orders.",
    role: "Full-stack developer",
    impact: "39 tests at 84.8% coverage, CI/CD with Trivy scans and load checks",
    stack: ["React", "Node / Express", "PostgreSQL", "JWT", "Docker"],
    live: "https://car-dealership-myax.vercel.app/",
    github: "https://github.com/RaghavKedia05/Car-Dealership",
  },
  {
    title: "Perm Portal",
    description:
      "Campus permission and gate verification platform with barcode checks, two-step approvals and append-only audit logs.",
    role: "Full-stack developer",
    impact: "RBAC across 8 roles, Docker CI/CD to AWS",
    stack: ["Django REST", "Next.js", "PostgreSQL", "Docker", "AWS"],
  },
  {
    title: "Financial News Signal Pipeline",
    description:
      "Predicts market direction from financial news headlines by combining FinBERT sentiment with an LSTM over price history.",
    role: "ML engineer",
    impact: "72% directional accuracy vs a 50% baseline",
    stack: ["Python", "TensorFlow", "FinBERT", "LSTM"],
  },
  {
    title: "SentinelURL",
    description:
      "Defensive URL threat analyzer: analysts submit a URL and get an explainable verdict from VirusTotal data, without the app ever visiting the URL.",
    role: "Full-stack developer",
    impact: "JWT + Argon2 auth, audit records, Docker and Kubernetes manifests",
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
