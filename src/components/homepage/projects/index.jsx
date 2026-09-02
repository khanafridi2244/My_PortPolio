// @flow strict

import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";

const Projects = () => {
  return (
    <div id="projects" className="relative z-50 my-12 lg:my-24">
      <div className="sticky top-10">
        {/* Background glow */}
        <div className="absolute -top-3 left-0 h-[80px] w-[80px] translate-x-1/2 rounded-full bg-violet-100 opacity-30 blur-3xl dark:bg-violet-500" />

        {/* Section Heading */}
        <div className="relative flex items-center justify-start">
          <span className="absolute left-0 w-fit rounded-md bg-slate-200 px-5 py-3 text-xl text-slate-900 dark:bg-[#1a1443] dark:text-white">
            PROJECTS
          </span>

          <span className="h-[2px] w-full bg-slate-200 dark:bg-[#1a1443]" />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="pt-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projectsData.map((project, index) => (
            <ProjectCard
              project={project}
              key={project.id ?? index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;