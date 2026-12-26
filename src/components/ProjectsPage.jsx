import Image from "next/image";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { GITHUB_USERNAME } from "@/data/profile";
import ExternalLink from "./ExternalLink";
import PageHeader from "./PageHeader";
import RepoStats from "./RepoStats";

function ProjectCard({ project, index }) {
  const repoUrl = `https://github.com/${GITHUB_USERNAME}/${project.repo}`;
  return (
    <article className="project-card card card-interactive" data-reveal style={{ "--reveal-index": index % 3 }}>
      <Image
        className="project-card-image"
        src={project.image}
        alt={`Screenshot of ${project.title}`}
      />
      <div className="project-card-body">
        <h2 className="project-card-title">{project.title}</h2>
        <p className="project-card-description">{project.description}</p>
        <ul className="chip-list">
          {project.tags.map((tag) => (
            <li className="chip" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
        <div className="project-card-footer">
          <RepoStats repo={project.repo} />
          <div className="project-card-links">
            <ExternalLink href={repoUrl} aria-label={`${project.title} source on GitHub`}>
              <FaGithub aria-hidden="true" /> Source
            </ExternalLink>
            {project.demo && (
              <ExternalLink href={project.demo} aria-label={`${project.title} live demo`}>
                <FaArrowUpRightFromSquare aria-hidden="true" /> Demo
              </ExternalLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Layout shared by the web and Android project pages. */
export default function ProjectsPage({ eyebrow, title, technologies, projects, children }) {
  return (
    <section className="section page-section">
      <div className="container">
        <PageHeader eyebrow={eyebrow} title={title}>
          {children}
          <ul className="chip-list" aria-label="Technologies">
            {technologies.map((name) => (
              <li className="chip" key={name}>
                {name}
              </li>
            ))}
          </ul>
        </PageHeader>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
