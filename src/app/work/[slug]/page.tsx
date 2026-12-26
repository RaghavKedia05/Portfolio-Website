import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/Icons";
import { CaseMedia, Footer, ProjectLinks, Stack } from "@/components/Sections";
import SubHeader from "@/components/SubHeader";
import FestArchitecture from "@/components/diagrams/FestArchitecture";
import { caseStudies, profile, site } from "@/data/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) return {};
  const url = `${site.url}/work/${p.slug}/`;
  const title = `${p.title} | ${profile.name}`;
  const images = [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: p.title }];
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: p.summary, images },
    twitter: { card: "summary_large_image", title, description: p.summary, images },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const p = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SubHeader back={{ href: "/#projects", label: "All work" }} />
      <main id="main" className="post">
        <article className="container">
          <header className="case-head">
            <p className="case-role">{p.role}</p>
            <h1 className="case-title">{p.title}</h1>
            <p className="case-summary">{p.summary}</p>
            <p className="case-result">
              <span className="visually-hidden">Result: </span>
              {p.result}
            </p>
            <ProjectLinks p={p} />
          </header>

          <CaseMedia p={p} />

          <dl className="rows case-rows">
            {[
              ["Problem", p.problem],
              ["What I built", p.built],
              ["Key decision", p.decision],
              ["Trade-off", p.tradeoff],
            ].map(([label, text]) => (
              <div key={label} className="row">
                <dt className="row-label">{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
            <div className="row">
              <dt className="row-label">Built with</dt>
              <dd>
                <Stack items={p.stack} />
              </dd>
            </div>
          </dl>

          {p.slug === "fest-food" && <FestArchitecture />}

          <p className="case-next">
            Next:{" "}
            <Link href={`/work/${next.slug}/`} className="text-link">
              {next.title} <ArrowIcon />
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
