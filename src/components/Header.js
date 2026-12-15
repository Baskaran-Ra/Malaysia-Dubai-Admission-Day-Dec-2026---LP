
"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import CtaButton from "./CtaButton";

export default function Header({ homeHref = "" }) {
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);

  /* ==========================================
     SCROLL EFFECT + PROGRESS BAR
  ========================================== */

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;

      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        max > 0
          ? Math.min(1, Math.max(0, window.scrollY / max))
          : 0;

      if (barRef.current) {
        barRef.current.style.transform =
          `scaleX(${progress})`;
      }

      setScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (raf) {
        cancelAnimationFrame(raf);
      }
    };
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-50 w-full
        transition-all duration-300

        ${
          scrolled
            ? "bg-white/90 shadow-[0_6px_24px_-12px_rgba(16,6,148,0.25)] backdrop-blur-xl"
            : "bg-white"
        }
      `}
    >
      {/* =====================================
          HEADER CONTENT
      ===================================== */}

      <div
        className="
          mx-auto flex h-16
          max-w-7xl items-center
          justify-between gap-4

          px-4
          sm:h-[72px] sm:px-6
          lg:px-10
        "
      >
        {/* =====================================
            LEFT - PFEC LOGO
        ===================================== */}

        <a
          href={homeHref || "#top"}
          aria-label="PFEC Global - Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src={asset("/pfec.png")}
            alt="PFEC Global - Study Abroad and Visa"
            width={589}
            height={236}
            priority
            className="
              h-9 w-auto object-contain
              sm:h-11
            "
          />
        </a>

        {/* =====================================
            RIGHT - CTA BUTTON
        ===================================== */}

        <div className="flex shrink-0 items-center">
          <CtaButton
            size="sm"
            arrow={false}
            className="
              h-9 px-3
              text-[11px]

              sm:h-10
              sm:px-5
              sm:text-sm
            "
          />
        </div>
      </div>

      {/* =====================================
          SCROLL PROGRESS BAR
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          h-[3px] overflow-hidden
          bg-[#1D297C]/5
        "
      >
        <div
          ref={barRef}
          className="
            h-full w-full origin-left

            bg-gradient-to-r
            from-[#1D297C]
            via-[#6B5FD8]
            to-[#E84B37]

            shadow-[0_0_10px_rgba(232,75,55,0.5)]
          "
          style={{
            transform: "scaleX(0)",
          }}
        />
      </div>
    </header>
  );
}
