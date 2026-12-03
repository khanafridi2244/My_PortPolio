import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiPostgresql,
  SiPrisma,
  SiGit,
  SiGithub,
  SiUbuntu,
  SiCanva,
  SiFigma,
  SiWordpress,
  SiMarkdown,
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiOpencv,
  SiNumpy,
} from "react-icons/si";
import {
  FaServer,
  FaLock,
  FaCode,
  FaShieldAlt,
  FaCogs,
  FaMicrosoft,
  FaCalculator,
} from "react-icons/fa";
import { skillCategories } from "@/utils/data/skills";

const skillIcons = {
  // Frontend
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss3, color: "#1572B6" },
  JavaScript: { icon: SiJavascript, color: "#D9A914" },
  React: { icon: SiReact, color: "#087EA4" },
  Tailwind: { icon: SiTailwindcss, color: "#06B6D4" },

  // Backend
  "node Js": { icon: SiNodedotjs, color: "#339933" },
  Express: { icon: SiExpress, color: "#20262B" },
  "REST APIs": { icon: FaServer, color: "#4F654F" },
  "JWT Authentication": { icon: FaShieldAlt, color: "#20262B" },
  bcrypt: { icon: FaLock, color: "#D97706" },
  "MVC Architecture": { icon: FaCogs, color: "#4F654F" },
  Middleware: { icon: FaServer, color: "#0891B2" },

  // Databases
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  Mongoose: { icon: SiMongoose, color: "#880000" },
  PostgreSQL: { icon: SiPostgresql, color: "#336791" },
  "Prisma ORM": { icon: SiPrisma, color: "#2D3748" },

  // Tools & Platforms
  Git: { icon: SiGit, color: "#F05032" },
  github: { icon: SiGithub, color: "#20262B" },
  Ubuntu: { icon: SiUbuntu, color: "#E95420" },
  canva: { icon: SiCanva, color: "#00C4CC" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
  wordpress: { icon: SiWordpress, color: "#21759B" },
  "VS Code": { icon: FaCode, color: "#007ACC" },
  markdown: { icon: SiMarkdown, color: "#20262B" },
  "microsoft office": { icon: FaMicrosoft, color: "#D83B01" },

  // AI / Machine Learning
  Python: { icon: SiPython, color: "#3776AB" },
  PyTorch: { icon: SiPytorch, color: "#EE4C2C" },
  TensorFlow: { icon: SiTensorflow, color: "#FF6F00" },
  Matlab: { icon: FaCalculator, color: "#0076A8" },
  openCV: { icon: SiOpencv, color: "#5C3EE8" },
  numpy: { icon: SiNumpy, color: "#4D77C5" },
};

function SkillCard({ skill, emphasis = false }) {
  const skillData = skillIcons[skill];
  const Icon = skillData?.icon;
  const iconColor = skillData?.color || "#4f654f";

  return (
    <li
      className={`two-block-skill-card ${
        emphasis ? "two-block-skill-card-emphasis" : ""
      }`}
    >
      <span className="two-block-skill-icon" aria-hidden="true">
        {Icon ? (
          <Icon size={25} color={iconColor} />
        ) : (
          <span
            style={{
              fontWeight: 700,
              fontSize: "14px",
              color: "#4f654f",
            }}
          >
            {skill.charAt(0).toUpperCase()}
          </span>
        )}
      </span>
      <span>{skill}</span>
    </li>
  );
}

function Skills() {
  const coreTitles = new Set(["Frontend", "Backend", "Databases"]);
  const coreCategories = skillCategories.filter((cat) =>
    coreTitles.has(cat.title)
  );
  const otherCategories = skillCategories.filter(
    (cat) => !coreTitles.has(cat.title)
  );

  return (
    <section className="section skills-section two-block-skills-section" id="skills">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              TECHNICAL TOOLKIT
            </p>
            <h2>
              Technologies &amp; <em>skills.</em>
            </h2>
          </div>
          <p className="section-aside">
            Core full-stack web technologies, databases, developer tools, and
            machine learning frameworks used across my projects.
          </p>
        </div>

        <div className="skills-blocks-stack">
          {/* Core Specialization Block */}
          <div className="skills-content-block skills-core-block">
            <h3 className="skills-block-title">Core Specialization</h3>
            <div className="skills-core-groups">
              {coreCategories.map((category) => (
                <div className="skills-core-group" key={category.title}>
                  <h4>{category.title}</h4>
                  <ul className="two-block-skill-grid">
                    {category.skills.map((skill) => (
                      <SkillCard key={skill} skill={skill} emphasis />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Other Technologies & AI/ML Block */}
          <div className="skills-content-block skills-other-block">
            <h3 className="skills-block-title">
              Tools, Platforms &amp; AI / ML
            </h3>
            <div className="skills-core-groups">
              {otherCategories.map((category) => (
                <div className="skills-core-group" key={category.title}>
                  <h4>{category.title}</h4>
                  <ul className="two-block-skill-grid">
                    {category.skills.map((skill) => (
                      <SkillCard key={skill} skill={skill} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
