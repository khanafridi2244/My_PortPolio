import { useEffect, useState } from "react";
import {
  FiHome,
  FiUser,
  FiCode,
  FiFolder,
  FiBriefcase,
  FiBookOpen,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";

const navLinks = [
  { label: "Home", href: "#home", icon: FiHome },
  { label: "About", href: "#about", icon: FiUser },
  { label: "Skills", href: "#skills", icon: FiCode },
  { label: "Projects", href: "#projects", icon: FiFolder },
  { label: "Experience", href: "#experience", icon: FiBriefcase },
  { label: "Education", href: "#education", icon: FiBookOpen },
  { label: "Contact", href: "#contact", icon: FiMail },
];

const mobilePrimaryLinks = [
  { label: "Home", href: "#home", icon: FiHome },
  { label: "Projects", href: "#projects", icon: FiFolder },
  { label: "Experience", href: "#experience", icon: FiBriefcase },
  { label: "Contact", href: "#contact", icon: FiMail },
];

const mobileMoreLinks = [
  { label: "About", href: "#about", icon: FiUser },
  { label: "Skills", href: "#skills", icon: FiCode },
  { label: "Education", href: "#education", icon: FiBookOpen },
];

function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sectionIds.forEach((href) => {
      const element = document.querySelector(href);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const desktopActiveIndex = Math.max(
    0,
    navLinks.findIndex((link) => link.href === activeHref)
  );

  const mobilePrimaryIndex = mobilePrimaryLinks.findIndex(
    (link) => link.href === activeHref
  );
  const isMoreActive = mobileMoreLinks.some((link) => link.href === activeHref);
  const mobileActiveIndex =
    mobilePrimaryIndex >= 0 ? mobilePrimaryIndex : isMoreActive ? 4 : 0;

  const handleLinkClick = (href) => {
    setActiveHref(href);
    setMoreOpen(false);
  };

  return (
    <header className="site-header floating-header">
      {/* Desktop Floating Glass Nav */}
      <nav
        className="glass-nav desktop-glass-nav"
        aria-label="Main navigation"
        style={{ "--active-index": desktopActiveIndex }}
      >
        <span className="glass-active-rail" aria-hidden="true" />
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeHref === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              onClick={() => handleLinkClick(link.href)}
            >
              <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{link.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Mobile Bottom Glass Dock */}
      <nav
        className="glass-nav mobile-glass-nav"
        aria-label="Mobile navigation"
        style={{ "--active-index": mobileActiveIndex }}
      >
        <span className="glass-active-rail" aria-hidden="true" />
        {mobilePrimaryLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeHref === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              onClick={() => handleLinkClick(link.href)}
            >
              <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              <span>{link.label}</span>
            </a>
          );
        })}

        <button
          type="button"
          className={moreOpen || isMoreActive ? "is-selected" : ""}
          aria-expanded={moreOpen}
          aria-controls="mobile-more-links"
          aria-label="Show more navigation links"
          onClick={() => setMoreOpen((prev) => !prev)}
        >
          {moreOpen ? (
            <FiX size={19} strokeWidth={2} aria-hidden="true" />
          ) : (
            <FiMenu size={19} strokeWidth={2} aria-hidden="true" />
          )}
          <span>More</span>
        </button>
      </nav>

      {/* Mobile More Popover */}
      <nav
        className="glass-nav mobile-more-nav"
        id="mobile-more-links"
        aria-label="More navigation links"
        hidden={!moreOpen}
      >
        {mobileMoreLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeHref === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              onClick={() => handleLinkClick(link.href)}
            >
              <Icon size={17} strokeWidth={2} aria-hidden="true" />
              <span>{link.label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}

export default Navbar;
