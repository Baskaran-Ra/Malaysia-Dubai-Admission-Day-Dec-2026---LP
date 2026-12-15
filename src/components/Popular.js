
import Image from "next/image";
import Reveal from "./Reveal";
import { asset } from "@/lib/asset";

import {
  HardHat,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  IdCard,
  Award,
  Languages,
  UsersRound,
  Palette,
  HeartPulse,
  ArrowRight,
} from "lucide-react";

/* ==========================================
   DOCUMENT DATA
========================================== */

const documentItems = [
  {
    name: "Academic documents & transcripts",
    icon: GraduationCap,
  },
  {
    name: "Passport",
    icon: IdCard,
  },
  {
    name: "Certificates",
    icon: Award,
  },
  {
    name: "IELTS/PTE certificate (if available)",
    icon: Languages,
  },
  {
    name: "Job experience certificate (if any)",
    icon: BriefcaseBusiness,
  },
];

/* ==========================================
   COURSE DATA
========================================== */

const courseItems = [
  {
    name: "Engineering & Technology",
    icon: HardHat,
  },
  {
    name: "Computer Science & IT",
    icon: Code2,
  },
  {
    name: "Business & Management",
    icon: BriefcaseBusiness,
  },
  {
    name: "Social Sciences",
    icon: UsersRound,
  },
  {
    name: "Art, Design & Creative Media",
    icon: Palette,
  },
  {
    name: "Health & Allied Sciences",
    icon: HeartPulse,
  },
];

/* ==========================================
   DOCUMENT CHIP COMPONENT
========================================== */

