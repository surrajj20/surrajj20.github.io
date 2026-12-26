import About from "@/components/About";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import GitHub from "@/components/GitHub";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import { education } from "@/data/career";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Timeline
        id="education"
        className="section-white"
        eyebrow="Academics"
        title="Education"
        items={education}
      />
      <Projects />
      <GitHub />
      <Blog />
      <Contact />
    </>
  );
}
