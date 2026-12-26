"use client";

import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { experience } from "@/data/career";
import { technicalSkills } from "@/data/skills";
import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";

const roles = experience.map((role) => ({
  ...role,
  skills: technicalSkills.filter(({ match }) => role.details.some((detail) => match.test(detail))),
}));

/** Result tiles and skill chips both highlight the bullets that match them. */
function RoleDetails({ role }) {
  const { title, href, highlights = [], skills, details } = role;
  const [picked, setPicked] = useState(null);
  const points = useRef(null);

  // On small screens the highlighted bullet can be off screen; "nearest" does nothing when it is visible.
  useEffect(() => {
    if (picked) points.current.querySelector("[data-match]")?.scrollIntoView({ block: "nearest" });
  }, [picked]);

  const toggle = (item) => setPicked(item === picked ? null : item);
  const matches = picked ? details.filter((detail) => picked.match.test(detail)).length : 0;
  const company = title.replace(/ (\(.*\)|Technologies.*)$/, "");

  return (
    <div className="role-details">
      {highlights.length > 0 && (
        <div className="role-results" role="group" aria-label="Key results">
          {highlights.map((item) => (
            <button
              key={item.label}
              type="button"
              className="role-result"
              aria-pressed={item === picked}
              onClick={() => toggle(item)}
            >
              <span className="role-result-value">{item.value}</span>
              <span className="role-result-label">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      <div className="role-skills" role="group" aria-label="Skills used">
        {skills.map((skill) => {
          const { name, icon: Icon } = skill;
          return (
            <button
              key={name}
              type="button"
              className="role-skill"
              aria-pressed={skill === picked}
              onClick={() => toggle(skill)}
            >
              <Icon aria-hidden="true" />
              {name}
            </button>
          );
        })}
      </div>

      <p className="role-hint" role="status">
        {picked
          ? `${picked.label ?? picked.name}: ${matches} of ${details.length} points highlighted`
          : `Pick a ${highlights.length ? "result or skill" : "skill"} to highlight the work behind it.`}
      </p>

      <ul className="timeline-details role-points" ref={points} data-filtered={picked ? "" : undefined}>
        {details.map((detail) => (
          <li key={detail} data-match={picked?.match.test(detail) ? "" : undefined}>
            {detail}
          </li>
        ))}
      </ul>

      <ExternalLink className="role-link" href={href}>
        Visit {company} <span aria-hidden="true">→</span>
      </ExternalLink>
    </div>
  );
}

export default function Experience() {
  const [open, setOpen] = useState(() => roles.map((_, index) => index === 0));
  const allOpen = open.every(Boolean);

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <div className="experience-head">
          <SectionHeading id="experience-title" eyebrow="Career" title="Work Experience" />
          <button type="button" className="role-toggle-all" onClick={() => setOpen(roles.map(() => !allOpen))}>
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <ol className="role-list">
          {roles.map((role, index) => {
            const { title, subtitle, duration, location, icon: Icon } = role;
            const panelId = `role-${index}`;
            return (
              <li className="role" key={subtitle} data-open={open[index]} data-reveal>
                <span className="role-marker" aria-hidden="true">
                  <Icon />
                </span>
                <div className="role-card card">
                  <h3>
                    <button
                      type="button"
                      className="role-header"
                      aria-expanded={open[index]}
                      aria-controls={panelId}
                      onClick={() => setOpen(open.map((value, i) => (i === index ? !value : value)))}
                    >
                      <span className="role-heading">
                        <span className="role-name">{subtitle}</span>
                        <span className="role-company">{title}</span>
                      </span>
                      <span className="role-when">
                        {duration}
                        {location && <span>{location}</span>}
                      </span>
                      <FaChevronDown className="role-chevron" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="role-panel" id={panelId}>
                    <div className="role-panel-inner">
                      <RoleDetails role={role} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