function DocumentChip({ label, Icon }) {
  return (
    <div
      className="
        group inline-flex
        items-center justify-start
        gap-2.5
        rounded-[7px]
        border border-[#E9E9E9]
        bg-white
        px-3 py-2.5
        text-[11px] font-normal
        leading-[1.4]
        text-[#333333]
        shadow-[0_2px_6px_rgba(0,0,0,0.05)]
        transition-all duration-300
        hover:-translate-y-0.5
        hover:bg-[#FFF8F5]
        hover:shadow-md
        sm:px-4
        sm:text-[12px]
      "
    >
      <Icon
        size={19}
        strokeWidth={1.4}
        aria-hidden="true"
        className="
          shrink-0 text-[#F04432]
          transition-transform duration-300
          group-hover:scale-110
        "
      />

      <span>{label}</span>
    </div>
  );
}

/* ==========================================
   COURSE CHIP COMPONENT
========================================== */

function CourseChip({ label, Icon }) {
  return (
    <div
      className="
        group inline-flex
        w-fit max-w-full
        items-center gap-2.5
        rounded-[8px]
        border border-[#E4E4E4]
        bg-[#FCFCFC]
        px-3 py-2.5
        text-[11px] font-normal
        leading-[1.4]
        text-[#333333]
        shadow-[0_2px_5px_rgba(0,0,0,0.06)]
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-[#F04432]/40
        hover:bg-white
        hover:shadow-md
        sm:px-3.5
        sm:text-[12px]
      "
    >
      <Icon
        size={19}
        strokeWidth={1.4}
        aria-hidden="true"
        className="
          shrink-0 text-[#F04432]
          transition-transform duration-300
          group-hover:scale-110
        "
      />

      <span>{label}</span>
    </div>
  );
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function PopularCoursesSection() {
  return (
    <div className="relative w-full overflow-hidden">

      {/* =====================================
          DOCUMENTS SECTION
      ===================================== */}

      <section
        id="documents"
        aria-labelledby="documents-title"
        className="
          relative w-full
          bg-[#06215F]
          py-10
          sm:py-12
          lg:py-14
        "
      >
        <div
          className="
            mx-auto w-full
            max-w-[1200px]
            px-5 text-center
            sm:px-8
            lg:px-12
          "
        >

          {/* DOCUMENTS HEADING */}

          <Reveal>
            <h2
              id="documents-title"
              className="
                text-[23px]
                font-bold
                leading-tight
                tracking-[-0.015em]
                text-white
                sm:text-[27px]
                lg:text-[30px]
              "
            >
              Bring These Documents for a Smooth Experience
            </h2>

            <p
              className="
                mt-3
                text-[12px]
                font-normal
                leading-relaxed
                text-white/85
                sm:text-[13px]
              "
            >
              These will help you apply on spot and claim your
              rewards!
            </p>
          </Reveal>

          {/* DOCUMENT CARDS */}

          <Reveal delay={100}>
            <div
              className="
                mx-auto mt-6
                flex max-w-[850px]
                flex-col items-center
                gap-3
              "
            >

              {/* FIRST ROW - THREE DOCUMENTS */}

              <div
                className="
                  flex flex-wrap
                  items-center justify-center
                  gap-2.5 sm:gap-4
                "
              >
                {documentItems.slice(0, 3).map((document) => (
                  <DocumentChip
                    key={document.name}
                    label={document.name}
                    Icon={document.icon}
                  />
                ))}
              </div>

              {/* SECOND ROW - TWO DOCUMENTS */}

              <div
                className="
                  flex flex-wrap
                  items-center justify-center
                  gap-2.5 sm:gap-4
                "
              >
                {documentItems.slice(3).map((document) => (
                  <DocumentChip
                    key={document.name}
                    label={document.name}
                    Icon={document.icon}
                  />
                ))}
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* =====================================
          POPULAR COURSES SECTION
      ===================================== */}

      <section
        id="popular-courses"
        aria-labelledby="popular-courses-title"
        className="
          relative w-full
          overflow-hidden
          bg-[#F7F7F7]
          py-10
          sm:py-12
          lg:py-14
        "
      >
        <div
          className="
            mx-auto w-full
            max-w-[1200px]
            px-5
            sm:px-8
            lg:px-12
          "
        >
          <div
            className="
              grid grid-cols-1
              items-center gap-8
              lg:grid-cols-[0.95fr_1.05fr]
              lg:gap-12
            "
          >

            {/* =====================================
                LEFT SIDE COURSE CONTENT
            ===================================== */}

            <Reveal className="w-full min-w-0">

              {/* SECTION HEADING */}

              <h2
                id="popular-courses-title"
                className="
                  max-w-[500px]
                  text-[23px]
                  font-bold
                  leading-[1.2]
                  tracking-[-0.015em]
                  text-[#1D297C]
                  sm:text-[26px]
                  lg:text-[28px]
                "
              >
                Popular Courses Chosen by Other Study
                Abroad Aspirants
              </h2>

              {/* SECTION DESCRIPTION */}

              <p
                className="
                  mt-3
                  max-w-[480px]
                  text-[12px]
                  font-normal
                  leading-[1.6]
                  text-[#444444]
                  sm:text-[13px]
                "
              >
                Choose from a wide range of courses designed
                to boost your career prospects.
              </p>

              {/* COURSE GRID */}

              <div
                className="
                  mt-6
                  grid grid-cols-1
                  items-start
                  gap-x-4 gap-y-3
                  min-[480px]:grid-cols-2
                "
              >
                {courseItems.map((course) => (
                  <CourseChip
                    key={course.name}
                    label={course.name}
                    Icon={course.icon}
                  />
                ))}
              </div>

              {/* ADDITIONAL INFORMATION */}

              <p
                className="
                  mt-6
                  max-w-[350px]
                  text-[12px]
                  font-normal
                  leading-[1.5]
                  text-[#777777]
                  sm:text-[13px]
                "
              >
                That’s not all! Institutions offer various
                courses that meet the career aspirations
                of every individual.
              </p>

              {/* EXPLORE MORE BUTTON */}

              <div className="mt-3">
                <a
                  href="#register"
                  className="
                    group inline-flex
                    items-center justify-center
                    gap-2.5
                    rounded-[8px]
                    bg-[#EB4630]
                    px-4 py-2.5
                    text-[12px]
                    font-semibold
                    text-white
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#D93A25]
                    hover:shadow-lg
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#EB4630]
                  "
                >
                  Explore more

                  <ArrowRight
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  />
                </a>
              </div>

            </Reveal>

            {/* =====================================
                RIGHT SIDE GRADUATION IMAGE
            ===================================== */}

            <Reveal
              delay={150}
              className="relative mx-auto w-full min-w-0"
            >
              <div
                className="
                  relative isolate
                  flex w-full
                  min-h-[260px]
                  items-center justify-center
                  overflow-hidden
                  sm:min-h-[330px]
                  lg:min-h-[350px]
                  xl:min-h-[380px]
                "
              >

                {/* PFEC BRAND DIAGONAL STRIPES */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-0 z-0
                    flex items-center justify-center
                  "
                >
                  <div
                    className="
                      flex h-[76%] w-[82%]
                      items-stretch
                      gap-[5%]
                      skew-x-[-18deg]
                    "
                  >

                    {/* FIRST STRIPE */}

                    <div
                      className="
                        h-full flex-1
                        bg-[#7067BD]
                      "
                    />

                    {/* SECOND STRIPE */}

                    <div
                      className="
                        h-full flex-1
                        bg-[#B7B3D4]
                      "
                    />

                    {/* THIRD STRIPE */}

                    <div
                      className="
                        h-full flex-1
                        bg-[#DAD9EB]
                      "
                    />

                  </div>
                </div>

                {/* GRADUATION CAP & DIPLOMA IMAGE */}

                <div
                  className="
                    relative z-10
                    mx-auto
                    w-[58%]
                    max-w-[350px]
                    motion-safe:animate-[courseGraduateFloat_6s_ease-in-out_infinite]
                  "
                >
                  <Image
                    src={asset("/graduation-cap-diploma.png")}
                    alt="Graduation cap with a golden tassel and rolled diploma"
                    width={700}
                    height={700}
                    unoptimized
                    sizes="(max-width: 640px) 60vw, 350px"
                    className="
                      block h-auto w-full
                      select-none object-contain
                    "
                  />
                </div>

              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =====================================
          IMAGE FLOAT ANIMATION
      ===================================== */}

      <style>{`
        @keyframes courseGraduateFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>

    </div>
  );
}
