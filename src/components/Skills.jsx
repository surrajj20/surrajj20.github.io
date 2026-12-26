import { proficiency, technicalSkills } from "@/data/skills";
import { buildSkillEvidence } from "@/lib/skillEvidence";
import SectionHeading from "./SectionHeading";
import SkillExplorer from "./SkillExplorer";

export default function Skills() {
  return (
    <section id="skills" className="section section-white" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" eyebrow="Toolbox" title="Technical Skills">
          Pick a skill to see where I have used it.
        </SectionHeading>

        <SkillExplorer evidence={buildSkillEvidence(technicalSkills)} />

        <div className="proficiency card" data-reveal>
          <h3 className="kicker">Proficiency</h3>
          <ul className="proficiency-list">
            {proficiency.map(({ name, level, icon: Icon }) => (
              <li key={name} style={{ "--skill-level": `${level}%` }}>
                <p className="proficiency-label">
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                  <strong>{level}%</strong>
                </p>
                <div
                  className="skill-track"
                  role="meter"
                  aria-label={name}
                  aria-valuenow={level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="skill-fill" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
