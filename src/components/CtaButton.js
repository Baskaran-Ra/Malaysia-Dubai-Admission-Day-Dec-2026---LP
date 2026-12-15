
"use client";

import Icon from "./Icon";

const sizes = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-5 text-[15px] sm:h-13 sm:px-8 sm:text-base",
};

const variants = {
  solid:
    "bg-accent text-white shadow-[0_8px_24px_-8px_rgba(232,75,55,0.7)] hover:bg-accent-600 hover:shadow-[0_14px_32px_-10px_rgba(232,75,55,0.85)]",

  outline:
    "border border-accent bg-white text-accent hover:bg-accent hover:text-white hover:shadow-[0_14px_32px_-12px_rgba(232,75,55,0.7)]",
};

export default function CtaButton({
  children = "Register for Free",
  size = "md",
  arrow = true,
  variant = "solid",
  className = "",
}) {
  /* ==========================================
     SCROLL TO LEAD FORM
  ========================================== */

  const handleClick = () => {
    const leadFormSection = document.getElementById("register");

    if (leadFormSection) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      leadFormSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`
        group/btn
        inline-flex
        shrink-0
        cursor-pointer
        whitespace-nowrap
        items-center
        justify-center
        gap-2
        rounded-lg
        font-semibold

        transition-all
        duration-300

        hover:-translate-y-0.5

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-accent

        ${variants[variant] || variants.solid}
        ${sizes[size] || sizes.md}
        ${className}
      `}
    >
      {children}

      {arrow && (
        <Icon
          name="arrow"
          className="
            size-4
            transition-transform
            duration-300
            group-hover/btn:translate-x-1
          "
        />
      )}
    </button>
  );
}
