import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Effects from "@/components/Effects";
import PostBody from "@/components/PostBody";
import ThemeToggle from "@/components/ThemeToggle";
import { Footer } from "@/components/Sections";
import { ArrowIcon } from "@/components/Icons";
import { profile, site } from "@/data/content";
import { formatDate, posts, readingTime, sortedPosts } from "@/data/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const url = `${site.url}/writing/${post.slug}/`;
  // Page-level openGraph replaces the layout's, so repeat the preview image here.
  const images = [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: post.title }];
  return {
    title: `${post.title} | ${profile.name}`,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: post.title, description: post.summary, publishedTime: post.date, images },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const others = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${site.url}/writing/${post.slug}/`,
    author: { "@type": "Person", name: profile.name, url: `${site.url}/` },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header is-scrolled">
        <nav className="container nav" aria-label="Main">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <span className="brand-name">{profile.name}</span>
          </Link>
          <div className="nav-actions">
            <Link href="/#writing" className="btn btn-ghost btn-sm">
              All writing
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="main" className="post">
        <article className="container post-wrap">
          <header className="post-head">
            <p className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              {readingTime(post)} min read
            </p>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-summary">{post.summary}</p>
            <ul className="tags tags-sm" aria-label="Topics">
              {post.tags.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </header>

          <PostBody blocks={post.body} />

          <footer className="post-foot">
            <p>
              Written by {profile.name}. Questions or corrections?{" "}
              <a href={`mailto:${profile.email}`}>Email me</a>.
            </p>
            {others.length > 0 && (
              <nav aria-label="More writing" className="post-more">
                <p className="post-more-label">More writing</p>
                <ul>
                  {others.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/writing/${p.slug}/`} className="text-link">
                        {p.title} <ArrowIcon />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </footer>
        </article>
      </main>
      <Footer />
      <Effects />
    </>
  );
}
