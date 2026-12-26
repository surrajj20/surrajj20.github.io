import Link from "next/link";
import ProjectShowcase from "./ProjectShowcase";

export default function Projects() {
  return (
    <section id="projects" className="section section-feature" aria-labelledby="projects-title">
      <div className="container">
        <h2 className="visually-hidden" id="projects-title">
          Projects
        </h2>
        <ProjectShowcase />
        <div className="section-cta" data-reveal>
          <Link className="btn btn-dark ripple" href="/projects">
            All web projects <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <Link className="btn btn-secondary ripple" href="/android">
            Android projects <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
