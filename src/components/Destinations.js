
import Image from "next/image";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import { asset } from "@/lib/asset";

/* ==========================================
   STUDY DESTINATIONS
   Images: public/destinations/
========================================== */

const studyDestinations = [
  {
    id: "australia",
    country: "Australia",
    image: "/destinations/australia.webp",
    alt: "Sydney Opera House and Harbour Bridge in Australia",
    benefits: [
      "Globally recognised universities and qualifications",
      "Up to 48 hours of work per fortnight during study periods for eligible students",
      "Post-study work opportunities for eligible graduates",
      "Practical learning and industry exposure",
    ],
  },
  {
    id: "uk",
    country: "UK",
    image: "/destinations/uk.webp",
    alt: "Big Ben and Houses of Parliament in London",
    benefits: [
      "World-renowned universities and internationally recognised qualifications",
      "One-year master's degree options at many universities",
      "Work up to 20 hours per week during term time for eligible students",
      "Graduate Route opportunities for eligible graduates",
    ],
  },
  {
    id: "canada",
    country: "Canada",
    image: "/destinations/canada.webp",
    alt: "Toronto skyline and CN Tower in Canada",
    benefits: [
      "Diverse universities, colleges and academic programmes",
      "Work up to 24 hours per week off campus during academic terms for eligible students",
      "Post-Graduation Work Permit opportunities for eligible graduates",
      "Scholarships, research funding and industry-focused programmes",
    ],
  },
  {
    id: "new-zealand",
    country: "New Zealand",
    image: "/destinations/new-zealand.webp",
    alt: "Auckland skyline and Sky Tower in New Zealand",
    benefits: [
      "Home to internationally recognised universities",
      "Part-time work opportunities for eligible students",
      "Post-study work opportunities for eligible graduates",
      "Strong opportunities in agriculture, technology, engineering and healthcare",
    ],
  },
  {
    id: "malaysia",
    country: "Malaysia",
    image: "/destinations/malaysia.webp",
    alt: "Petronas Twin Towers in Kuala Lumpur, Malaysia",
    benefits: [
      "International degrees at competitive tuition costs",
      "Wide range of English-taught programmes",
      "Flexible university intakes throughout the year",
      "International branch campuses and diverse academic options",
    ],
  },
  {
    id: "usa",
    country: "USA",
    image: "/destinations/usa.webp",
    alt: "Statue of Liberty and New York City skyline",
    benefits: [
      "Extensive choice of undergraduate and postgraduate programmes",
      "Advanced research and innovation opportunities",
      "Optional Practical Training (OPT) opportunities for eligible graduates",
      "Strong academic options in AI, technology, engineering and business",
    ],
  },
  {
    id: "ireland",
    country: "Ireland",
    image: "/destinations/ireland.webp",
    alt: "Historic architecture in Dublin, Ireland",
    benefits: [
      "Internationally recognised qualifications",
      "Work up to 20 hours per week during term time for eligible students",
      "Post-study work opportunities for eligible graduates",
      "Strong career-focused programmes in technology, finance and pharmaceuticals",
    ],
  },
  {
    id: "europe",
    country: "Europe",
    image: "/destinations/europe.webp",
    alt: "Eiffel Tower and Paris cityscape in Europe",
    benefits: [
      "Explore multiple study destinations across Europe",
      "Wide selection of English-taught degree programmes",
      "Different tuition options, including relatively low-cost public universities in some countries",
      "Opportunities across technology, engineering, business and sustainability",
    ],
  },
  {
    id: "japan",
    country: "Japan",
    image: "/destinations/japan.webp",
    alt: "Traditional Japanese pagoda with Mount Fuji",
    benefits: [
      "Globally recognised universities and specialised institutions",
      "English-taught and Japanese-taught degree options",
      "Scholarship opportunities for eligible international students",
      "Study opportunities in technology, engineering, robotics and business",
    ],
  },
];

/* ==========================================
   MAIN DESTINATIONS COMPONENT
========================================== */

