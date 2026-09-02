import { createElement } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss3,
  SiPython,
  SiCplusplus,
  SiOpencv,
  SiPytorch,
  SiTensorflow,
  SiFirebase,
  SiMysql,
  SiGit,
  SiAmazonaws,
  SiGooglecloud,
  SiDocker,
  SiStreamlit,
  SiVite,
  SiReactrouter,
  SiAxios,
} from "react-icons/si";

// Custom hand-drawn icons for tools that don't have an official brand logo
// available in the icon library (Mongoose, JWT, Multer, Cloudinary, Context
// API, REST API). Plain SVG built with createElement (this file is .js, not
// .jsx, so no JSX syntax here) - no extra dependency, so nothing to break.
function MongooseGlyph({ size, color }) {
  return createElement(
    "svg",
    { viewBox: "0 0 24 24", width: size, height: size, fill: "none" },
    createElement("path", {
      d: "M12 2C8 5 6 9 6 13a6 6 0 0 0 12 0c0-4-2-8-6-11z",
      fill: color,
    }),
    createElement("path", {
      d: "M12 6v13",
      stroke: "#0b0b10",
      strokeWidth: "1.2",
    })
  );
}

function JwtGlyph({ size, color }) {
  return createElement(
    "svg",
    { viewBox: "0 0 24 24", width: size, height: size, fill: "none" },
    createElement("rect", {
      x: "5",
      y: "11",
      width: "14",
      height: "9",
      rx: "2",
      fill: color,
    }),
    createElement("path", {
      d: "M8 11V8a4 4 0 0 1 8 0v3",
      stroke: color,
      strokeWidth: "2",
      fill: "none",
    }),
    createElement("circle", { cx: "12", cy: "15.5", r: "1.6", fill: "#0b0b10" })
  );
}

function MulterGlyph({ size, color }) {
  return createElement(
    "svg",
    { viewBox: "0 0 24 24", width: size, height: size, fill: "none" },
    createElement("path", { d: "M12 3l5 5h-3v7h-4V8H7l5-5z", fill: color }),
    createElement("rect", {
      x: "4",
      y: "18",
      width: "16",
      height: "2.5",
      rx: "1.25",
      fill: color,
    })
  );
}

function CloudinaryGlyph({ size, color }) {
  return createElement(
    "svg",
    { viewBox: "0 0 24 24", width: size, height: size, fill: "none" },
    createElement("circle", { cx: "9", cy: "13", r: "5", fill: color }),
    createElement("path", {
      d: "M13 10a4.5 4.5 0 0 1 4.5 4.5c0 .34-.03.67-.09 1H18a3 3 0 1 1 0 6H8",
      stroke: color,
      strokeWidth: "1.6",
      fill: "none",
    })
  );
}

function ContextApiGlyph({ size, color }) {
  return createElement(
    "svg",
    { viewBox: "0 0 24 24", width: size, height: size, fill: "none" },
    createElement("circle", { cx: "12", cy: "12", r: "2", fill: color }),
    createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9",
      stroke: color,
      strokeWidth: "1.4",
      fill: "none",
    }),
    createElement("circle", { cx: "12", cy: "3", r: "1.4", fill: color }),
    createElement("circle", { cx: "3", cy: "16", r: "1.4", fill: color }),
    createElement("circle", { cx: "21", cy: "16", r: "1.4", fill: color })
  );
}

function RestApiGlyph({ size, color }) {
  return createElement(
    "svg",
    { viewBox: "0 0 24 24", width: size, height: size, fill: "none" },
    createElement("path", {
      d: "M4 9h13M17 9l-3-3M17 9l-3 3",
      stroke: color,
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
    createElement("path", {
      d: "M20 15H7M7 15l3-3M7 15l3 3",
      stroke: color,
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    })
  );
}

// Maps a tool/tech name (as written in projects-data.js) to an icon + brand color.
// Falls back to a neutral circle with the tool's initial when there's no match.
const techIconMap = {
  react: { icon: SiReact, color: "#61DAFB" },
  "react.js": { icon: SiReact, color: "#61DAFB" },
  "next.js": { icon: SiNextdotjs, color: "#000000" },
  "next js": { icon: SiNextdotjs, color: "#000000" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  "node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  "express.js": { icon: SiExpress, color: "#000000" },
  express: { icon: SiExpress, color: "#000000" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  mongoose: { icon: MongooseGlyph, color: "#880000" },
  jwt: { icon: JwtGlyph, color: "#facc15" },
  "json web token": { icon: JwtGlyph, color: "#facc15" },
  multer: { icon: MulterGlyph, color: "#38bdf8" },
  "tailwind css": { icon: SiTailwindcss, color: "#38BDF8" },
  tailwind: { icon: SiTailwindcss, color: "#38BDF8" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3" },
  html: { icon: SiHtml5, color: "#E34F26" },
  css: { icon: SiCss3, color: "#1572B6" },
  python: { icon: SiPython, color: "#3776AB" },
  "c++": { icon: SiCplusplus, color: "#00599C" },
  opencv: { icon: SiOpencv, color: "#5C3EE8" },
  pytorch: { icon: SiPytorch, color: "#EE4C2C" },
  tensorflow: { icon: SiTensorflow, color: "#FF6F00" },
  firebase: { icon: SiFirebase, color: "#FFCA28" },
  mysql: { icon: SiMysql, color: "#4479A1" },
  git: { icon: SiGit, color: "#F05032" },
  aws: { icon: SiAmazonaws, color: "#FF9900" },
  gcp: { icon: SiGooglecloud, color: "#4285F4" },
  docker: { icon: SiDocker, color: "#2496ED" },
  cloudinary: { icon: CloudinaryGlyph, color: "#3448C5" },
  streamlit: { icon: SiStreamlit, color: "#FF4B4B" },
  vite: { icon: SiVite, color: "#646CFF" },
  "react router": { icon: SiReactrouter, color: "#CA4245" },
  axios: { icon: SiAxios, color: "#5A29E4" },
  "context api": { icon: ContextApiGlyph, color: "#61DAFB" },
  "rest api": { icon: RestApiGlyph, color: "#38BDF8" },
  "freeapi.app": { icon: RestApiGlyph, color: "#38BDF8" },
};

export const getTechIcon = (tool) => {
  const key = tool?.toLowerCase().trim();
  return techIconMap[key] || null;
};

export default techIconMap;