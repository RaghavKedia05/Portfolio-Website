import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { Hero, About, Skills, Projects, Experience, Education, Contact, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
