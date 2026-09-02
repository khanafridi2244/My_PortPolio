// @flow strict

import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      {/* Hero Background */}
      <img
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10 opacity-40 dark:opacity-100"
      />

      <div className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-2 lg:gap-12">
        {/* ================= LEFT SIDE ================= */}
        <div className="order-2 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:order-1 lg:pt-10">
          {/* Heading */}
          <h1
            className="
              text-3xl
              font-bold
              leading-10
              text-slate-900
              dark:text-white
              md:font-extrabold
              lg:text-[2.6rem]
              lg:leading-[3.5rem]
              transition-colors
              duration-300
            "
          >
            Hello, <br />

            This is{" "}
            <span className="text-pink-500">
              {personalData.name}
            </span>

            {` , I'm a Professional `}

            <span className="text-[#16f2b3]">
              {personalData.designation}
            </span>
            .
          </h1>

          {/* Social Links */}
          <div className="my-12 flex items-center gap-5">
            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              className="
                text-pink-500
                transition-all
                duration-300
                hover:scale-125
              "
            >
              <BsGithub size={30} />
            </a>

            <a
              href={personalData.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="
                text-pink-500
                transition-all
                duration-300
                hover:scale-125
              "
            >
              <BsLinkedin size={30} />
            </a>

            <a
              href={personalData.facebook}
              target="_blank"
              rel="noreferrer"
              className="
                text-pink-500
                transition-all
                duration-300
                hover:scale-125
              "
            >
              <FaFacebook size={30} />
            </a>

            <a
              href={personalData.leetcode}
              target="_blank"
              rel="noreferrer"
              className="
                text-pink-500
                transition-all
                duration-300
                hover:scale-125
              "
            >
              <SiLeetcode size={30} />
            </a>

            <a
              href={personalData.twitter}
              target="_blank"
              rel="noreferrer"
              className="
                text-pink-500
                transition-all
                duration-300
                hover:scale-125
              "
            >
              <FaTwitterSquare size={30} />
            </a>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            {/* Contact Button */}
            <a
              href="#contact"
              className="
                rounded-full
                bg-gradient-to-r
                from-violet-600
                to-pink-500
                p-[1px]
                transition-all
                duration-300
                hover:from-pink-500
                hover:to-violet-600
              "
            >
              <button
                type="button"
                className="
                  flex
                  items-center
                  gap-1
                  rounded-full
                  border-none
                  bg-slate-100
                  px-3
                  py-3
                  text-center
                  text-xs
                  font-medium
                  uppercase
                  tracking-wider
                  text-slate-900
                  no-underline
                  transition-all
                  duration-200
                  ease-out
                  hover:gap-3
                  hover:no-underline

                  dark:bg-[#0d1224]
                  dark:text-white

                  md:px-8
                  md:py-4
                  md:text-sm
                  md:font-semibold
                "
              >
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </a>

            {/* Resume Button */}
            <a
              className="
                flex
                items-center
                gap-1
                rounded-full
                bg-gradient-to-r
                from-pink-500
                to-violet-600
                px-3
                py-3
                text-center
                text-xs
                font-medium
                uppercase
                tracking-wider
                text-white
                no-underline
                transition-all
                duration-200
                ease-out
                hover:gap-3
                hover:text-white
                hover:no-underline

                md:px-8
                md:py-4
                md:text-sm
                md:font-semibold
              "
              role="button"
              target="_blank"
              rel="noreferrer"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </a>
          </div>
        </div>

        {/* ================= CODE CARD ================= */}
        <div
          className="
            order-1
            relative
            rounded-lg
            border
            border-slate-200
            bg-white
            shadow-lg
            transition-colors
            duration-300

            dark:border-[#1b2c68a0]
            dark:bg-gradient-to-r
            dark:from-[#0d1224]
            dark:to-[#0a0d37]
            dark:shadow-none

            lg:order-2
          "
        >
          {/* Top Gradient Line */}
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600" />

            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent" />
          </div>

          {/* Window Controls */}
          <div className="px-4 py-5 lg:px-8">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-orange-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>
          </div>

          {/* Code Area */}
          <div
            className="
              overflow-hidden
              border-t-[2px]
              border-slate-200
              px-4
              py-4

              dark:border-indigo-900

              lg:px-8
              lg:py-8
            "
          >
            <code className="font-mono text-xs md:text-sm lg:text-base">
              {/* const coder */}
              <div className="blink">
                <span className="mr-2 text-pink-500">
                  const
                </span>

                <span className="mr-2 text-slate-800 dark:text-white">
                  coder
                </span>

                <span className="mr-2 text-pink-500">
                  =
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"{"}
                </span>
              </div>

              {/* name */}
              <div>
                <span className="ml-4 mr-2 text-slate-800 dark:text-white lg:ml-8">
                  name:
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"'"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Sikandar Afridi
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"',"}
                </span>
              </div>

              {/* skills */}
              <div className="ml-4 mr-2 lg:ml-8">
                <span className="text-slate-800 dark:text-white">
                  skills:
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"['"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  React
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Redux
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Flask
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Express
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Node.js
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  MySql
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  MongoDB
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Sqlite
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  Next.js
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"', '"}
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  AWS
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"'],"}
                </span>
              </div>

              {/* hardWorker */}
              <div>
                <span className="ml-4 mr-2 text-slate-800 dark:text-white lg:ml-8">
                  hardWorker:
                </span>

                <span className="text-orange-600 dark:text-orange-400">
                  true
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  ,
                </span>
              </div>

              {/* quickLearner */}
              <div>
                <span className="ml-4 mr-2 text-slate-800 dark:text-white lg:ml-8">
                  quickLearner:
                </span>

                <span className="text-orange-600 dark:text-orange-400">
                  true
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  ,
                </span>
              </div>

              {/* problemSolver */}
              <div>
                <span className="ml-4 mr-2 text-slate-800 dark:text-white lg:ml-8">
                  problemSolver:
                </span>

                <span className="text-orange-600 dark:text-orange-400">
                  true
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  ,
                </span>
              </div>

              {/* hireable */}
              <div>
                <span className="ml-4 mr-2 text-green-600 dark:text-green-400 lg:ml-8">
                  hireable:
                </span>

                <span className="text-orange-600 dark:text-orange-400">
                  function
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"() {"}
                </span>
              </div>

              {/* return */}
              <div>
                <span className="ml-8 mr-2 text-orange-600 dark:text-orange-400 lg:ml-16">
                  return
                </span>

                <span className="text-slate-500 dark:text-gray-400">
                  {"("}
                </span>
              </div>

              {/* this.hardWorker */}
              <div>
                <span className="ml-12 text-cyan-600 dark:text-cyan-400 lg:ml-24">
                  this.
                </span>

                <span className="mr-2 text-slate-800 dark:text-white">
                  hardWorker
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  &amp;&amp;
                </span>
              </div>

              {/* this.problemSolver */}
              <div>
                <span className="ml-12 text-cyan-600 dark:text-cyan-400 lg:ml-24">
                  this.
                </span>

                <span className="mr-2 text-slate-800 dark:text-white">
                  problemSolver
                </span>

                <span className="text-amber-600 dark:text-amber-300">
                  &amp;&amp;
                </span>
              </div>

              {/* skills.length */}
              <div>
                <span className="ml-12 text-cyan-600 dark:text-cyan-400 lg:ml-24">
                  this.
                </span>

                <span className="mr-2 text-slate-800 dark:text-white">
                  skills.length
                </span>

                <span className="mr-2 text-amber-600 dark:text-amber-300">
                  &gt;=
                </span>

                <span className="text-orange-600 dark:text-orange-400">
                  5
                </span>
              </div>

              {/* closing */}
              <div>
                <span className="ml-8 mr-2 text-slate-500 dark:text-gray-400 lg:ml-16">
                  {`);`}
                </span>
              </div>

              <div>
                <span className="ml-4 text-slate-500 dark:text-gray-400 lg:ml-8">
                  {`};`}
                </span>
              </div>

              <div>
                <span className="text-slate-500 dark:text-gray-400">
                  {`};`}
                </span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;