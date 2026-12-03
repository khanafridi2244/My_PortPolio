import { personalData } from "@/utils/data/personal-data";
import { track } from "@vercel/analytics";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaStackOverflow } from "react-icons/fa";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiDownload,
} from "react-icons/fi";

function HeroSection() {
  const nameParts = (personalData.name || "Sikandar Afridi").trim().split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  const socialLinks = [
    {
      label: "GitHub Profile",
      href: personalData.github,
      icon: BsGithub,
      eventName: "github_click",
    },
    {
      label: "LinkedIn Profile",
      href: personalData.linkedIn,
      icon: BsLinkedin,
      eventName: "linkedin_click",
    },
    {
      label: "Stack Overflow",
      href: personalData.stackOverflow,
      icon: FaStackOverflow,
    },
    {
      label: "Facebook",
      href: personalData.facebook,
      icon: FaFacebook,
    },
  ].filter((item) => item.href && item.href !== "#");

  return (
    <section className="hero section-wrap" id="home">
      {/* Left Column: Editorial Intro */}
      <div className="hero-copy">
        <p className="eyebrow">
          B.SC. COMPUTER SOFTWARE ENGINEERING · PESHAWAR, PAKISTAN
        </p>

        <p className="hero-greeting">Hello, I’m</p>

        <h1>
          {firstName}
          {lastName ? (
            <>
              <br />
              <em>{lastName}</em>
            </>
          ) : null}
        </h1>

        <p className="hero-role">{personalData.designation}</p>

        <p className="hero-intro">{personalData.description}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            <span>View Projects</span>
            <FiArrowDownRight size={16} aria-hidden="true" />
          </a>

          {personalData.resume && personalData.resume !== "#" && (
            <a
              className="button button-light"
              href={personalData.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("resume_download", { location: "hero" })}
            >
              <span>Get Resume</span>
              <FiDownload size={15} aria-hidden="true" />
            </a>
          )}

          <a className="button button-light" href="#contact">
            <span>Contact Me</span>
          </a>
        </div>

        {socialLinks.length > 0 && (
          <div className="hero-social">
            <div className="hero-social-links">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-link-btn"
                    onClick={
                      item.eventName
                        ? () => track(item.eventName, { location: "hero" })
                        : undefined
                    }
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{item.label}</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Portrait Visual */}
      <div className="hero-visual">
        <div className="portrait-backdrop" aria-hidden="true" />
        <div className="portrait-frame">
          <img
            src="/hero-profile.png"
            alt={`Portrait of ${personalData.name}`}
            className="hero-portrait-image"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
