import Nav from "@/components/Nav";
import Effects from "@/components/Effects";
import {
  Hero,
  TechMarquee,
  About,
  Skills,
  Projects,
  Experience,
  Education,
  Contact,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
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
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
