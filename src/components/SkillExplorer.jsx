"use client";

import { Fragment, useState } from "react";
import { skillCategories, technicalSkills } from "@/data/skills";

const ALL = "All";
const MAX_WORK = 2;
const filters = [ALL, ...skillCategories];
const skillsIn = (category) =>
  category === ALL
    ? technicalSkills
    : technicalSkills.filter((skill) => skill.categories.includes(category));

const brand = (skill) => ({ "--brand": skill.color ?? "var(--color-text)" });

function SkillDetail({ skill, evidence }) {
  const { work, projects, summary } = evidence;
  const { icon: Icon, name, categories } = skill;
  const hiddenCount = work.length - MAX_WORK;

  return (
    <div className="skill-detail card" style={brand(skill)} aria-live="polite">
      {/* The key restarts the entrance animation for every newly picked skill. */}
      <div className="skill-detail-content" key={name}>
        <div className="skill-detail-head">
          <span className="skill-detail-icon">
            <Icon aria-hidden="true" />
          </span>
          <div>
            <p className="kicker">{categories.join(" · ")}</p>
            <h3>{name}</h3>
          </div>
        </div>

        {work.length > 0 && (
          <ul className="skill-detail-work">
            {work.slice(0, MAX_WORK).map(({ where, role, text }) => (
              <li key={text}>
                <p className="skill-detail-where">
                  {where} <span>{role}</span>
                </p>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        )}
        {hiddenCount > 0 && (
          <a className="skill-detail-more" href="#experience">
            {hiddenCount} more in Work Experience <span aria-hidden="true">→</span>
          </a>
        )}
        {projects.length > 0 && (
          <div className="skill-detail-projects">
            <p className="kicker">Projects</p>
            <ul className="chip-list">
              {projects.map((title) => (
                <li className="chip" key={title}>
                  {title}
                </li>
              ))}
            </ul>
          </div>
        )}
        {!work.length && !projects.length && (
          <p className="skill-detail-summary">
            {summary ?? `Part of my ${categories.join(" and ").replace(" Tools", "")} toolkit.`}
          </p>
        )}
      </div>
    </div>
  );
}

export default function SkillExplorer({ evidence }) {
  const [category, setCategory] = useState(ALL);
  const [selected, setSelected] = useState(technicalSkills[0]);
  const visible = skillsIn(category);

  const pickCategory = (next) => {
    setCategory(next);
    const options = skillsIn(next);
    if (!options.includes(selected)) setSelected(options[0]);
  };

  // Rendered twice, shown once: beside the tiles on wide screens, under the picked row on small ones.
  const detail = <SkillDetail skill={selected} evidence={evidence[selected.name]} />;

  return (
    <div className="skill-explorer" data-reveal>
      <div className="skill-filters" role="group" aria-label="Filter skills by category">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            className="skill-filter"
            aria-pressed={name === category}
            onClick={() => pickCategory(name)}
          >
            {name} <span>{skillsIn(name).length}</span>
          </button>
        ))}
      </div>

      <div className="skill-stage">
        {/* The key replays the staggered entrance when the filter changes. */}
        <ul className="skill-tiles" key={category} aria-label={`${category} skills`}>
          {visible.map((skill, index) => {
            const { name, icon: Icon } = skill;
            return (
              <Fragment key={name}>
                <li style={{ "--tile-index": index }}>
                  <button
                    type="button"
                    className="skill-tile"
                    style={brand(skill)}
                    aria-pressed={skill === selected}
                    onClick={() => setSelected(skill)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{name}</span>
                  </button>
                </li>
                {skill === selected && <li className="skill-inline">{detail}</li>}
              </Fragment>
            );
          })}
        </ul>
        <div className="skill-side">{detail}</div>
      </div>
    </div>
  );
}
