// @flow strict

import { isValidEmail } from "@/utils/check-email";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [input, setInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState({
    email: false,
    required: false,
  });

  const checkRequired = () => {
    if (input.email && input.message && input.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!input.email || !input.message || !input.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    }

    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const options = {
      publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    };

    try {
      const res = await emailjs.send(
        serviceID,
        templateID,
        input,
        options
      );

      if (res.status === 200) {
        toast.success("Message sent successfully!");

        setInput({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (error) {
      toast.error(error?.text || error);
    }
  };

  return (
    <div>
      {/* Heading */}
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
        Contact with me
      </p>

      {/* Form Container */}
      <div
        className="
          max-w-3xl
          rounded-lg
          border
          border-slate-200
          bg-white
          text-slate-800
          p-3
          lg:p-5
          transition-colors
          duration-300

          dark:border-[#464c6a]
          dark:bg-[#0f0c1f]
          dark:text-white
        "
      >
        {/* Description */}
        <p
          className="
            text-sm
            text-slate-600
            dark:text-[#d3d8e8]
            transition-colors
            duration-300
          "
        >
          {
            "If you have any questions or concerns, please don't hesitate to contact me. I am open to any work opportunities that align with my skills and interests."
          }
        </p>

        <div className="mt-6 flex flex-col gap-4">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label
              className="
                text-base
                text-slate-800
                dark:text-white
                transition-colors
                duration-300
              "
            >
              Your Name:
            </label>

            <input
              className="
                w-full
                rounded-md
                border
                border-slate-300
                bg-slate-50
                text-slate-800
                placeholder:text-slate-400
                focus:border-[#16f2b3]
                focus:bg-white
                ring-0
                outline-0
                px-3
                py-2
                transition-all
                duration-300

                dark:border-[#353a52]
                dark:bg-[#10172d]
                dark:text-white
                dark:placeholder:text-slate-500
                dark:focus:bg-[#10172d]
              "
              type="text"
              maxLength="100"
              required={true}
              onChange={(e) =>
                setInput({
                  ...input,
                  name: e.target.value,
                })
              }
              onBlur={checkRequired}
              value={input.name}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label
              className="
                text-base
                text-slate-800
                dark:text-white
                transition-colors
                duration-300
              "
            >
              Your Email:
            </label>

            <input
              className="
                w-full
                rounded-md
                border
                border-slate-300
                bg-slate-50
                text-slate-800
                placeholder:text-slate-400
                focus:border-[#16f2b3]
                focus:bg-white
                ring-0
                outline-0
                px-3
                py-2
                transition-all
                duration-300

                dark:border-[#353a52]
                dark:bg-[#10172d]
                dark:text-white
                dark:placeholder:text-slate-500
                dark:focus:bg-[#10172d]
              "
              type="email"
              maxLength="100"
              required={true}
              value={input.email}
              onChange={(e) =>
                setInput({
                  ...input,
                  email: e.target.value,
                })
              }
              onBlur={() => {
                checkRequired();

                setError({
                  ...error,
                  email: !isValidEmail(input.email),
                });
              }}
            />

            {error.email && (
              <p className="text-sm text-red-400">
                Please provide a valid email!
              </p>
            )}
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label
              className="
                text-base
                text-slate-800
                dark:text-white
                transition-colors
                duration-300
              "
            >
              Your Message:
            </label>

            <textarea
              className="
                w-full
                rounded-md
                border
                border-slate-300
                bg-slate-50
                text-slate-800
                placeholder:text-slate-400
                focus:border-[#16f2b3]
                focus:bg-white
                ring-0
                outline-0
                px-3
                py-2
                transition-all
                duration-300

                dark:border-[#353a52]
                dark:bg-[#10172d]
                dark:text-white
                dark:placeholder:text-slate-500
                dark:focus:bg-[#10172d]
              "
              maxLength="500"
              name="message"
              required={true}
              onChange={(e) =>
                setInput({
                  ...input,
                  message: e.target.value,
                })
              }
              onBlur={checkRequired}
              rows="4"
              value={input.message}
            />
          </div>

          {/* Error + Button */}
          <div className="flex flex-col items-center gap-2">
            {error.required && (
              <p className="text-sm text-red-400">
                Email and Message are required!
              </p>
            )}

            <button
              className="
                flex
                items-center
                gap-1
                hover:gap-3
                rounded-full
                bg-gradient-to-r
                from-pink-500
                to-violet-600
                px-5
                md:px-12
                py-2.5
                md:py-3
                text-center
                text-xs
                md:text-sm
                font-medium
                uppercase
                tracking-wider
                text-white
                no-underline
                transition-all
                duration-200
                ease-out
                hover:text-white
                md:font-semibold
              "
              type="button"
              onClick={handleSendMail}
            >
              <span>Send Message</span>

              <TbMailForward
                className="mt-1"
                size={18}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;