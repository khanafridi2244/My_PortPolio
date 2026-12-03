import { personalData } from "@/utils/data/personal-data";

function AboutSection() {
  const sentences = (personalData.description || "")
    .split(/(?<=\.)\s+/)
    .filter(Boolean);

  const leadParagraph = sentences.slice(0, 2).join(" ");
  const secondaryParagraph = sentences.slice(2).join(" ");

  return (
    <section className="section section-wrap about-section" id="about">
      <div className="about-grid">
        {/* Left: Rounded Portrait Frame */}
        <figure className="about-photo-frame">
          <img
            src={personalData.profile}
            alt={`Portrait of ${personalData.name}`}
            loading="lazy"
            className="about-photo"
          />
        </figure>

        {/* Right: Editorial Story */}
        <div className="about-copy">
          <div className="about-title">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              ABOUT ME
            </p>
            <h2>
              Building scalable
              <br />
              <em>web experiences.</em>
            </h2>
          </div>

          <div className="about-story">
            {leadParagraph && <p className="lead-copy">{leadParagraph}</p>}
            {secondaryParagraph && <p>{secondaryParagraph}</p>}
          </div>

          <div className="about-meta-grid">
            <div className="about-meta-item">
              <span>Role</span>
              <strong>MERN Stack Developer</strong>
            </div>
            <div className="about-meta-item">
              <span>Location</span>
              <strong>{personalData.address}</strong>
            </div>
            <div className="about-meta-item">
              <span>Email</span>
              <strong>{personalData.email}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
