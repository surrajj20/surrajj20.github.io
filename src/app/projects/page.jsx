import ProjectsPage from "@/components/ProjectsPage";
import { webProjects, webTechnologies } from "@/data/projects";

export const metadata = {
  title: "Web Development Projects",
  description: "Web development projects by Suraj Sah, built with React.js, JavaScript, Node.js and more.",
};

export default function WebProjectsPage() {
  return (
    <ProjectsPage
      eyebrow="My Projects"
      title="Web Development"
      technologies={webTechnologies}
      projects={webProjects}
    >
      <p>
        Hi, I am Suraj Sah, a Full-stack Developer. My expertise lies in HTML/CSS, Bootstrap,
        JavaScript, jQuery, ReactJs and NodeJs. Check out my amazing projects below. They all are
        open-sourced and available on GitHub, feel free to make your contribution in them.
      </p>
    </ProjectsPage>
  );
}
