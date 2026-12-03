import { personalData } from "@/utils/data/personal-data";
import { track } from "@vercel/analytics";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaStackOverflow } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import ContactForm from "./contact-form";

function ContactSection() {
  const socialProfiles = [
    {
      label: "GitHub",
      href: personalData.github,
      icon: BsGithub,
      eventName: "github_click",
    },
    {
      label: "LinkedIn",
      href: personalData.linkedIn,
      icon: BsLinkedin,
      eventName: "linkedin_click",
    },
    {
      label: "Stack Overflow",
      href: personalData.stackOverflow,
      icon: FaStackOverflow,
    },
    { label: "Facebook", href: personalData.facebook, icon: FaFacebook },
  ].filter((item) => item.href && item.href !== "#");

  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap">
        <div className="contact-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            PROFESSIONAL NETWORK
          </p>
          <h2>
            Let’s <em>connect.</em>
          </h2>
          <p>
            Open to frontend and MERN stack engineering roles, freelance
            collaborations, and technical discussions.
          </p>
        </div>

        <div className="contact-content">
          {/* Left: Direct Contact & Social Links */}
          <div className="contact-links" aria-label="Contact and social links">
            {personalData.email && (
              <a
                href={`mailto:${personalData.email}`}
                className="contact-info-card"
                onClick={() => track("email_click", { location: "contact" })}
              >
                <FiMail size={18} aria-hidden="true" />
                <div>
                  <small>Email</small>
                  <span>{personalData.email}</span>
                </div>
              </a>
            )}

            {personalData.phone && (
              <a
                href={`tel:${personalData.phone}`}
                className="contact-info-card"
              >
                <FiPhone size={18} aria-hidden="true" />
                <div>
                  <small>Phone</small>
                  <span>{personalData.phone}</span>
                </div>
              </a>
            )}

            {personalData.address && (
              <div className="contact-info-card">
                <FiMapPin size={18} aria-hidden="true" />
                <div>
                  <small>Location</small>
                  <span>{personalData.address}</span>
                </div>
              </div>
            )}

            {socialProfiles.length > 0 && (
              <div className="contact-social-links" aria-label="Social profiles">
                {socialProfiles.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      className="contact-social-button"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={
                        item.eventName
                          ? () => track(item.eventName, { location: "contact" })
                          : undefined
                      }
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{item.label}</span>
                      <FiArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Working EmailJS Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
