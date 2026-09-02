// @flow strict

import { personalData } from "@/utils/data/personal-data";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook, FaStackOverflow } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from "./contact-form";

function ContactSection() {
  return (
    <div
      id="contact"
      className="
        my-12
        lg:my-16
        relative
        mt-24
        text-slate-800
        dark:text-white
        transition-colors
        duration-300
      "
    >
      {/* Side Title */}
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span
          className="
            bg-slate-200
            dark:bg-[#1a1443]
            w-fit
            text-slate-800
            dark:text-white
            rotate-90
            p-2
            px-5
            text-xl
            rounded-md
            transition-colors
            duration-300
          "
        >
          CONTACT
        </span>

        <span
          className="
            h-36
            w-[2px]
            bg-slate-200
            dark:bg-[#1a1443]
            transition-colors
            duration-300
          "
        ></span>
      </div>

      {/* Contact Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Contact Form */}
        <ContactForm />

        {/* Contact Information */}
        <div className="lg:w-3/4">
          <div className="flex flex-col gap-5 lg:gap-9">
            {/* Email */}
            <p className="text-sm md:text-xl flex items-center gap-3">
              <MdAlternateEmail
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-2
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={36}
              />

              <span>{personalData.email}</span>
            </p>

            {/* Phone */}
            <p className="text-sm md:text-xl flex items-center gap-3">
              <IoMdCall
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-2
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={36}
              />

              <span>{personalData.phone}</span>
            </p>

            {/* Location */}
            <p className="text-sm md:text-xl flex items-center gap-3">
              <CiLocationOn
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-2
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={36}
              />

              <span>{personalData.address}</span>
            </p>
          </div>

          {/* Social Icons */}
          <div className="mt-8 lg:mt-16 flex items-center gap-5 lg:gap-10">
            {/* GitHub */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.github}
            >
              <IoLogoGithub
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-3
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={48}
              />
            </a>

            {/* LinkedIn */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.linkedIn}
            >
              <BiLogoLinkedin
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-3
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={48}
              />
            </a>

            {/* Twitter / X */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.twitter}
            >
              <FaXTwitter
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-3
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={48}
              />
            </a>

            {/* Stack Overflow */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.stackOverflow}
            >
              <FaStackOverflow
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-3
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={48}
              />
            </a>

            {/* Facebook */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.facebook}
            >
              <FaFacebook
                className="
                  bg-slate-300
                  dark:bg-[#8b98a5]
                  p-3
                  rounded-full
                  hover:bg-[#16f2b3]
                  hover:scale-110
                  transition-all
                  duration-300
                  text-slate-800
                  dark:text-gray-800
                  cursor-pointer
                "
                size={48}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;