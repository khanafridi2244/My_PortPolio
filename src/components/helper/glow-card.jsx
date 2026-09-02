import { useEffect } from "react";

const GlowCard = ({ children, identifier }) => {
  useEffect(() => {
    const container = document.querySelector(
      `.glow-container-${identifier}`
    );

    const cards = document.querySelectorAll(
      `.glow-card-${identifier}`
    );

    if (!container || !cards.length) {
      return;
    }

    const CONFIG = {
      proximity: 40,
      spread: 80,
      blur: 12,
      gap: 32,
      vertical: false,
      opacity: 0,
    };

    const update = (event) => {
      if (!event) return;

      cards.forEach((card) => {
        const cardBounds = card.getBoundingClientRect();

        const isNear =
          event.clientX > cardBounds.left - CONFIG.proximity &&
          event.clientX <
            cardBounds.left +
              cardBounds.width +
              CONFIG.proximity &&
          event.clientY > cardBounds.top - CONFIG.proximity &&
          event.clientY <
            cardBounds.top +
              cardBounds.height +
              CONFIG.proximity;

        card.style.setProperty(
          "--active",
          isNear ? "1" : String(CONFIG.opacity)
        );

        const cardCenter = [
          cardBounds.left + cardBounds.width * 0.5,
          cardBounds.top + cardBounds.height * 0.5,
        ];

        let angle =
          (Math.atan2(
            event.clientY - cardCenter[1],
            event.clientX - cardCenter[0]
          ) *
            180) /
          Math.PI;

        angle = angle < 0 ? angle + 360 : angle;

        card.style.setProperty("--start", `${angle + 90}`);
      });
    };

    const restyle = () => {
      container.style.setProperty("--gap", `${CONFIG.gap}px`);
      container.style.setProperty("--blur", `${CONFIG.blur}px`);
      container.style.setProperty("--spread", `${CONFIG.spread}px`);
      container.style.setProperty(
        "--direction",
        CONFIG.vertical ? "column" : "row"
      );
    };

    restyle();

    document.body.addEventListener("pointermove", update);

    return () => {
      document.body.removeEventListener("pointermove", update);
    };
  }, [identifier]);

  return (
    <div
      className={`glow-container glow-container-${identifier} relative w-full`}
    >
      <article
        className={`
          glow-card
          glow-card-${identifier}
          relative
          w-full
          h-fit
          cursor-pointer
          overflow-hidden
          rounded-xl
          border
          border-slate-300
          bg-white
          text-slate-900
          transition-all
          duration-300
          dark:border-[#2a2e5a]
          dark:bg-[#101123]
          dark:text-gray-200
          hover:border-transparent
        `}
      >
        {/* Glow effect */}
        <div className="glows pointer-events-none absolute inset-0 rounded-xl" />

        {/* Card content */}
        <div className="relative z-10">
          {children}
        </div>
      </article>
    </div>
  );
};

export default GlowCard;