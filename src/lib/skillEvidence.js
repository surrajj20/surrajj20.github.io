import { experience } from "@/data/career";
import { bio } from "@/data/profile";
import { androidProjects, webProjects } from "@/data/projects";

/** Finds the experience bullets and projects that mention each skill, from the site's own content. */
export function buildSkillEvidence(skills) {
  const projects = [...webProjects, ...androidProjects];

  return Object.fromEntries(
    skills.map(({ name, match }) => {
      const work = experience.flatMap((job) =>
        job.details
          .filter((detail) => match.test(detail))
          .map((text) => ({ where: job.title.replace(/ \(.*\)$/, ""), role: job.subtitle, text })),
      );
      const usedIn = projects
        .filter(({ tags }) => tags.some((tag) => match.test(tag)))
        .map(({ title }) => title);
      // Skills only named in the summary quote the sentence that mentions them.
      const summary =
        work.length || usedIn.length
          ? undefined
          : bio.flatMap((text) => text.split(/(?<=\.) (?=[A-Z])|; /)).find((text) => match.test(text));
      return [name, { work, projects: usedIn, summary }];
    }),
  );
}
