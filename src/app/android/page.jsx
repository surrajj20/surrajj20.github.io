import ProjectsPage from "@/components/ProjectsPage";
import { androidProjects, androidTechnologies } from "@/data/projects";

export const metadata = {
  title: "Android Development Projects",
  description: "Android apps built by Suraj Sah.",
};

export default function AndroidPage() {
  return (
    <ProjectsPage
      eyebrow="My Projects"
      title="Android Development"
      technologies={androidTechnologies}
      projects={androidProjects}
    />
  );
}
