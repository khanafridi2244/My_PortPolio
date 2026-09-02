// @flow strict

import { educations } from "@/utils/data/educations";
import { BsPersonWorkspace } from "react-icons/bs";
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import lottieFile from "../../../assets/lottie/study.json";

function Education() {
  return (
    <div
      id="education"
      className="
        relative
        z-50
        my-12
        border-t
        border-slate-200
        lg:my-24
        dark:border-[#25213b]
      "
    >
      <img
        src="/section.svg"
        alt="Education section background"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      {/* Top Gradient Line */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
        </div>
      </div>

      {/* Section Title */}
      <div className="my-5 flex justify-center lg:py-8">
        <div className="flex items-center">
          <span
            className="
              h-[2px]
              w-24
              bg-violet-200
              dark:bg-[#1a1443]
            "
          />

          <span
            className="
              w-fit
              rounded-md
              bg-violet-100
              px-5
              py-2
              text-xl
              text-violet-900
              dark:bg-[#1a1443]
              dark:text-white
            "
          >
            Educations
          </span>

          <span
            className="
              h-[2px]
              w-24
              bg-violet-200
              dark:bg-[#1a1443]
            "
          />
        </div>
      </div>

      {/* Education Content */}
      <div className="py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">

          {/* Lottie Animation */}
          <div className="flex items-start justify-center">
            <div className="h-3/4 w-3/4">
              <AnimationLottie animationPath={lottieFile} />
            </div>
          </div>

          {/* Education Cards */}
          <div>
            <div className="flex flex-col gap-6">
              {educations.map((education) => (
                <GlowCard
                  key={education.id}
                  identifier={`education-${education.id}`}
                >
                  <div
                    className="
                      relative
                      p-3
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {/* Glow Background */}
                    <img
                      src="/blur-23.svg"
                      alt=""
                      width={1080}
                      height={200}
                      className="absolute bottom-0 opacity-80"
                    />

                    {/* Duration */}
                    <div className="flex justify-center">
                      <p className="text-xs text-emerald-500 sm:text-sm dark:text-[#16f2b3]">
                        {education.duration}
                      </p>
                    </div>

                    {/* Education Details */}
                    <div className="flex items-center gap-x-8 px-3 py-5">

                      {/* Icon */}
                      <div
                        className="
                          text-violet-500
                          transition-all
                          duration-300
                          hover:scale-125
                          dark:text-violet-500
                        "
                      >
                        <BsPersonWorkspace size={36} />
                      </div>

                      {/* Text */}
                      <div>
                        <p
                          className="
                            mb-2
                            text-base
                            font-medium
                            uppercase
                            text-slate-900
                            sm:text-xl
                            dark:text-white
                          "
                        >
                          {education.title}
                        </p>

                        <p
                          className="
                            text-sm
                            text-slate-600
                            sm:text-base
                            dark:text-slate-300
                          "
                        >
                          {education.institution}
                        </p>

                        {education.cgpa ? (
                          <p
                            className="
                              text-sm
                              font-normal
                              text-slate-600
                              sm:text-base
                              dark:text-slate-300
                            "
                          >
                            CGPA : {education.cgpa}
                          </p>
                        ) : (
                          <p
                            className="
                              text-sm
                              font-normal
                              text-slate-600
                              sm:text-base
                              dark:text-slate-300
                            "
                          >
                            Percentage : {education.percentage}
                          </p>
                        )}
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

export default Education;