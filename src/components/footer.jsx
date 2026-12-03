import { personalData } from "@/utils/data/personal-data";
import { track } from "@vercel/analytics";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaStackOverflow } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="footer-top">
          <div className="footer-identity">
            <span className="footer-wordmark">{personalData.name}</span>
            <p>{personalData.designation}</p>
          </div>

          <div className="footer-socials" aria-label="Social and contact links">
            {personalData.github && personalData.github !== "#" && (
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                onClick={() => track("github_click", { location: "footer" })}
              >
                <BsGithub size={16} aria-hidden="true" />
              </a>
            )}
            {personalData.linkedIn && personalData.linkedIn !== "#" && (
              <a
                href={personalData.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                onClick={() => track("linkedin_click", { location: "footer" })}
              >
                <BsLinkedin size={16} aria-hidden="true" />
              </a>
            )}
            {personalData.stackOverflow && personalData.stackOverflow !== "#" && (
              <a
                href={personalData.stackOverflow}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stack Overflow profile"
              >
                <FaStackOverflow size={16} aria-hidden="true" />
              </a>
            )}
            {personalData.email && (
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Send email"
                onClick={() => track("email_click", { location: "footer" })}
              >
                <FiMail size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {personalData.name}
          </span>
          <nav aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
