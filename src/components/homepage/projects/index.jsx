import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";

const Projects = () => {
  return (
    <section className="section section-wrap" id="projects">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            FEATURED WORK
          </p>
          <h2>
            Selected <em>projects.</em>
          </h2>
        </div>
        <p className="section-aside">
          Full-stack web applications, RESTful backend architectures, and
          AI-powered systems built with modern technologies.
        </p>
      </div>

      <div className="projects-grid-wrap">
        {projectsData.map((project, index) => (
          <ProjectCard
            project={project}
            index={index}
            key={project.id ?? index}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
