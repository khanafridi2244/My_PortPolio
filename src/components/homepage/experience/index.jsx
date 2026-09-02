// @flow strict

import { experiences } from "@/utils/data/experience";
import { BsPersonWorkspace } from "react-icons/bs";
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import experience from "../../../assets/lottie/code.json";

function Experience() {
  return (
    <div
      id="experience"
      className="relative z-50 my-12 border-t border-slate-200 dark:border-[#25213b] lg:my-24"
    >
      <img
        src="/section.svg"
        alt="Experience section decoration"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      {/* Section Heading */}
      <div className="my-5 flex justify-center lg:py-8">
        <div className="flex items-center">
          <span className="h-[2px] w-24 bg-slate-200 dark:bg-[#1a1443]" />

          <span className="w-fit rounded-md bg-slate-200 p-2 px-5 text-xl text-slate-900 dark:bg-[#1a1443] dark:text-white">
            Experiences
          </span>

          <span className="h-[2px] w-24 bg-slate-200 dark:bg-[#1a1443]" />
        </div>
      </div>

      {/* Experience Content */}
      <div className="py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Animation */}
          <div className="flex items-start justify-center">
            <div className="h-full w-full">
              <AnimationLottie animationPath={experience} />
            </div>
          </div>

          {/* Experience Cards */}
          <div>
            <div className="flex flex-col gap-6">
              {experiences.map((experience) => (
                <GlowCard
                  key={experience.id}
                  identifier={`experience-${experience.id}`}
                >
                  <div className="relative p-3">
                    <img
                      src="/blur-23.svg"
                      alt=""
                      width={1080}
                      height={200}
                      className="absolute bottom-0 opacity-80"
                    />

                    {/* Duration */}
                    <div className="flex justify-center">
                      <p className="text-xs text-[#16f2b3] sm:text-sm">
                        {experience.duration}
                      </p>
                    </div>

                    {/* Experience Information */}
                    <div className="flex items-center gap-x-8 px-3 py-5">
                      <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                        <BsPersonWorkspace size={36} />
                      </div>

                      <div>
                        <p className="text-base font-medium uppercase text-slate-900 dark:text-white sm:text-xl">
                          {experience.title}
                        </p>

                        {experience.type ? (
                          <p className="mb-2 text-sm text-slate-600 dark:text-gray-300 sm:text-base">
                            ({experience.type})
                          </p>
                        ) : (
                          <p className="pt-2" />
                        )}

                        <p className="text-sm text-slate-600 dark:text-gray-300 sm:text-base">
                          {experience.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;