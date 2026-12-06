import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import {
  caseStudies,
  certifications,
  education,
  experience,
  highlights,
  leadership,
  moreProjects,
  profile,
  skills,
  socials,
} from "@/data/content";
import type { CaseStudy, Tech } from "@/data/content";
import { formatDate, readingTime, sortedPosts } from "@/data/posts";
import CopyEmail from "./CopyEmail";
import { ArrowIcon, DownloadIcon, ExternalIcon, GitHubIcon, SocialIcon, SparkIcon } from "./Icons";

/** Prefixes files in /public with the base path used on GitHub Pages project sites. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const isExternal = (href: string) => href.startsWith("http");
/** Inline CSS custom properties, e.g. vars({ "--d": "120ms" }). */
const vars = (v: Record<string, string | number>) => v as CSSProperties;
/** Stagger delay for the i-th item of a grid. */
const stagger = (i: number, step = 90, cols = 3) => vars({ "--d": `${(i % cols) * step}ms` });

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">
        <span className="eyebrow-num">{index}</span>
        {title}
      </p>
    </div>
  );
}

function SocialLinks() {
  return (
    <ul className="socials">
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            className="icon-btn"
            aria-label={s.label}
            title={s.label}
            {...(isExternal(s.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <SocialIcon label={s.label} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A tech logo from /public/logos. Dark logos get lightened in dark mode via CSS. */
function TechLogo({ t, size, decorative = false }: { t: Tech; size: number; decorative?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(t.logo)}
      alt={decorative ? "" : t.name}
      title={t.name}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`tech-logo${t.dark ? " tech-logo-dark" : ""}`}
    />
  );
}

/** Splits the name into letters that rise in one after another. */
function AnimatedName({ name }: { name: string }) {
  let i = 0;
  return (
    <span className="name-chars" aria-hidden="true">
      {name.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="word">
            {[...word].map((ch) => (
              <span key={i} className="char" style={vars({ "--i": i++ })}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill" data-reveal style={vars({ "--d": "0ms" })}>
            <span className="status-dot" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="visually-hidden">{profile.name}</span>
            <AnimatedName name={profile.name} />
          </h1>
          <p className="hero-role" data-reveal style={vars({ "--d": "550ms" })}>
            {profile.headline}
          </p>
          <p className="hero-lede" data-reveal style={vars({ "--d": "700ms" })}>
            {profile.valueStatement}
          </p>
          <div className="hero-actions" data-reveal style={vars({ "--d": "850ms" })}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact
            </a>
            {profile.resume && (
              <a
                href={asset(profile.resume)}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <DownloadIcon /> Résumé
              </a>
            )}
          </div>
          <div data-reveal style={vars({ "--d": "1000ms" })}>
            <SocialLinks />
          </div>
        </div>

        <div className="hero-card-wrap" data-reveal style={vars({ "--d": "450ms" })}>
          <aside className="hero-card card" aria-label="At a glance">
            <p className="hero-card-label">
              <SparkIcon /> At a glance
            </p>
            <dl className="stats">
              {highlights.map((h, i) => (
                <div key={h.label} className="stat">
                  <dt className="stat-value" data-countup data-delay={600 + i * 120}>
                    {h.value}
                  </dt>
                  <dd className="stat-label">{h.label}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** Two endless rows of technologies scrolling in opposite directions. */
export function TechMarquee() {
  const all = skills.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  return (
    <section className="marquee-band" aria-label="Technologies I work with">
      {rows.map((row, r) => (
        <div key={r} className={`marquee${r ? " marquee-reverse" : ""}`}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-track" aria-hidden={copy === 1 || undefined}>
              {row.map((t) => (
                <li key={t.name}>
                  <TechLogo t={t} size={44} decorative={copy === 1} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading index="01" title="About" />
        <div className="about-grid">
          <div className="about-photo" data-reveal>
            <div className="photo-frame">
              {profile.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset(profile.photo)}
                  alt={`Portrait of ${profile.name}`}
                  width={320}
                  height={320}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="photo-placeholder" role="img" aria-label={`${profile.name} (photo placeholder)`}>
                  <span>{profile.initials}</span>
                </div>
              )}
            </div>
          </div>
          <div className="about-copy">
            <h2 id="about-title" className="visually-hidden">
              About me
            </h2>
            {profile.bio.map((p, i) => (
              <p key={p.slice(0, 24)} data-reveal style={vars({ "--d": `${100 + i * 100}ms` })}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading index="02" title="Skills" />
        <h2 id="skills-title" className="section-title" data-reveal>
          Tools I reach for
        </h2>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <div key={group.category} data-reveal style={stagger(i)}>
              <div className="skill-group card">
                <h3>{group.category}</h3>
                <ul className="logo-grid">
                  {group.items.map((t) => (
                    <li key={t.name} className="logo-chip" data-name={t.name}>
                      <TechLogo t={t} size={34} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectLinks({ p }: { p: { title: string; live?: string; github?: string; writeup?: string } }) {
  if (!p.live && !p.github && !p.writeup) return null;
  return (
    <div className="project-links">
      {p.writeup && (
        <Link href={`/writing/${p.writeup}/`}>
          <ArrowIcon /> Read the write-up<span className="visually-hidden"> about {p.title}</span>
        </Link>
      )}
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer">
          <ExternalIcon /> Live demo<span className="visually-hidden"> of {p.title}</span>
        </a>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer">
          <GitHubIcon size={16} /> Source<span className="visually-hidden"> code for {p.title}</span>
        </a>
      )}
    </div>
  );
}

/** Screenshot in a minimal browser frame, or a step-by-step flow when there's no screenshot. */
function CaseMedia({ p }: { p: CaseStudy }) {
  if (p.image) {
    return (
      <figure className="browser-frame">
        <div className="browser-bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(p.image.src)} alt={p.image.alt} width={1200} height={750} loading="lazy" decoding="async" />
      </figure>
    );
  }
  if (p.flow) {
    return (
      <figure className="flow-card">
        <figcaption className="flow-caption">How a payment goes through</figcaption>
        <ol className="flow">
          {p.flow.map((step, i) => (
            <li key={step.label} className={`flow-step${step.key ? " is-key" : ""}`}>
              <span className="flow-node" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <p className="flow-label">
                  {step.label}
                  {step.key && <span className="flow-flag">Critical section</span>}
                </p>
                <p className="flow-detail">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </figure>
    );
  }
  return null;
}

export function Projects() {
  const githubProfile = socials.find((s) => s.label === "GitHub")?.href;
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading index="03" title="Projects" />
        <h2 id="projects-title" className="section-title" data-reveal>
          Selected work
        </h2>

        <div className="cases">
          {caseStudies.map((p, i) => (
            <article key={p.title} className={`case${i % 2 ? " case-flip" : ""}`} data-reveal>
              <div className="case-media">
                <CaseMedia p={p} />
              </div>
              <div className="case-body">
                <p className="case-meta">
                  <span className="case-num">{String(i + 1).padStart(2, "0")}</span>
                  {p.role}
                </p>
                <h3 className="case-title">{p.title}</h3>
                <p className="case-summary">{p.summary}</p>
                <dl className="case-points">
                  <div>
                    <dt>Problem</dt>
                    <dd>{p.problem}</dd>
                  </div>
                  <div>
                    <dt>What I built</dt>
                    <dd>{p.built}</dd>
                  </div>
                  <div>
                    <dt>Hard part</dt>
                    <dd>{p.hardPart}</dd>
                  </div>
                </dl>
                <p className="impact">
                  <span className="visually-hidden">Result: </span>
                  {p.result}
                </p>
                <ul className="tags tags-sm" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
                <ProjectLinks p={p} />
              </div>
            </article>
          ))}
        </div>

        <div className="more-projects">
          <div className="section-row" data-reveal>
            <h3 className="more-title">More projects</h3>
            {githubProfile && (
              <a href={githubProfile} className="text-link" target="_blank" rel="noopener noreferrer">
                Everything on GitHub <ArrowIcon />
              </a>
            )}
          </div>
          <ul className="mini-grid">
            {moreProjects.map((p, i) => (
              <li key={p.title} data-reveal style={stagger(i)}>
                <article className="mini card">
                  <h4>{p.title}</h4>
                  <p>{p.description}</p>
                  <ul className="tags tags-sm" aria-label="Tech stack">
                    {p.stack.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <ProjectLinks p={p} />
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Writing() {
  if (sortedPosts.length === 0) return null;
  return (
    <section id="writing" className="section section-alt" aria-labelledby="writing-title">
      <div className="container">
        <SectionHeading index="04" title="Writing" />
        <h2 id="writing-title" className="section-title" data-reveal>
          Notes from building things
        </h2>
        <ul className="post-list">
          {sortedPosts.map((post, i) => (
            <li key={post.slug} data-reveal style={stagger(i, 90, 2)}>
              <Link href={`/writing/${post.slug}/`} className="post-card card">
                <p className="post-meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  {readingTime(post)} min read
                </p>
                <h3>{post.title}</h3>
                <p className="post-card-summary">{post.summary}</p>
                <span className="post-card-cta">
                  Read <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container narrow">
        <SectionHeading index="05" title="Experience" />
        <h2 id="experience-title" className="section-title" data-reveal>
          Where I&apos;ve worked
        </h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company + job.dates} className="timeline-item" data-reveal>
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-body card">
                <p className="timeline-dates">{job.dates}</p>
                <h3>
                  {job.title} <span className="at">· {job.company}</span>
                </h3>
                <ul className="bullets">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  const cards = [
    ...education.map((e) => ({ kind: "Degree", key: e.title, ...e })),
    ...leadership.map((l) => ({ kind: "Leadership", key: l.title, dates: "", ...l })),
  ];
  return (
    <section id="education" className="section section-alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading index="06" title="Education" />
        <h2 id="education-title" className="section-title" data-reveal>
          Education &amp; leadership
        </h2>
        <div className="edu-grid">
          {cards.map((c, i) => (
            <div key={c.key} data-reveal style={stagger(i, 120)}>
              <div className="card edu-card">
                <p className="edu-kind">{c.kind}</p>
                <h3>{c.title}</h3>
                <p className="edu-org">{c.org}</p>
                {c.dates && <p className="edu-dates">{c.dates}</p>}
                {c.detail && <p className="edu-detail">{c.detail}</p>}
              </div>
            </div>
          ))}
          {certifications.length > 0 && (
            <div data-reveal style={stagger(cards.length, 120)}>
              <div className="card edu-card">
                <p className="edu-kind">Certifications</p>
                <ul className="cert-list">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      {c.href ? (
                        <a href={c.href} target="_blank" rel="noopener noreferrer">
                          {c.name}
                        </a>
                      ) : (
                        c.name
                      )}
                      <span className="cert-meta">
                        {c.issuer} · {c.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const links = socials.filter((s) => s.label !== "Email");
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container narrow">
        <SectionHeading index="07" title="Contact" />
        <h2 id="contact-title" className="section-title" data-reveal>
          Let&apos;s build something reliable.
        </h2>
        <p className="contact-lede" data-reveal style={vars({ "--d": "100ms" })}>
          I&apos;m looking for internships and entry-level roles in software, backend or data engineering. Email is
          the fastest way to reach me; I usually reply within a day.
        </p>
        <div className="contact-panel card" data-reveal style={vars({ "--d": "200ms" })}>
          <p className="contact-label">Email</p>
          <div className="contact-row">
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>
          <ul className="contact-links">
            {links.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">
                  <SocialIcon label={s.label} size={16} /> {s.label}
                </a>
              </li>
            ))}
            {profile.resume && (
              <li>
                <a href={asset(profile.resume)} className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">
                  <DownloadIcon /> Résumé
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