export default function Destinations() {
  return (
    <section
      id="universities"
      aria-labelledby="destinations-title"
      className="bg-[#F8F8F8] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

        {/* SECTION HEADING */}

        <Reveal className="mx-auto max-w-5xl text-center">
          <h2
            id="destinations-title"
            className="
              text-[25px] font-bold
              leading-tight tracking-tight
              text-[#121212]
              sm:text-[32px]
              lg:text-[36px]
            "
          >
            <span className="text-[#1D297C]">
              Exceptional universities.
            </span>{" "}
            Global opportunities. Your choice.
          </h2>

          <p
            className="
              mx-auto mt-3 max-w-3xl
              text-[14px] leading-relaxed
              text-[#454545]
              sm:text-[15px]
            "
          >
            Explore our partner institutions among the world&apos;s
            top 100 and discover where your next academic chapter
            could take you.
          </p>
        </Reveal>

        {/* DESTINATION CARDS */}

        <div
          className="
            mt-10 grid grid-cols-1
            items-stretch gap-6
            sm:grid-cols-2
            lg:mt-12 lg:grid-cols-3
            lg:gap-6
          "
        >
          {studyDestinations.map((destination, index) => (
            <Reveal
              key={destination.id}
              delay={(index % 3) * 120}
              className="group h-full"
            >
              <article
                className="
                  relative flex h-full
                  flex-col overflow-hidden
                  rounded-[5px]
                  border border-[#EBEBEB]
                  bg-[#FDFDFD]

                  shadow-[0_2px_8px_rgba(0,0,0,0.06)]

                  transition-all duration-500
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  hover:-translate-y-2
                  hover:border-[#E84B37]/40
                  hover:shadow-[0_22px_45px_-15px_rgba(29,41,124,0.25)]
                "
              >
                {/* DESTINATION IMAGE */}

                <div
                  className="
                    relative h-[190px]
                    w-full overflow-hidden
                    sm:h-[205px]
                    lg:h-[215px]
                    xl:h-[230px]
                  "
                >
                  <Image
                    src={asset(destination.image)}
                    alt={destination.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="
                      object-cover

                      transition-transform
                      duration-700
                      ease-[cubic-bezier(0.22,1,0.36,1)]

                      group-hover:scale-110
                    "
                  />

                  {/* IMAGE HOVER OVERLAY */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0

                      bg-gradient-to-t
                      from-[#1D297C]/35
                      via-transparent
                      to-transparent

                      opacity-0
                      transition-opacity duration-500

                      group-hover:opacity-100
                    "
                  />
                </div>

                {/* CARD CONTENT */}

                <div
                  className="
                    flex flex-1 flex-col
                    px-4 pb-5 pt-3
                    sm:px-5 sm:pb-6
                  "
                >
                  {/* COUNTRY NAME */}

                  <h3
                    className="
                      text-[18px]
                      font-bold leading-snug
                      text-[#1D297C]

                      transition-colors duration-300

                      group-hover:text-[#E84B37]
                      sm:text-[19px]
                    "
                  >
                    {destination.country}
                  </h3>

                  {/* BENEFITS */}

                  <ul
                    className="
                      mt-2 list-disc
                      space-y-1 pl-5

                      text-[13px]
                      leading-[1.5]
                      text-[#555555]

                      sm:text-[13.5px]
                    "
                  >
                    {destination.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="
                          pl-0.5
                          transition-colors duration-300
                          group-hover:text-[#333333]
                        "
                      >
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  {/* BOTTOM HOVER ACCENT */}

                  <div
                    aria-hidden="true"
                    className="mt-auto pt-5"
                  >
                    <span
                      className="
                        block h-[2px] w-0
                        rounded-full bg-[#E84B37]

                        transition-all duration-500
                        ease-out group-hover:w-full
                      "
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* CONSULTATION CTA */}

        <Reveal
          className="
            mt-12 flex flex-col
            items-center gap-4 text-center
            sm:mt-14
          "
        >
          <p
            className="
              max-w-2xl
              text-[14px] leading-relaxed
              text-[#555555]
              sm:text-[15px]
            "
          >
            Our team of experts can provide free end-to-end
            assistance based on your profile.
          </p>

          <CtaButton
            variant="outline"
            size="lg"
            className="rounded-xl"
          >
            Book a FREE Consultation
          </CtaButton>
        </Reveal>

      </div>
    </section>
  );
}
