import Nav from "@/components/Nav";
import Effects from "@/components/Effects";
import { education, profile, site, skills, socials } from "@/data/content";
import {
  Hero,
  TechMarquee,
  About,
  Skills,
  Projects,
  Writing,
  Experience,
  Education,
  Contact,
  Footer,
} from "@/components/Sections";

/** Structured data so search engines understand the page is about you. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${site.url}/`,
  jobTitle: profile.headline,
  description: site.description,
  email: `mailto:${profile.email}`,
  ...(profile.photo ? { image: `${site.url}${profile.photo}` } : {}),
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
  knowsAbout: skills.flatMap((g) => g.items.map((t) => t.name)),
  sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Writing />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
