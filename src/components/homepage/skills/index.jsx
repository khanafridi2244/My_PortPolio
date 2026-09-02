// @flow strict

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

// Manually assigned icons for every skill
const skillIcons = {
  // Frontend
  HTML: {
    icon: SiHtml5,
    color: "#E34F26",
  },

  CSS: {
    icon: SiCss3,
    color: "#1572B6",
  },

  JavaScript: {
    icon: SiJavascript,
    color: "#F7DF1E",
  },

  React: {
    icon: SiReact,
    color: "#61DAFB",
  },

  Tailwind: {
    icon: SiTailwindcss,
    color: "#06B6D4",
  },

  // Backend
  "node Js": {
    icon: SiNodedotjs,
    color: "#339933",
  },

  Express: {
    icon: SiExpress,
    color: "#FFFFFF",
  },

  "REST APIs": {
    icon: FaServer,
    color: "#8B5CF6",
  },

  "JWT Authentication": {
    icon: FaShieldAlt,
    color: "#FFFFFF",
  },

  bcrypt: {
    icon: FaLock,
    color: "#F59E0B",
  },

  "MVC Architecture": {
    icon: FaCogs,
    color: "#A78BFA",
  },

  Middleware: {
    icon: FaServer,
    color: "#22D3EE",
  },

  // Databases
  MongoDB: {
    icon: SiMongodb,
    color: "#47A248",
  },

  Mongoose: {
    icon: SiMongoose,
    color: "#880000",
  },

  PostgreSQL: {
    icon: SiPostgresql,
    color: "#4169E1",
  },

  "Prisma ORM": {
    icon: SiPrisma,
    color: "#FFFFFF",
  },

  // Tools & Platforms
  Git: {
    icon: SiGit,
    color: "#F05032",
  },

  github: {
    icon: SiGithub,
    color: "#FFFFFF",
  },

  Ubuntu: {
    icon: SiUbuntu,
    color: "#E95420",
  },

  canva: {
    icon: SiCanva,
    color: "#00C4CC",
  },

  Figma: {
    icon: SiFigma,
    color: "#F24E1E",
  },

  wordpress: {
    icon: SiWordpress,
    color: "#21759B",
  },

  "VS Code": {
    icon: FaCode,
    color: "#007ACC",
  },

  markdown: {
    icon: SiMarkdown,
    color: "#FFFFFF",
  },

  "microsoft office": {
    icon: FaMicrosoft,
    color: "#F25022",
  },

  // AI / Machine Learning
  Python: {
    icon: SiPython,
    color: "#3776AB",
  },

  PyTorch: {
    icon: SiPytorch,
    color: "#EE4C2C",
  },

  TensorFlow: {
    icon: SiTensorflow,
    color: "#FF6F00",
  },

  Matlab: {
    icon: FaCalculator,
    color: "#0076A8",
  },

  openCV: {
    icon: SiOpencv,
    color: "#5C3EE8",
  },

  numpy: {
    icon: SiNumpy,
    color: "#4D77C5",
  },
};

function SkillCard({ skill }) {
  const skillData = skillIcons[skill];

  const Icon = skillData?.icon;
  const iconColor = skillData?.color || "#22D3EE";

  return (
    <div className="group relative m-3 flex h-fit w-36 min-w-fit cursor-pointer flex-col items-center justify-center transition-all duration-500 hover:scale-[1.15] sm:m-5">
      <div
        className="
          h-full
          w-full
          rounded-lg
          border
          border-slate-200
          bg-white
          shadow-sm
          transition-all
          duration-500
          group-hover:border-violet-500
          group-hover:shadow-md
          dark:border-[#1f223c]
          dark:bg-[#11152c]
          dark:shadow-none
        "
      >
        {/* Top gradient */}
        <div className="flex -translate-y-[1px] justify-center">
          <div className="w-3/4">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
          </div>
        </div>

        {/* Icon + Skill */}
        <div className="flex flex-col items-center justify-center gap-3 p-6">
          <div className="flex h-10 w-10 items-center justify-center">
            {Icon ? (
              <Icon
                size={40}
                color={iconColor}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 font-bold text-cyan-400">
                {skill.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <p className="text-center text-sm text-slate-800 dark:text-white sm:text-lg">
            {skill}
          </p>
        </div>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <div
      id="skills"
      className="relative z-50 my-12 border-t border-slate-200 dark:border-[#25213b] lg:my-24"
    >
      {/* Background glow */}
      <div className="absolute left-[42%] top-6 h-[100px] w-[100px] translate-x-1/2 rounded-full bg-violet-100 opacity-20 blur-3xl dark:bg-violet-500" />

      {/* Top line */}
      <div className="flex -translate-y-[1px] justify-center">
        <div className="w-3/4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
        </div>
      </div>

      {/* Title */}
      <div className="my-5 flex justify-center lg:py-8">
        <div className="flex items-center">
          <span className="h-[2px] w-24 bg-slate-200 dark:bg-[#1a1443]" />

          <span className="w-fit rounded-md bg-slate-200 p-2 px-5 text-xl text-slate-900 dark:bg-[#1a1443] dark:text-white">
            Skills
          </span>

          <span className="h-[2px] w-24 bg-slate-200 dark:bg-[#1a1443]" />
        </div>
      </div>

      {/* Skill Categories */}
      <div className="mt-8 flex flex-col gap-10">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="mb-4 text-center text-sm uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300/80">
              {category.title}
            </h3>

            <div className="flex flex-wrap justify-center px-4">
              {category.skills.map((skill) => (
                <SkillCard skill={skill} key={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;