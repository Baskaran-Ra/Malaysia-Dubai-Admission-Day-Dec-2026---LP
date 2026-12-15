
"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";

/* ==========================================
   COUNT UP ANIMATION
========================================== */

function CountUp({
  end,
  duration = 2000,
  suffix = "",
  className = "",
  start = false,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    // Accessibility: skip animation for reduced motion
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      setCount(end);
      return;
    }

    let animationFrame;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      // Smooth ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(end * eased));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);

  return (
    <span className={className}>
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ==========================================
   DESTINATION DATA
   Images from public/country_flag/
========================================== */

const destinations = [
  {
    name: "Australia",
    flag: "/country_flag/australia.png",
  },
  {
    name: "UK",
    flag: "/country_flag/united kingdom.png",
  },
  {
    name: "New Zealand",
    flag: "/country_flag/new zealand.png",
  },
  {
    name: "Europe",
    flag: "/country_flag/european.png",
  },
  {
    name: "USA",
    flag: "/country_flag/united states.png",
  },
  {
    name: "Ireland",
    flag: "/country_flag/ireland.png",
  },
  {
    name: "Canada",
    flag: "/country_flag/canada.png",
  },
  {
    name: "Malaysia",
    flag: "/country_flag/malaysia.png",
  },
  {
    name: "Japan",
    flag: "/country_flag/japan.png",
  },
];

/* ==========================================
   STATS SECTION
========================================== */

export default function StatsSection() {
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);

  /* ==========================================
     SCROLL INTERSECTION OBSERVER
  ========================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="PFEC Global achievements and destinations"
      className="
        w-full overflow-hidden
        bg-[#FDFDFD]
        py-8 sm:py-10
      "
    >
      <div
        className="
          mx-auto max-w-[1400px]
          px-5 sm:px-8 lg:px-12
        "
      >

        {/* =====================================
            WHOLE SECTION FADE-IN
        ===================================== */}

        <div
          className={`
            grid grid-cols-1 items-center gap-8
            sm:grid-cols-2

            lg:grid-cols-[0.85fr_1.2fr_1.1fr_1.5fr]
            lg:gap-0

            transition-all duration-[1100ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]

            motion-reduce:transform-none
            motion-reduce:transition-none

            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }
          `}
        >

          {/* =====================================
              HAPPY STUDENTS
          ===================================== */}

          <div className="flex flex-col items-start lg:pr-8">

            <p
              className="
                mb-1 text-sm leading-tight
                text-[#121212] sm:text-base
              "
            >
              Trusted by
            </p>

            <p
              className="
                text-[36px] font-bold leading-none
                tracking-tight text-[#1D297C]

                sm:text-[42px]
                lg:text-[44px]
              "
            >
              <CountUp
                end={22000}
                suffix="+"
                start={isVisible}
              />
            </p>

            <p
              className="
                mt-1 text-sm
                text-[#121212] sm:text-base
              "
            >
              Happy Students
            </p>

          </div>

          {/* =====================================
              YEARS OF SERVICE
          ===================================== */}

          <div
            className="
              flex flex-col items-start

              lg:border-l
              lg:border-[#E84B37]
              lg:pl-10
              lg:pr-8
            "
          >

            <p
              className="
                text-[36px] font-bold leading-none
                tracking-tight text-[#1D297C]

                sm:text-[42px]
                lg:text-[44px]
              "
            >
              <CountUp
                end={20}
                suffix="+"
                start={isVisible}
              />{" "}

              <span className="text-[#6464B8]">
                Years
              </span>
            </p>

            <p
              className="
                mt-1 text-sm leading-tight
                text-[#121212] sm:text-base
              "
            >
              of Service across
            </p>

            <p
              className="
                text-sm font-bold leading-tight
                text-[#121212] sm:text-base
              "
            >
              18 Global Offices
            </p>

          </div>

          {/* =====================================
              PARTNER INSTITUTIONS
          ===================================== */}

          <div
            className="
              flex flex-col items-start

              lg:border-l
              lg:border-[#E84B37]
              lg:pl-10
              lg:pr-8
            "
          >

            <p
              className="
                text-[36px] font-bold leading-none
                tracking-tight text-[#1D297C]

                sm:text-[42px]
                lg:text-[44px]
              "
            >
              <CountUp
                end={550}
                suffix="+"
                start={isVisible}
              />
            </p>

            <p
              className="
                mt-1 text-sm leading-tight
                text-[#121212] sm:text-base
              "
            >
              Partner Institutions
            </p>

            <p
              className="
                text-sm leading-tight
                text-[#121212] sm:text-base
              "
            >
              Across Top Destinations
            </p>

          </div>

          {/* =====================================
              DESTINATION FLAG IMAGES
          ===================================== */}

          <div
            className="
              flex flex-wrap items-center gap-2
              lg:justify-end lg:pl-7
            "
          >

            {destinations.map((destination, index) => (

              <span
                key={destination.name}
                style={{
                  transitionDelay: isVisible
                    ? `${250 + index * 65}ms`
                    : "0ms",
                }}
                className={`
                  group inline-flex items-center gap-2

                  rounded-md
                  border border-[#E8E8ED]
                  bg-white

                  px-2.5 py-1.5

                  text-xs text-[#333333]

                  shadow-[0_1px_3px_rgba(0,0,0,0.04)]

                  transition-all duration-700
                  ease-out

                  hover:-translate-y-1
                  hover:border-[#E84B37]
                  hover:shadow-md

                  motion-reduce:transform-none
                  motion-reduce:transition-none

                  ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }
                `}
              >

                {/* COUNTRY FLAG IMAGE */}

                <span
                  className="
                    relative flex h-[20px] w-[25px]
                    shrink-0 items-center
                    justify-center overflow-hidden
                    rounded-[3px]
                  "
                >
                  <Image
                    src={asset(destination.flag)}
                    alt={`${destination.name} flag`}
                    width={25}
                    height={20}
                    unoptimized
                    sizes="25px"
                    className="
                      h-full w-full object-contain

                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  />
                </span>

                {/* COUNTRY NAME */}

                <span
                  className="
                    whitespace-nowrap
                    transition-colors duration-300
                    group-hover:text-[#1D297C]
                  "
                >
                  {destination.name}
                </span>

              </span>

            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
