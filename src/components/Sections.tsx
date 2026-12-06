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
import ContactForm from "./ContactForm";
import { ArrowIcon, ExternalIcon, GitHubIcon, SocialIcon, SparkIcon } from "./Icons";

/** Prefixes files in /public with the base path used on GitHub Pages project sites. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const isExternal = (href: string) => href.startsWith("http");

function SectionHeading({ index, title, intro }: { index: string; title: string; intro?: string }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">
        <span className="eyebrow-num">{index}</span>
        {title}
      </p>
      {intro && <h2 className="section-title">{intro}</h2>}
    </div>
  );
}

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`socials ${className}`}>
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

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill" data-reveal>
            <span className="status-dot" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 id="hero-title" className="hero-title" data-reveal>
            {profile.name}
            <span className="hero-role">{profile.headline}</span>
          </h1>
          <p className="hero-lede" data-reveal>
            {profile.valueStatement}
          </p>
          <div className="hero-actions" data-reveal>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact
            </a>
            {profile.resume && (
              <a href={asset(profile.resume)} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            )}
          </div>
          <div data-reveal>
            <SocialLinks />
          </div>
        </div>

        <aside className="hero-card card" aria-label="Highlights" data-reveal>
          <p className="hero-card-label">
            <SparkIcon /> At a glance
          </p>
          <dl className="stats">
            {highlights.map((h) => (
              <div key={h.label} className="stat">
                <dt className="stat-value">{h.value}</dt>
                <dd className="stat-label">{h.label}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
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
          <div className="about-copy" data-reveal>
            <h2 id="about-title" className="section-title">
              Correct first, then fast.
            </h2>
            {profile.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <dl className="facts">
              {profile.quickFacts.map((f) => (
                <div key={f.label} className="fact">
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
        <h2 id="skills-title" className="section-title" data-reveal>
          Tools I reach for
        </h2>
        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="skill-group card" data-reveal>
              <h3>{group.category}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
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
        <div className="section-row" data-reveal>
          <h2 id="projects-title" className="section-title">
            Selected work
          </h2>
          {githubProfile && (
            <a href={githubProfile} className="text-link" target="_blank" rel="noopener noreferrer">
              More on GitHub <ArrowIcon />
            </a>
          )}
        </div>
        <ul className="projects-grid">
          {projects.map((p) => (
            <li key={p.title} className="project card" data-reveal>
              <article>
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
                        <GitHubIcon size={16} /> GitHub<span className="visually-hidden"> repository for {p.title}</span>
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
        <h2 id="experience-title" className="section-title" data-reveal>
          Where I&apos;ve worked
        </h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company + job.dates} className="timeline-item" data-reveal>
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-body">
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
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading index="05" title="Education" />
        <h2 id="education-title" className="section-title" data-reveal>
          Education &amp; leadership
        </h2>
        <div className="edu-grid">
          {education.map((e) => (
            <div key={e.title} className="card edu-card" data-reveal>
              <p className="edu-kind">Degree</p>
              <h3>{e.title}</h3>
              <p className="edu-org">{e.org}</p>
              <p className="edu-dates">{e.dates}</p>
              {e.detail && <p className="edu-detail">{e.detail}</p>}
            </div>
          ))}
          {leadership.map((l) => (
            <div key={l.title} className="card edu-card" data-reveal>
              <p className="edu-kind">Leadership</p>
              <h3>{l.title}</h3>
              <p className="edu-org">{l.org}</p>
              <p className="edu-detail">{l.detail}</p>
            </div>
          ))}
          {certifications.length > 0 && (
            <div className="card edu-card" data-reveal>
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
          )}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading index="06" title="Contact" />
        <div className="contact-grid">
          <div className="contact-copy" data-reveal>
            <h2 id="contact-title" className="section-title">
              Let&apos;s build something reliable.
            </h2>
            <p>
              I&apos;m looking for internships and entry-level roles in software, backend or data engineering. The
              fastest way to reach me is email.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul className="contact-links">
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
          <div data-reveal>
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
