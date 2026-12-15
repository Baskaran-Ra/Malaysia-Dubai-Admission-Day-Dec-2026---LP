
"use client";

import { useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { ArrowRight } from "lucide-react";

/* ==========================================
   DESTINATION TAB DATA

   Add desktop and mobile images to:
   public/institutions/
========================================== */

const destinations = [
  {
    id: "australia",
    name: "Australia",
    desktopImage: "/institutions/australia-desktop.webp",
    mobileImage: "/institutions/australia-mobile.webp",
  },
  {
    id: "uk",
    name: "UK",
    desktopImage: "/institutions/uk-desktop.webp",
    mobileImage: "/institutions/uk-mobile.webp",
  },
  {
    id: "canada",
    name: "Canada",
    desktopImage: "/institutions/canada-desktop.webp",
    mobileImage: "/institutions/canada-mobile.webp",
  },
  {
    id: "usa",
    name: "USA",
    desktopImage: "/institutions/usa-desktop.webp",
    mobileImage: "/institutions/usa-mobile.webp",
  },
  {
    id: "ireland",
    name: "Ireland",
    desktopImage: "/institutions/ireland-desktop.webp",
    mobileImage: "/institutions/ireland-mobile.webp",
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    desktopImage: "/institutions/new-zealand-desktop.webp",
    mobileImage: "/institutions/new-zealand-mobile.webp",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    desktopImage: "/institutions/malaysia-desktop.webp",
    mobileImage: "/institutions/malaysia-mobile.webp",
  },
  {
    id: "others",
    name: "Others",
    desktopImage: "/institutions/others-desktop.webp",
    mobileImage: "/institutions/others-mobile.webp",
  },
];

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function InstitutionsSection() {
  const [activeTab, setActiveTab] = useState("australia");

  const activeDestination =
    destinations.find((item) => item.id === activeTab) ||
    destinations[0];

  const scrollToForm = () => {
    const formSection = document.getElementById("register");

    if (formSection) {
      formSection.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="partner-institutions"
      aria-labelledby="institutions-heading"
      className="
        w-full bg-[#FDFDFD]
        py-12 sm:py-16 lg:py-20
      "
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">

        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <div className="text-center">
          <h2
            id="institutions-heading"
            className="
              text-[22px] font-bold
              leading-tight text-[#1D297C]
              sm:text-[28px]
              lg:text-[32px]
            "
          >
            Apply to Renowned Institutions Across 11 Countries
          </h2>
        </div>

        {/* =====================================
            DESTINATION TABS
        ===================================== */}

        <div
          className="
            mx-auto mt-7
            max-w-[1100px]
            overflow-x-auto
            pb-2
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          <div
            role="tablist"
            aria-label="Study destinations"
            className="
              flex w-max min-w-full
              items-center gap-2
              sm:justify-center sm:gap-3
            "
          >
            {destinations.map((destination) => {
              const isActive = activeTab === destination.id;

              return (
                <button
                  key={destination.id}
                  type="button"
                  role="tab"
                  id={`tab-${destination.id}`}
                  aria-selected={isActive}
                  aria-controls="institutions-panel"
                  onClick={() => setActiveTab(destination.id)}
                  className={`
                    shrink-0 rounded-[7px]
                    px-4 py-2
                    text-[12px] font-medium
                    whitespace-nowrap
                    transition-all duration-300
                    sm:px-5 sm:text-[13px]

                    ${
                      isActive
                        ? "bg-[#1D297C] font-semibold text-white shadow-[0_4px_12px_rgba(29,41,124,0.18)]"
                        : "bg-transparent text-[#333333] hover:bg-[#F0EFFA] hover:text-[#1D297C]"
                    }
                  `}
                >
                  {destination.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================
            ACTIVE DESTINATION IMAGE
        ===================================== */}

        <div
          id="institutions-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          key={activeTab}
          className="
            mx-auto mt-5
            w-full max-w-[1250px]
            animate-[institutionFade_450ms_ease-out_both]
          "
        >
          {/* DESKTOP IMAGE */}

          <div className="hidden w-full sm:block">
            <Image
              src={asset(activeDestination.desktopImage)}
              alt={`${activeDestination.name} partner universities and institutions`}
              width={1400}
              height={900}
              unoptimized
              sizes="(max-width: 1400px) 100vw, 1250px"
              className="
                block h-auto w-full
                object-contain
              "
            />
          </div>

          {/* MOBILE IMAGE */}

          <div className="block w-full sm:hidden">
            <Image
              src={asset(activeDestination.mobileImage)}
              alt={`${activeDestination.name} partner universities and institutions`}
              width={750}
              height={1200}
              unoptimized
              sizes="100vw"
              className="
                block h-auto w-full
                object-contain
              "
            />
          </div>
        </div>

        {/* =====================================
            BOTTOM CTA
        ===================================== */}

        <div
          className="
            mx-auto mt-8 flex
            max-w-[700px]
            flex-col items-center
            text-center sm:mt-10
          "
        >
          <h3
            className="
              text-[13px] font-bold
              text-[#252525]
              sm:text-[15px]
            "
          >
            And Much More
          </h3>

          <p
            className="
              mt-3 text-[12px]
              leading-relaxed
              text-[#777777]
              sm:text-[13px]
            "
          >
            Get your profile assessed for these renowned institutions
            and apply with expert guidance for free.
          </p>

          <button
            type="button"
            onClick={scrollToForm}
            className="
              group mt-4 inline-flex
              min-h-[42px]
              items-center justify-center gap-2
              rounded-[8px]
              bg-[#E84B37]
              px-5 py-2.5

              text-[13px] font-semibold text-white

              transition-all duration-300

              hover:-translate-y-0.5
              hover:bg-[#CF3C2B]
              hover:shadow-[0_8px_20px_rgba(232,75,55,0.25)]

              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#E84B37]
            "
          >
            Get Started

            <ArrowRight
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="
                transition-transform duration-300
                group-hover:translate-x-1
              "
            />
          </button>
        </div>

      </div>

      {/* =====================================
          TAB IMAGE FADE ANIMATION
      ===================================== */}

      <style>{`
        @keyframes institutionFade {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #institutions-panel {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
