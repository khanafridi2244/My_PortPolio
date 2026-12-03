import { experiences } from "@/utils/data/experience";
import { FiBriefcase } from "react-icons/fi";

function Experience() {
  return (
    <section className="section section-wrap" id="experience">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            WORK HISTORY
          </p>
          <h2>
            Professional <em>experience.</em>
          </h2>
        </div>
        <p className="section-aside">
          Hands-on industry and freelance software engineering roles focused on
          frontend interfaces and full-stack MERN delivery.
        </p>
      </div>

      <div className="editorial-timeline">
        {experiences.map((item) => {
          const isCurrent =
            item.current ||
            item.duration?.toLowerCase().includes("present");

          return (
            <div
              className={`timeline-item ${isCurrent ? "is-current" : ""}`}
              key={item.id}
            >
              <span className="timeline-node" aria-hidden="true" />
              <article
                className={`editorial-card ${
                  isCurrent ? "editorial-card-current" : ""
                }`}
              >
                <div className="editorial-card-header">
                  <div className="experience-meta-row">
                    <span className="project-category">
                      {item.duration?.replace(/[()]/g, "")}
                    </span>
                    {isCurrent && (
                      <span className="present-badge">
                        <span className="present-dot" aria-hidden="true" />
                        Present
                      </span>
                    )}
                  </div>
                  <FiBriefcase
                    size={16}
                    style={{ color: "var(--sage)" }}
                    aria-hidden="true"
                  />
                </div>

                <h3>{item.title}</h3>
                <p className="experience-company">
                  {item.company}
                  {item.type ? ` · ${item.type}` : ""}
                </p>

                {item.description && (
                  <p className="experience-description">{item.description}</p>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;
