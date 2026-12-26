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
import PaymentRace from "./diagrams/PaymentRace";
import { ArrowIcon, DownloadIcon, ExternalIcon, GitHubIcon, SocialIcon } from "./Icons";

/** Prefixes files in /public with the base path used on GitHub Pages project sites. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const isExternal = (href: string) => href.startsWith("http");
function SocialLinks() {
  return (
    <ul className="socials">
      {socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} {...(isExternal(s.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <SocialIcon label={s.label} size={16} /> {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A tech logo from /public/logos, shown beside its name. */
function TechLogo({ t }: { t: Tech }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(t.logo)}
      alt=""
      width={18}
      height={18}
      loading="lazy"
      decoding="async"
      className={`tech-logo${t.dark ? " tech-logo-dark" : ""}`}
    />
  );
}

export function Hero() {
  const fest = caseStudies.find((p) => p.writeup);
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              {profile.name}
            </h1>
            <p className="hero-role">{profile.headline}</p>
            <p className="hero-lede">{profile.valueStatement}</p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View work
              </a>
              <a href="#contact" className="btn btn-ghost">
                Contact
              </a>
              {profile.resume && (
                <a href={asset(profile.resume)} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                  <DownloadIcon /> Résumé
                </a>
              )}
            </div>
            <p className="hero-status">{profile.status}</p>
            <SocialLinks />
          </div>

          <figure className="hero-figure">
            <PaymentRace />
            <figcaption>
              Two stalls charge one student at the same moment. The second waits, sees the new balance and is refused.
              {fest && (
                <>
                  {" "}
                  <Link href={`/writing/${fest.writeup}/`}>How I built it for a college fest</Link>
                </>
              )}
            </figcaption>
          </figure>
        </div>

        <dl className="facts" aria-label="At a glance">
          {highlights.map((h) => (
            <div key={h.label}>
              <dt>{h.value}</dt>
              <dd>{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container split">
        <h2 id="about-title" className="section-title">
          About
        </h2>
        <div className="about-copy">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(profile.photo)}
              alt={`Portrait of ${profile.name}`}
              className="about-photo"
              width={160}
              height={160}
              loading="lazy"
              decoding="async"
            />
          )}
          {profile.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title">
          Tools I reach for
        </h2>
        <dl className="rows">
          {skills.map((group) => (
            <div key={group.category} className="row">
              <dt className="row-label">{group.category}</dt>
              <dd>
                <ul className="tools">
                  {group.items.map((t) => (
                    <li key={t.name}>
                      <TechLogo t={t} /> {t.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Tech stack as one quiet line. */
function Stack({ items }: { items: string[] }) {
  return (
    <p className="stack">
      <span className="visually-hidden">Built with </span>
      {items.join(", ")}
    </p>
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
                  {step.key && <span className="flow-flag">Row locked here</span>}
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
        <h2 id="projects-title" className="section-title">
          Selected work
        </h2>

        <div className="cases">
          {caseStudies.map((p) => (
            <article key={p.title} className="case">
              <div className="case-media">
                <CaseMedia p={p} />
              </div>
              <div className="case-body">
                <h3 className="case-title">{p.title}</h3>
                <p className="case-role">{p.role}</p>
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
                <Stack items={p.stack} />
                <ProjectLinks p={p} />
              </div>
            </article>
          ))}
        </div>

        <div className="more-projects">
          <div className="section-row">
            <h3 className="more-title">More projects</h3>
            {githubProfile && (
              <a href={githubProfile} className="text-link" target="_blank" rel="noopener noreferrer">
                Everything on GitHub <ArrowIcon />
              </a>
            )}
          </div>
          <ul className="rows">
            {moreProjects.map((p) => (
              <li key={p.title}>
                <article className="row">
                  <h4 className="row-label">{p.title}</h4>
                  <div>
                    <p>{p.description}</p>
                    <Stack items={p.stack} />
                    <ProjectLinks p={p} />
                  </div>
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
    <section id="writing" className="section" aria-labelledby="writing-title">
      <div className="container">
        <h2 id="writing-title" className="section-title">
          Notes from building things
        </h2>
        <ul className="post-list">
          {sortedPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/writing/${post.slug}/`} className="post-card card">
                <p className="post-meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  {readingTime(post)} min read
                </p>
                <h3>{post.title}</h3>
                <p className="post-card-summary">{post.summary}</p>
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
      <div className="container">
        <h2 id="experience-title" className="section-title">
          Where I&apos;ve worked
        </h2>
        <ol className="rows">
          {experience.map((job) => (
            <li key={job.company + job.dates} className="row">
              <p className="row-label">{job.dates}</p>
              <div>
                <h3>
                  {job.title}, {job.company}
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
  const rows = [
    ...education.map((e) => ({ ...e, label: e.dates })),
    ...leadership.map((l) => ({ ...l, label: "Leadership" })),
  ];
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <h2 id="education-title" className="section-title">
          Education &amp; leadership
        </h2>
        <ul className="rows">
          {rows.map((c) => (
            <li key={c.title} className="row">
              <p className="row-label">{c.label}</p>
              <div>
                <h3>{c.title}</h3>
                <p>{c.org}</p>
                {c.detail && <p>{c.detail}</p>}
              </div>
            </li>
          ))}
          {certifications.length > 0 && (
            <li className="row">
              <p className="row-label">Certifications</p>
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
                    , {c.issuer}, {c.year}
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const links = socials.filter((s) => s.label !== "Email");
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="section-title">
          Get in touch
        </h2>
        <p className="contact-lede">
          I&apos;m looking for internships and entry-level roles in software, backend or data engineering. Email is
          the fastest way to reach me; I usually reply within a day.
        </p>
        <div className="contact-panel card">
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
          © {new Date().getFullYear()} {profile.name}, built with Next.js
        </p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
