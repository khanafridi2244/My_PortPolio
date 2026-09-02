// @flow strict

import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import ThemeToggle from "@/components/theme-toggle";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [activeHref, setActiveHref] = useState("#");

  useEffect(() => {
    const sectionIds = navLinks
      .map((link) => link.href)
      .filter((href) => href !== "#");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-40% 0px -55% 0px",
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

  const name = personalData?.name || "Your Name";

  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  return (
    <nav className="fixed left-0 right-0 top-4 z-[9999] px-4">
      <div
        className="
          mx-auto
          flex
          max-w-7xl
          items-center
          justify-between
          gap-4
          rounded-full
          border
          border-slate-200
          bg-white/95
          px-4
          py-2.5
          shadow-[0_0_40px_rgba(0,0,0,0.15)]
          backdrop-blur
          transition-all
          duration-300

          dark:border-white/10
          dark:bg-[#0b0b10]/90
          dark:shadow-[0_0_40px_rgba(0,0,0,0.5)]
        "
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 no-underline hover:no-underline"
        >
          {/* Animated Logo Dot */}
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span
              className="
                absolute
                inline-flex
                h-full
                w-full
                animate-ping
                rounded-full
                bg-cyan-400
                opacity-30
              "
            />

            <span
              className="
                relative
                inline-flex
                h-3
                w-3
                rounded-full
                bg-cyan-400
                shadow-[0_0_12px_3px_rgba(34,211,238,0.8)]
              "
            />
          </span>

          {/* Name */}
          <span
            className="
              text-lg
              font-semibold
              tracking-wide
              text-slate-900
              dark:text-white
            "
          >
            {firstName}
            {lastName && " "}

            <span className="text-cyan-500 dark:text-cyan-400">
              {lastName}
            </span>

            <span className="text-cyan-500 dark:text-cyan-400">
              .
            </span>
          </span>
        </a>

        {/* Navigation Links */}
        <ul
          className="
            hidden
            items-center
            gap-1
            rounded-full
            bg-slate-100
            p-1
            text-sm
            transition-colors
            duration-300

            lg:flex
            dark:bg-white/[0.03]
          "
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`
                    block
                    whitespace-nowrap
                    rounded-full
                    px-4
                    py-2
                    no-underline
                    outline-none
                    transition-all
                    duration-300
                    hover:no-underline

                    ${
                      isActive
                        ? `
                          bg-slate-200
                          text-slate-900
                          ring-1
                          ring-cyan-400/40
                          dark:bg-white/10
                          dark:text-white
                        `
                        : `
                          text-slate-600
                          hover:text-slate-900
                          dark:text-slate-300
                          dark:hover:text-white
                        `
                    }
                  `}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;