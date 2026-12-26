"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaCheck, FaEye, FaEyeSlash, FaGithub } from "react-icons/fa6";
import { GITHUB_USERNAME } from "@/data/profile";
import { webProjects } from "@/data/projects";
import ExternalLink from "./ExternalLink";
import RepoStats from "./RepoStats";

const featured = webProjects.filter((project) => project.featured);
const count = featured.length;
const repoUrl = ({ repo }) => `https://github.com/${GITHUB_USERNAME}/${repo}`;

// "Github Finder" becomes "Github" plus a highlighted "Finder"; single words are highlighted whole.
function ProjectTitle({ title }) {
  const words = title.split(" ");
  const highlighted = words.length > 1 ? words.slice(1).join(" ") : title;
  return (
    <>
      {words.length > 1 && `${words[0]} `}
      <span className="project-highlight">{highlighted}</span>.
    </>
  );
}

function ProjectCopy({ project }) {
  return (
    <>
      <span className="project-pill">
        <span className="project-pill-dot" aria-hidden="true" />
        Featured project
      </span>
      <h3 className="project-title">
        <ProjectTitle title={project.title} />
      </h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-checklist">
        {project.tags.map((tag) => (
          <li key={tag}>
            <span className="project-check">
              <FaCheck aria-hidden="true" />
            </span>
            {tag}
          </li>
        ))}
      </ul>
      <div className="project-links">
        {project.demo && (
          <ExternalLink className="btn project-btn ripple" href={project.demo}>
            Live demo <span className="btn-arrow" aria-hidden="true">→</span>
          </ExternalLink>
        )}
        <ExternalLink className="text-link project-source" href={repoUrl(project)}>
          <FaGithub aria-hidden="true" /> View source <span aria-hidden="true">→</span>
        </ExternalLink>
      </div>
      <RepoStats repo={project.repo} />
    </>
  );
}

/** A browser window whose cover slides away to show the project's screenshot. */
function ProjectWindow({ project, front, peeking, onPeek }) {
  const { icon: Icon, title, tags, image } = project;
  return (
    <div className="project-window" inert={!front} data-peeking={peeking}>
      <div className="project-window-bar">
        <span />
        <span />
        <span />
        <p>{new URL(project.demo ?? repoUrl(project)).host}</p>
        <button type="button" className="project-peek" onClick={onPeek}>
          {peeking ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
          {peeking ? "Hide" : "Preview"}
          <span className="visually-hidden"> {title} screenshot</span>
        </button>
      </div>
      <div className="project-window-body">
        <Image className="project-window-shot" src={image} alt={peeking ? `Screenshot of ${title}` : ""} />
        <div className="project-window-cover" aria-hidden="true">
          <span className="project-window-icon">
            <Icon />
          </span>
          <p className="project-window-title">{title}</p>
          <div className="project-window-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const [peeking, setPeeking] = useState(false);
  const tabs = useRef(null);
  const deck = useRef(null);

  const show = (index) => {
    setActive((index + count) % count);
    setPeeking(false);
  };

  const onTabKey = (event) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(next);
    tabs.current.children[(next + count) % count].focus();
  };

  // The deck leans towards the mouse; the CSS reads these as -0.5 to 0.5.
  const tilt = (x, y) => {
    deck.current.style.setProperty("--tilt-x", x);
    deck.current.style.setProperty("--tilt-y", y);
  };
  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = deck.current.getBoundingClientRect();
    tilt((event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
  };

  return (
    <div className="showcase" data-reveal>
      <div className="showcase-tabs" role="tablist" aria-label="Featured projects" ref={tabs} onKeyDown={onTabKey}>
        {featured.map(({ title, icon: Icon }, index) => (
          <button
            key={title}
            type="button"
            role="tab"
            id={`project-tab-${index}`}
            className="showcase-tab"
            aria-selected={index === active}
            aria-controls={`project-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => show(index)}
          >
            <Icon aria-hidden="true" />
            <span>{title}</span>
          </button>
        ))}
      </div>

      <div className="showcase-stage">
        <div className="showcase-panels">
          {featured.map((project, index) => (
            <div
              key={project.title}
              className="showcase-panel"
              role="tabpanel"
              id={`project-panel-${index}`}
              aria-labelledby={`project-tab-${index}`}
              data-active={index === active}
            >
              <ProjectCopy project={project} />
            </div>
          ))}
        </div>

        <div className="showcase-visual">
          <div className="showcase-deck" ref={deck} onPointerMove={onPointerMove} onPointerLeave={() => tilt(0, 0)}>
            {featured.map((project, index) => {
              const place = (index - active + count) % count;
              return (
                // Clicking a window behind is a mouse shortcut for its tab.
                <div
                  key={project.title}
                  className="showcase-card"
                  data-place={place}
                  onClick={place === 0 ? undefined : () => show(index)}
                >
                  <ProjectWindow
                    project={project}
                    front={place === 0}
                    peeking={place === 0 && peeking}
                    onPeek={() => setPeeking(!peeking)}
                  />
                </div>
              );
            })}
          </div>
          <div className="showcase-nav">
            <button type="button" aria-label="Previous project" onClick={() => show(active - 1)}>
              <FaArrowLeft aria-hidden="true" />
            </button>
            <span>
              {active + 1} / {count}
            </span>
            <button type="button" aria-label="Next project" onClick={() => show(active + 1)}>
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
