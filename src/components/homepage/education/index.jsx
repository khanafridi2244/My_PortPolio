import { educations } from "@/utils/data/educations";
import { FiBookOpen } from "react-icons/fi";

function Education() {
  return (
    <section className="section section-muted" id="education">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              ACADEMIC BACKGROUND
            </p>
            <h2>
              Education &amp; <em>academics.</em>
            </h2>
          </div>
          <p className="section-aside">
            Academic foundation in Computer Software Engineering and
            pre-engineering studies.
          </p>
        </div>

        <div className="editorial-timeline">
          {educations.map((edu) => {
            const scoreLabel = edu.cgpa
              ? `CGPA: ${edu.cgpa}`
              : edu.percentage
              ? edu.percentage.toLowerCase().includes("cgpa")
                ? edu.percentage.replace(/[[\]]/g, "")
                : `Percentage: ${edu.percentage}`
              : null;

            return (
              <div className="timeline-item" key={edu.id}>
                <span className="timeline-node" aria-hidden="true" />
                <article className="editorial-card">
                  <div className="editorial-card-header">
                    <span className="project-category">{edu.duration}</span>
                    <FiBookOpen
                      size={16}
                      style={{ color: "var(--sage)" }}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{edu.title}</h3>
                  <p>{edu.institution}</p>

                  {scoreLabel && (
                    <span className="education-score-badge">{scoreLabel}</span>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Education;
