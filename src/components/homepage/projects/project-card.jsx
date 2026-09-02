// @flow strict

import * as React from "react";
import { FiExternalLink } from "react-icons/fi";
import { getTechIcon } from "@/utils/tech-icon-map";

// Small circular tech badge.
function TechBadge({ tool }) {
  const match = getTechIcon(tool);

  return (
    <span className="group/badge relative flex">
      {/* Tooltip */}
      <span
        className="
          pointer-events-none
          absolute
          -top-9
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          rounded-lg
          bg-slate-800
          px-2.5
          py-1
          text-xs
          font-medium
          text-white
          opacity-0
          shadow-lg
          ring-1
          ring-slate-300
          transition-opacity
          duration-200
          group-hover/badge:opacity-100
          dark:bg-[#0b0b10]
          dark:ring-white/10
        "
      >
        {tool}

        <span
          className="
            absolute
            left-1/2
            top-full
            -translate-x-1/2
            border-4
            border-transparent
            border-t-slate-800
            dark:border-t-[#0b0b10]
          "
        />
      </span>

      {/* Icon */}
      {match ? (
        <span
          className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-slate-100
            shadow-md
            ring-1
            ring-slate-200
            transition-all
            duration-200
            group-hover/badge:scale-110
            group-hover/badge:bg-white
            group-hover/badge:ring-2
            group-hover/badge:ring-cyan-400
            dark:bg-white/10
            dark:ring-white/10
          "
        >
          {React.createElement(match.icon, {
            size: 16,
            color: match.color,
          })}
        </span>
      ) : (
        <span
          className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-cyan-400/10
            text-xs
            font-semibold
            text-cyan-500
            shadow-md
            ring-1
            ring-cyan-200
            transition-all
            duration-200
            group-hover/badge:scale-110
            dark:text-cyan-400
            dark:ring-white/10
          "
        >
          {tool?.charAt(0)?.toUpperCase()}
        </span>
      )}
    </span>
  );
}

// Derives a short badge label from the project's role field.
function getBadgeLabel(role) {
  if (!role) return null;

  const normalized = role.toLowerCase();

  if (normalized.includes("full stack")) return "Full Stack";
  if (normalized.includes("backend")) return "Backend";

  if (
    normalized.includes("frontend") ||
    normalized.includes("front end")
  ) {
    return "Frontend";
  }

  if (normalized.includes("mern")) return "MERN Stack";

  return role;
}

function ProjectCard({ project }) {
  const {
    name,
    description,
    tools,
    role,
    link,
    code,
    demo,
    image,
  } = project;

  const primaryLink = link || demo || code;
  const badgeLabel = getBadgeLabel(role);

  return (
    <div
      className="
        group
        relative
        flex
        h-full
        w-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-[0_4px_24px_rgba(0,0,0,0.08)]
        transition-shadow
        duration-300
        hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
        dark:border-white/10
        dark:bg-[#0f0c1f]
        dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)]
        dark:hover:shadow-[0_8px_32px_rgba(0,0,0,0.6)]
      "
    >
      {/* Image */}
      <div className="relative p-3 pb-0">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 dark:bg-white/5">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Role Badge */}
          {badgeLabel && (
            <span
              className="
                absolute
                right-3
                top-3
                rounded-full
                bg-white/90
                px-3
                py-1.5
                text-xs
                font-semibold
                text-slate-900
                shadow-sm
                ring-1
                ring-slate-200
                backdrop-blur
                dark:bg-[#0b0b10]/90
                dark:text-white
                dark:ring-white/10
              "
            >
              {badgeLabel}
            </span>
          )}
        </div>

        {/* External Link */}
        {primaryLink ? (
          <a
            href={primaryLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name}`}
            className="
              absolute
              bottom-[-18px]
              right-6
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-slate-900
              text-white
              shadow-md
              ring-1
              ring-slate-300
              transition-colors
              duration-300
              hover:bg-cyan-400
              hover:text-slate-900
              dark:bg-[#0b0b10]
              dark:ring-white/10
            "
          >
            <FiExternalLink size={16} />
          </a>
        ) : null}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-6">
        <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
          {name}
        </h3>

        <p className="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>

        {/* Technology Badges */}
        {tools?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {tools.slice(0, 6).map((tool, i) => (
              <TechBadge tool={tool} key={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;