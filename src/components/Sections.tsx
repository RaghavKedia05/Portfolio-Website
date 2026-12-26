import Link from "next/link";
import {
  caseStudies,
  certifications,
  education,
  experience,
  leadership,
  moreProjects,
  profile,
  skills,
  socials,
} from "@/data/content";
import type { CaseStudy } from "@/data/content";
import { formatDate, readingTime, sortedPosts } from "@/data/posts";
import CopyEmail from "./CopyEmail";
import PaymentRace from "./diagrams/PaymentRace";
import { ArrowIcon, DownloadIcon, ExternalIcon, GitHubIcon, SocialIcon } from "./Icons";

/** Prefixes files in /public with the base path used on GitHub Pages project sites. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const isExternal = (href: string) => href.startsWith("http");

export function Hero() {
  const school = education[0];
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <p className="hero-role">
            {profile.name}, {profile.headline.toLowerCase()}
          </p>
          <h1 id="hero-title" className="hero-title">
            {profile.valueStatement}
          </h1>
          <p className="hero-lede">{profile.intro}</p>
          <div className="hero-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me
            </a>
            {profile.resume && (
              <a href={asset(profile.resume)} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                <DownloadIcon /> Résumé
              </a>
            )}
            <ul className="socials">
              {socials
                .filter((s) => isExternal(s.href))
                .map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      <SocialIcon label={s.label} size={16} /> {s.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <dl className="hero-facts">
          <div>
            <dt>Experience</dt>
            {experience.map((job) => (
              <dd key={job.company}>
                {job.company}
                <span>
                  {job.title}, {job.dates}
                </span>
              </dd>
            ))}
          </div>
          <div>
            <dt>Education</dt>
            <dd>
              MIT Manipal
              <span>
                {school.title}, {school.dates.toLowerCase()}
              </span>
            </dd>
          </div>
          <div>
            <dt>Open to</dt>
            <dd>{profile.status}</dd>
          </div>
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

/** A screenshot, or a diagram when there's no screenshot. */
function CaseMedia({ p }: { p: CaseStudy }) {
  if (p.image) {
    return (
      <figure className="shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(p.image.src)} alt={p.image.alt} width={1200} height={750} loading="lazy" decoding="async" />
      </figure>
    );
  }
  if (p.diagram) {
    return (
      <figure className="case-diagram">
        <PaymentRace />
        <figcaption>{p.diagram.caption}</figcaption>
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

        {caseStudies.map((p) => (
          <article key={p.title} className="case">
            <header className="case-head">
              <h3 className="case-title">{p.title}</h3>
              <p className="case-role">{p.role}</p>
            </header>
            <div className="case-body">
              <p className="case-summary">{p.summary}</p>
              <CaseMedia p={p} />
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
                  <dt>Key decision</dt>
                  <dd>{p.decision}</dd>
                </div>
                <div>
                  <dt>Trade-off</dt>
                  <dd>{p.tradeoff}</dd>
                </div>
              </dl>
            </div>
            <div className="case-meta">
              <p className="case-result">
                <span className="visually-hidden">Result: </span>
                {p.result}
              </p>
              <Stack items={p.stack} />
              <ProjectLinks p={p} />
            </div>
          </article>
        ))}

        <div className="section-row">
          <h3 className="more-title">Other projects</h3>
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
    </section>
  );
}

export function Writing() {
  if (sortedPosts.length === 0) return null;
  return (
    <section id="writing" className="section" aria-labelledby="writing-title">
      <div className="container">
        <h2 id="writing-title" className="section-title">
          Writing
        </h2>
        <ul className="rows">
          {sortedPosts.map((post) => (
            <li key={post.slug} className="row">
              <p className="row-label">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
              <div>
                <h3>
                  <Link href={`/writing/${post.slug}/`}>{post.title}</Link>
                </h3>
                <p>{post.summary}</p>
                <p className="stack">{readingTime(post)} min read</p>
              </div>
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
          Experience
        </h2>
        <ol className="rows">
          {experience.map((job) => (
            <li key={job.company + job.dates} className="row">
              <p className="row-label">{job.dates}</p>
              <div>
                <h3>{job.company}</h3>
                <p>{job.title}</p>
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

/** Background, tools, education and leadership in one ruled list. */
export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className="section-title">
          About
        </h2>
        <ul className="rows">
          <li className="row">
            <p className="row-label">Background</p>
            <div>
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
          </li>
          <li className="row">
            <p className="row-label">Tools</p>
            <dl className="tools">
              {skills.map((g) => (
                <div key={g.category}>
                  <dt>{g.category}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </li>
          {education.map((e) => (
            <li key={e.title} className="row">
              <p className="row-label">Education</p>
              <div>
                <h3>{e.title}</h3>
                <p>
                  {e.org}. {e.dates}. {e.detail}
                </p>
              </div>
            </li>
          ))}
          {leadership.map((l) => (
            <li key={l.title} className="row">
              <p className="row-label">Leadership</p>
              <div>
                <h3>
                  {l.title}, {l.org}
                </h3>
                <p>{l.detail}</p>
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
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="section-title">
          Contact
        </h2>
        <p className="contact-lede">
          I&apos;m looking for internships and entry-level roles in software, backend or data engineering. Email is
          the fastest way to reach me; I usually reply within a day.
        </p>
        <div className="contact-row">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmail email={profile.email} />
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
        <ul className="socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} {...(isExternal(s.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
