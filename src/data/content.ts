/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to update your portfolio; you don't need to
 *  touch any component or stylesheet.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };

/** A flagship project: a short entry on the home page and a full case study at /work/<slug>/. */
export type CaseStudy = {
  slug: string;
  title: string;
  role: string;
  summary: string;
  problem: string;
  built: string;
  /** The engineering decision that mattered most. */
  decision: string;
  /** What that decision costs, or when it would be the wrong one. */
  tradeoff: string;
  /** One measurable result. */
  result: string;
  stack: string[];
  live?: string;
  github?: string;
  /** Screenshot in /public/projects (16:10 works best). */
  image?: { src: string; alt: string };
  /** Slug of a post in src/data/posts.ts that covers this project. */
  writeup?: string;
  /** Used when there's no screenshot: a component from src/components/diagrams, with a caption. */
  diagram?: { name: "payment-race"; caption: string };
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
  stack: string[];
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
  valueStatement: "I build systems that stay correct under real traffic",
  intro:
    "I like the unglamorous part of software: making sure money isn't spent twice, bookings don't collide and permissions hold up.",
  location: "India",
  status: "Software, backend and data engineering roles",
  email: "raghavkedia2205@gmail.com",
  /** Put your photo at /public/profile.jpg and set this to "/profile.jpg". Leave empty to hide it. */
  photo: "",
  /** Put your resume at /public/resume.pdf and set this to "/resume.pdf". Leave empty to hide the button. */
  resume: "/RaghavKedia_Resume.pdf",
  bio: [
    "I'm a B.Tech Data Science & Engineering student at MIT Manipal, class of 2027.",
    "Across two internships and a handful of production projects I've built concurrency-safe backends, role-based access control, REST APIs and data pipelines, and I test what I ship.",
  ],
};

export const socials: Link[] = [
  { label: "GitHub", href: "https://github.com/RaghavKedia05" },
  { label: "LinkedIn", href: "https://linkedin.com/in/raghav-kedia-" },
  { label: "Email", href: "mailto:raghavkedia2205@gmail.com" },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Python", "SQL", "Java", "C++", "JavaScript", "TypeScript", "PHP"] },
  {
    category: "Backend",
    items: ["Django REST Framework", "Flask", "FastAPI", "Node.js", "Express", "CodeIgniter 4"],
  },
  { category: "Frontend", items: ["React", "Next.js"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server", "Redis"] },
  {
    category: "Data & ML",
    items: ["Apache Spark", "HDFS (Hadoop)", "Pandas", "NumPy", "TensorFlow", "Power BI"],
  },
  { category: "Infrastructure", items: ["Docker", "GitHub Actions", "AWS", "Git", "Linux"] },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "fest-food",
    title: "Fest Food Coupon System",
    role: "Backend developer",
    summary: "A digital food wallet that replaced paper coupons at a college fest.",
    problem:
      "Paper coupons for 1,000+ students were slow at the counter, easy to copy and impossible to reconcile at the end of the day.",
    built:
      "A wallet where students pay with single-use QR codes, stalls see balances update live, and organisers get exact totals.",
    decision:
      "At peak, two stalls could charge one wallet at the same moment. Every debit takes a row-level lock inside a single transaction, so the second payment waits, reads the new balance and is refused if it can't be covered.",
    tradeoff:
      "Waiting payments hold a database connection, so the locked section only checks, writes and commits. The live balance update is sent after the commit.",
    result: "1,000+ students, 500+ payments an hour at peak, zero double-spends",
    stack: ["Django REST", "PostgreSQL", "Redis", "WebSockets", "Next.js"],
    writeup: "zero-double-spends",
    diagram: {
      name: "payment-race",
      caption: "Two stalls charge one student at the same moment. Time runs downwards; a filled block is a held lock.",
    },
  },
  {
    slug: "sharecircle",
    title: "ShareCircle",
    role: "Full-stack developer",
    summary: "A community lending app: list what you own, borrow what you need.",
    problem:
      "People buy things they need for a few days because there's no trusted way to borrow from neighbours.",
    built:
      "Search and request items, owner approval, a 4-digit handover code at pickup, and trust profiles built from ratings.",
    decision:
      "Conflicts are rare here, so nothing is locked. A status change only succeeds if the loan is still in the expected state, and approving a loan declines any request that overlaps its dates.",
    tradeoff:
      "Someone can lose the race after they click, so the interface has to explain what happened instead of silently retrying.",
    result: "Live on Render, covered by 109 automated tests",
    stack: ["Flask", "PostgreSQL", "Pytest", "Render"],
    live: "https://communtiy-resourse-sharing.onrender.com/",
    github: "https://github.com/RaghavKedia05/ShareCircle",
    writeup: "three-ways-to-stop-overselling",
    image: { src: "/projects/sharecircle.webp", alt: "ShareCircle browse page with search, categories and available items" },
  },
  {
    slug: "apex-auto",
    title: "Apex Auto",
    role: "Full-stack developer",
    summary: "A car dealership platform with a showroom, online reservations and a dealer console.",
    problem:
      "Buyers know what they need, not model names, and the dealer has to take reservations without selling the same car twice.",
    built:
      "A showroom with a plain-English car finder and side-by-side comparison, reservations with no online payment, and an admin console for inventory, orders and enquiries.",
    decision:
      "Two buyers can reserve the last car at once. Stock goes down with one conditional update inside the reservation's transaction, so the second buyer is refused instead of oversold.",
    tradeoff:
      "The simplest way to do it, with nothing to lock or retry, but it only works while the whole rule fits in one row's WHERE clause.",
    result: "39 tests at 84.8% coverage; CI/CD with Trivy security scans and load checks",
    stack: ["React", "Node / Express", "PostgreSQL", "JWT", "Docker"],
    live: "https://car-dealership-myax.vercel.app/",
    github: "https://github.com/RaghavKedia05/Car-Dealership",
    writeup: "three-ways-to-stop-overselling",
    image: { src: "/projects/apex-auto.webp", alt: "Apex Auto home page: Find the car that fits your life" },
  },
];

export const moreProjects: MiniProject[] = [
  {
    title: "Perm Portal",
    description:
      "Campus permissions and gate checks for 8 roles, with two-step approvals and append-only audit logs.",
    stack: ["Django REST", "Next.js", "PostgreSQL", "Docker", "AWS"],
  },
  {
    title: "Financial News Signal Pipeline",
    description:
      "Predicts market direction from news headlines: 72% directional accuracy vs a 50% baseline.",
    stack: ["Python", "TensorFlow", "FinBERT", "LSTM"],
  },
  {
    title: "SentinelURL",
    description:
      "Explains whether a URL is dangerous using VirusTotal data, without ever visiting it.",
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
    stack: ["CodeIgniter 4", "MySQL"],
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
    stack: ["Power BI"],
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
