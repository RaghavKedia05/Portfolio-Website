import { Fragment, type CSSProperties } from "react";
import {
  certifications,
  education,
  experience,
  highlights,
  leadership,
  profile,
  projects,
  skills,
  socials,
} from "@/data/content";
import type { Tech } from "@/data/content";
import ContactForm from "./ContactForm";
import Typewriter from "./Typewriter";
import { ArrowIcon, ExternalIcon, GitHubIcon, SocialIcon, SparkIcon } from "./Icons";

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

function SocialLinks({ magnetic = false }: { magnetic?: boolean }) {
  return (
    <ul className="socials">
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            className="icon-btn"
            aria-label={s.label}
            title={s.label}
            data-magnetic={magnetic || undefined}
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
    <section id="top" className="hero" aria-labelledby="hero-title" data-spotlight>
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-bg hero-bg-hi" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill" data-reveal style={vars({ "--d": "0ms" })}>
            <span className="status-dot" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="visually-hidden">
              {profile.name}, {profile.headline}
            </span>
            <AnimatedName name={profile.name} />
          </h1>
          <p className="hero-role" data-reveal style={vars({ "--d": "550ms" })}>
            <Typewriter words={profile.roles} />
          </p>
          <p className="hero-lede" data-reveal style={vars({ "--d": "700ms" })}>
            {profile.valueStatement}
          </p>
          <div className="hero-actions" data-reveal style={vars({ "--d": "850ms" })}>
            <a href="#projects" className="btn btn-primary" data-magnetic>
              View Work <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn-ghost" data-magnetic>
              Contact
            </a>
            {profile.resume && (
              <a
                href={asset(profile.resume)}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
              >
                Resume
              </a>
            )}
          </div>
          <div data-reveal style={vars({ "--d": "1000ms" })}>
            <SocialLinks magnetic />
          </div>
        </div>

        <div className="hero-card-wrap" data-reveal="scale" style={vars({ "--d": "450ms" })}>
          <div className="float">
            <aside className="hero-card card glow-card" aria-label="Highlights" data-tilt="8" data-spotlight>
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
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span className="mouse" aria-hidden="true">
          <span className="wheel" />
        </span>
      </a>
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
          <div className="about-photo" data-reveal="scale">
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
            <dl className="facts">
              {profile.quickFacts.map((f, i) => (
                <div key={f.label} className="fact" data-reveal style={stagger(i, 80, 4)}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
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
        <h2 id="skills-title" className="section-title" data-reveal="blur">
          Tools I <span className="gradient-text">reach for</span>
        </h2>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <div key={group.category} data-reveal style={stagger(i)}>
              <div className="skill-group card glow-card" data-spotlight>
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

export function Projects() {
  const githubProfile = socials.find((s) => s.label === "GitHub")?.href;
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading index="03" title="Projects" />
        <div className="section-row">
          <h2 id="projects-title" className="section-title" data-reveal="blur">
            Selected <span className="gradient-text">work</span>
          </h2>
          {githubProfile && (
            <a href={githubProfile} className="text-link" target="_blank" rel="noopener noreferrer" data-reveal>
              More on GitHub <ArrowIcon />
            </a>
          )}
        </div>
        <ul className="projects-grid">
          {projects.map((p, i) => (
            <li key={p.title} data-reveal style={stagger(i)}>
              <article className="project card glow-card" data-tilt="5" data-spotlight>
                <span className="project-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <header className="project-head">
                  <h3>{p.title}</h3>
                  <span className="role">{p.role}</span>
                </header>
                <p className="project-desc">{p.description}</p>
                <p className="impact">
                  <span className="visually-hidden">Key result: </span>
                  {p.impact}
                </p>
                <ul className="tags tags-sm" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
                {(p.live || p.github) && (
                  <div className="project-links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer">
                        <ExternalIcon /> Live<span className="visually-hidden"> demo of {p.title}</span>
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        <GitHubIcon size={16} /> GitHub
                        <span className="visually-hidden"> repository for {p.title}</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section section-alt" aria-labelledby="experience-title">
      <div className="container narrow">
        <SectionHeading index="04" title="Experience" />
        <h2 id="experience-title" className="section-title" data-reveal="blur">
          Where I&apos;ve <span className="gradient-text">worked</span>
        </h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company + job.dates} className="timeline-item" data-reveal="left">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-body card glow-card" data-spotlight>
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
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading index="05" title="Education" />
        <h2 id="education-title" className="section-title" data-reveal="blur">
          Education &amp; <span className="gradient-text">leadership</span>
        </h2>
        <div className="edu-grid">
          {cards.map((c, i) => (
            <div key={c.key} data-reveal style={stagger(i, 120)}>
              <div className="card edu-card glow-card" data-tilt="4" data-spotlight>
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
              <div className="card edu-card glow-card" data-spotlight>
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
  return (
    <section id="contact" className="section section-alt contact-section" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <SectionHeading index="06" title="Contact" />
        <div className="contact-grid">
          <div className="contact-copy">
            <h2 id="contact-title" className="section-title" data-reveal="blur">
              Let&apos;s build something <span className="gradient-text">reliable.</span>
            </h2>
            <p data-reveal style={vars({ "--d": "100ms" })}>
              I&apos;m looking for internships and entry-level roles in software, backend or data engineering. The
              fastest way to reach me is email.
            </p>
            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
              data-reveal
              style={vars({ "--d": "200ms" })}
            >
              {profile.email}
            </a>
            <ul className="contact-links" data-reveal style={vars({ "--d": "300ms" })}>
              {socials
                .filter((s) => s.label !== "Email")
                .map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      <SocialIcon label={s.label} size={18} /> {s.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div data-reveal="scale" style={vars({ "--d": "150ms" })}>
            <ContactForm />
          </div>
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
