
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GraduationCap, ArrowRight } from "lucide-react";

const scholarships = [
  {
    title: "Government-funded Scholarships",
    description:
      "Explore funding programmes offered by national governments to support eligible international students.",
  },
  {
    title: "University Merit Scholarships",
    description:
      "Get rewarded for your academic achievements through scholarships offered directly by universities.",
  },
  {
    title: "Faculty-Specific Awards",
    description:
      "Discover funding opportunities available for students pursuing selected courses, faculties or academic disciplines.",
  },
  {
    title: "Tuition Fee Reductions & Waivers",
    description:
      "Reduce your education costs through eligible tuition discounts, partial fee waivers and university grants.",
  },
  {
    title: "Research Scholarships & Funding",
    description:
      "Explore financial support for postgraduate research, doctoral studies and academic projects.",
  },
];

export default function ScholarshipsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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
      id="scholarships"
      aria-labelledby="scholarships-title"
      className="w-full overflow-hidden bg-[#FDFDFD] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">

        <div
          className="
            grid grid-cols-1 items-center
            gap-10 lg:grid-cols-[1.65fr_0.75fr]
            lg:gap-12
          "
        >
          {/* LEFT CONTENT */}
          <div
            className={`
              w-full min-w-0
              transition-all duration-[1000ms]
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
            {/* HEADING */}
            <h2
              id="scholarships-title"
              className="
                text-[26px] font-bold
                leading-tight text-[#1D297C]
                sm:text-[32px]
                lg:text-[34px]
              "
            >
              Scholarships at Deakin University
            </h2>

            {/* INTRODUCTION */}
            <p
              className="
                mt-3 max-w-[720px]
                text-[13px] leading-[1.6]
                text-[#555555]
                sm:text-[14px]
              "
            >
              Make your international education plans more achievable
              with scholarship opportunities across leading study
              destinations. Depending on your academic profile and
              eligibility, you may be able to explore:
            </p>

            {/* SCHOLARSHIP GRID */}
            <div
              className="
                mt-7 grid grid-cols-1
                gap-x-8 gap-y-7
                sm:grid-cols-2
              "
            >
              {scholarships.map((item, index) => (
                <div
                  key={item.title}
                  style={{
                    transitionDelay: isVisible
                      ? `${200 + index * 110}ms`
                      : "0ms",
                  }}
                  className={`
                    group flex items-start gap-3
                    transition-all duration-700
                    ease-out

                    motion-reduce:transform-none
                    motion-reduce:transition-none

                    ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }
                  `}
                >
                  {/* ICON */}
                  <div
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-full bg-[#E84B37]
                      text-white
                      transition-all duration-300

                      group-hover:-translate-y-1
                      group-hover:scale-110
                      group-hover:shadow-[0_8px_18px_rgba(232,75,55,0.25)]
                    "
                  >
                    <GraduationCap
                      size={19}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  {/* TEXT */}
                  <div className="min-w-0">
                    <h3
                      className="
                        text-[15px] font-bold
                        leading-[1.3]
                        text-[#E84B37]
                        sm:text-[16px]
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-1 text-[12px]
                        leading-[1.55]
                        text-[#666666]
                        sm:text-[13px]
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* DISCLAIMER */}
            <p
              className="
                mt-8 max-w-[700px]
                text-[12px] leading-[1.6]
                text-[#666666]
                sm:text-[13px]
              "
            >
              Your eligibility depends on the scholarship, institution,
              course and application cycle. Our team can help you
              identify opportunities worth exploring.
            </p>

            {/* CTA */}
            <a
              href="#register"
              className="
                group mt-4 inline-flex
                items-center justify-center gap-3
                rounded-xl border border-[#E84B37]
                bg-transparent px-5 py-3

                text-[13px] font-semibold
                text-[#E84B37]

                transition-all duration-300

                hover:-translate-y-0.5
                hover:bg-[#E84B37]
                hover:text-white
                hover:shadow-[0_10px_25px_rgba(232,75,55,0.18)]
              "
            >
              Book a FREE Consultation

              <ArrowRight
                size={16}
                strokeWidth={2}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </a>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className={`
              relative mx-auto flex w-full
              max-w-[360px]
              items-center justify-center

              transition-all duration-[1200ms]
              ease-[cubic-bezier(0.22,1,0.36,1)]
              delay-200

              motion-reduce:transform-none
              motion-reduce:transition-none

              ${
                isVisible
                  ? "translate-x-0 scale-100 opacity-100"
                  : "translate-x-12 scale-95 opacity-0"
              }
            `}
          >
            <Image
              src="/scholarship-globe.webp"
              alt="Illustration of a graduation cap on a globe, an open book and scholarship coins"
              width={520}
              height={520}
              sizes="(max-width: 640px) 80vw, 360px"
              className="
                h-auto w-full
                object-contain
                drop-shadow-[0_15px_25px_rgba(0,0,0,0.08)]
                transition-transform duration-700
                hover:scale-105
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
