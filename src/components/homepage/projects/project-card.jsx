import { BsGithub } from "react-icons/bs";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";

function ProjectCard({ project, index = 0 }) {
  const { name, description, tools, role, link, code, demo, image } = project;
  const projectNumber = String(index + 1).padStart(2, "0");
  const liveUrl = link || demo;
  const toneClass =
    index % 3 === 1 ? "tone-1" : index % 3 === 2 ? "tone-2" : "";

  return (
    <article className="project-card">
      <div className={`project-preview ${toneClass}`}>
        <div className="preview-top">
          <span>PROJECT {projectNumber}</span>
          {role && <span className="status-label">{role}</span>}
        </div>

        <div className="preview-art-image">
          <img
            src={image || "/png/placeholder.png"}
            alt={`Screenshot of ${name}`}
            loading="lazy"
            className="project-screenshot"
          />
        </div>
      </div>

      <div className="project-info">
        <h3>{name}</h3>
        <p>{description}</p>

        <div className="project-bottom">
          {tools?.length > 0 && (
            <div className="project-tags">
              {tools.map((tool, i) => (
                <span key={`${tool}-${i}`}>{tool}</span>
              ))}
            </div>
          )}

          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {liveUrl && (
              <a
                className="profile-link-btn project-repo"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo of ${name}`}
              >
                <span>Live Demo</span>
                <FiExternalLink size={12} aria-hidden="true" />
              </a>
            )}

            {code && (
              <a
                className="profile-link-btn project-repo"
                href={code}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${name} repository on GitHub`}
              >
                <span>View repository</span>
                <BsGithub size={13} aria-hidden="true" />
                <FiArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
