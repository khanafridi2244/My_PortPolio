// @flow strict

import { CgGitFork } from "react-icons/cg";
import { IoStar } from "react-icons/io5";

function Footer() {
  return (
    <footer
      className="
        relative
        border-t
        border-slate-200
        bg-white
        text-slate-700
        dark:border-[#353951]
        dark:bg-[#0d1224]
        dark:text-white
      "
    >
      {/* Gradient top line */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[1px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      <div
        className="
          mx-auto
          px-6
          py-6
          sm:px-12
          lg:max-w-[70rem]
          lg:py-10
          xl:max-w-[76rem]
          2xl:max-w-[92rem]
        "
      >
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          {/* Copyright */}
          <p className="text-center text-sm md:text-left">
            © Developer Portfolio by{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/sikandar-khan-afridi-b87a8123a/"
              className="
                text-[#16f2b3]
                transition-colors
                duration-300
                hover:text-violet-500
              "
            >
              Sikandar Afridi
            </a>
          </p>

          {/* GitHub links */}
          <div className="flex items-center gap-5">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/khanafridi2244/My_PortPolio"
              className="
                flex
                items-center
                gap-2
                text-sm
                uppercase
                transition-all
                duration-300
                hover:scale-105
                hover:text-[#16f2b3]
              "
              aria-label="Star GitHub repository"
            >
              <IoStar size={17} />
              <span>Star</span>
            </a>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/khanafridi2244/My_PortPolio"
              className="
                flex
                items-center
                gap-2
                text-sm
                uppercase
                transition-all
                duration-300
                hover:scale-105
                hover:text-[#16f2b3]
              "
              aria-label="Fork GitHub repository"
            >
              <CgGitFork size={19} />
              <span>Fork</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;