// @flow strict

import { personalData } from "@/utils/data/personal-data";

function AboutSection() {
  return (
    <div id="about" className="relative my-12 lg:my-16">
      <div className="absolute top-16 -right-8 hidden flex-col items-center lg:flex">
        <span className="w-fit rotate-90 rounded-md bg-slate-200 p-2 px-5 text-xl text-slate-900 dark:bg-[#1a1443] dark:text-white">
          ABOUT ME
        </span>

        <span className="h-36 w-[2px] bg-slate-200 dark:bg-[#1a1443]" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
        {/* About Text */}
        <div className="order-2 lg:order-1">
          <p className="mb-5 text-xl font-medium uppercase text-[#16f2b3]">
            Who am I?
          </p>

          <p className="text-sm text-slate-600 dark:text-gray-200 lg:text-lg">
            {personalData.description}
          </p>
        </div>

        {/* Profile Image */}
        <div className="order-1 flex justify-center lg:order-2">
          <img
            src={personalData.profile}
            width={300}
            height={50}
            alt="Profile"
            className="cursor-pointer rounded-lg transition-all duration-1000 grayscale hover:scale-110 hover:grayscale-0"
          />
        </div>
      </div>
    </div>
  );
}

export default AboutSection;