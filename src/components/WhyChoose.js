
import Image from "next/image";
import { asset } from "@/lib/asset";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";

// BENEFIT CARDS
const benefits = [
  {
    id: 1,
    title: "Just ₹5 Lakhs Per year!",
    subtitle: "Affordable Course Fees Starting from",
    image: "/benefits/affordable-fees.png",
    alt: "Affordable international education",
    subtitleFirst: true,
  },
  {
    id: 2,
    title: "Up to 50%",
    subtitle: "Scholarships",
    image: "/benefits/scholarship.png",
    alt: "Scholarship opportunities",
    subtitleFirst: false,
  },
  {
    id: 3,
    title: "Lightning Fast",
    subtitle: "Offer Letters",
    image: "/benefits/offer-letter.png",
    alt: "Fast university offer letters",
    subtitleFirst: false,
  },
  {
    id: 4,
    title: "Instant Profile Assessment",
    subtitle: "And Comprehensive Guidance",
    image: "/benefits/profile-assessment.png",
    alt: "Student profile assessment",
    subtitleFirst: false,
  },
  {
    id: 5,
    title: "Meet Face-to-Face",
    subtitle: "with Study Abroad Experts",
    image: "/benefits/study-abroad-expert.png",
    alt: "Study abroad counselling",
    subtitleFirst: false,
  },
  {
    id: 6,
    title: "No IELTS/ PTE",
    subtitle: "For Select Institutions",
    image: "/benefits/no-ielts-pte.png",
    alt: "English language test exemptions",
    subtitleFirst: false,
  },
];

// UNIVERSITY LOGOS
const universities = [
  {
    name: "Curtin University",
    image: "/universities/curtin-university.png",
  },
  {
    name: "Asia e University",
    image: "/universities/asia-e-university.png",
  },
  {
    name: "MAHSA University",
    image: "/universities/mahsa-university.png",
  },
  {
    name: "Asia Pacific University",
    image: "/universities/apu.png",
  },
  {
    name: "INTI International University",
    image: "/universities/inti-university.png",
  },
  {
    name: "SEGi University",
    image: "/universities/segi-university.png",
  },
  {
    name: "University of Wollongong Malaysia",
    image: "/universities/uow-malaysia.png",
  },
  {
    name: "LSBF College",
    image: "/universities/lsbf-college.png",
  },
  {
    name: "Manipal Academy of Higher Education",
    image: "/universities/manipal.png",
  },
  {
    name: "University of Wollongong in Dubai",
    image: "/universities/uow-dubai.png",
  },
  {
    name: "University of Europe for Applied Sciences",
    image: "/universities/university-of-europe.png",
  },
  {
    name: "Middlesex University",
    image: "/universities/middlesex-university.png",
  },]
// BENEFIT CARD COMPONENT
function BenefitCard({ benefit }) {
  return (
    <div
      className="
        group relative flex
        h-full min-h-[90px] min-w-0
        items-center justify-between
        gap-2 overflow-hidden
        rounded-[12px]
        border border-[#E3E3E3]
        bg-[#F9F8F5]
        px-4 py-3
        shadow-[inset_0_0_5px_rgba(0,0,0,0.025),0_1px_4px_rgba(0,0,0,0.07)]
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-[#EFBBB2]
        hover:shadow-[0_5px_15px_rgba(0,0,0,0.08)]
        sm:min-h-[100px]
      "
    >
      {/* BENEFIT TEXT */}
      <div className="relative z-10 min-w-0 flex-1">

        {benefit.subtitleFirst && (
          <p
            className="
              mb-0.5
              text-[11px] font-normal
              leading-[1.35]
              text-[#414141]
              sm:text-[12px]
            "
          >
            {benefit.subtitle}
          </p>
        )}

        <h3
          className="
            text-[15px] font-bold
            leading-[1.2]
            tracking-[-0.015em]
            text-[#F04432]
            sm:text-[17px]
            xl:text-[19px]
          "
        >
          {benefit.title}
        </h3>

        {!benefit.subtitleFirst && (
          <p
            className="
              mt-0.5
              text-[11px] font-normal
              leading-[1.35]
              text-[#414141]
              sm:text-[12px]
            "
          >
            {benefit.subtitle}
          </p>
        )}

      </div>

      {/* BENEFIT ICON */}
      <div
        className="
          relative
          h-[48px] w-[48px]
          shrink-0
          sm:h-[60px] sm:w-[60px]
          xl:h-[65px] xl:w-[65px]
        "
      >
        <Image
          src={asset(benefit.image)}
          alt={benefit.alt}
          fill
          sizes="(max-width: 640px) 48px, 65px"
          className="
            select-none object-contain
            transition-transform duration-300
            group-hover:scale-110
          "
        />
      </div>
    </div>
  );
}

// MAIN WHY CHOOSE COMPONENT
export default function WhyChoose() {
  return (
    <section
      id="why"
      aria-labelledby="why-choose-title"
      className="
        relative w-full
        bg-[#F7F7F7]
        py-10
        sm:py-12
        lg:py-16
      "
    >
      {/* MAIN CONTENT CONTAINER */}
      <div
        className="
          mx-auto grid
          w-full max-w-[1200px]
          grid-cols-1
          items-center
          gap-8 px-5
          sm:px-8
          lg:grid-cols-[1.7fr_1fr]
          lg:gap-10 lg:px-10
          xl:gap-12
        "
      >
        {/* LEFT COLUMN */}
        <div className="w-full min-w-0">

          {/* SECTION HEADING */}
          <Reveal>
            <h2
              id="why-choose-title"
              className="
                mb-5
                text-[24px]
                font-bold
                leading-[1.2]
                tracking-[-0.025em]
                text-[#161616]
                sm:text-[28px]
                lg:text-[30px]
                xl:text-[32px]
              "
            >
              Why Attend the
              <br />
              Malaysia &amp; Dubai Admission Day?
            </h2>
          </Reveal>

          {/* BENEFITS SECTION */}
          <div className="flex flex-col gap-3">

            {/* ROW 01 - LARGE + SMALL */}
            <div
              className="
                grid grid-cols-1 gap-3
                sm:grid-cols-[1.5fr_1fr]
              "
            >
              <Reveal
                delay={0}
                className="h-full min-w-0"
              >
                <BenefitCard benefit={benefits[0]} />
              </Reveal>

              <Reveal
                delay={100}
                className="h-full min-w-0"
              >
                <BenefitCard benefit={benefits[1]} />
              </Reveal>
            </div>

            {/* ROW 02 - SMALL + LARGE */}
            <div
              className="
                grid grid-cols-1 gap-3
                sm:grid-cols-[1fr_1.5fr]
              "
            >
              <Reveal
                delay={150}
                className="h-full min-w-0"
              >
                <BenefitCard benefit={benefits[2]} />
              </Reveal>

              <Reveal
                delay={250}
                className="h-full min-w-0"
              >
                <BenefitCard benefit={benefits[3]} />
              </Reveal>
            </div>

            {/* ROW 03 - LARGE + SMALL */}
            <div
              className="
                grid grid-cols-1 gap-3
                sm:grid-cols-[1.5fr_1fr]
              "
            >
              <Reveal
                delay={300}
                className="h-full min-w-0"
              >
                <BenefitCard benefit={benefits[4]} />
              </Reveal>

              <Reveal
                delay={400}
                className="h-full min-w-0"
              >
                <BenefitCard benefit={benefits[5]} />
              </Reveal>
            </div>

          </div>

          {/* UNIVERSITY LOGOS SECTION */}
          <Reveal delay={150} className="mt-4">
            <div
              className="
                w-full
                rounded-[18px]
                border border-[#E5E5E5]
                bg-white
                p-4
                shadow-[0_2px_8px_rgba(0,0,0,0.06)]
                sm:p-5
                lg:p-6
              "
            >
              {/* UNIVERSITY SECTION HEADING */}
              <h3
                className="
                  mb-5
                  text-[15px]
                  font-medium
                  leading-tight
                  text-[#333333]
                  sm:text-[17px]
                  lg:text-[18px]
                "
              >
                Explore &amp; Apply to These Top Institutions!
              </h3>

              {/* UNIVERSITY LOGO GRID */}
              <div
                className="
                  grid grid-cols-2
                  items-center
                  gap-x-4 gap-y-5
                  sm:grid-cols-4
                  sm:gap-x-4 sm:gap-y-6
                "
              >
                {universities.map((university) => (
                  <div
                    key={university.name}
                    className="
                      group relative
                      flex h-[58px]
                      w-full min-w-0
                      items-center justify-center
                      sm:h-[60px]
                      lg:h-[64px]
                    "
                  >
                    <Image
                      src={asset(university.image)}
                      alt={university.name}
                      fill
                      sizes="(max-width: 640px) 40vw, 150px"
                      className="
                        select-none
                        object-contain
                        transition-transform duration-300
                        group-hover:scale-105
                      "
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

        </div>

        {/* RIGHT COLUMN - REGISTRATION FORM */}
        <Reveal
          id="register"
          delay={200}
          className="
            w-full min-w-0
            scroll-mt-24
            lg:self-center
          "
        >
          {/* FORM CONTAINER */}
          <div
            className="
              mx-auto
              w-full max-w-[420px]
              rounded-[12px]
              border border-[#EEEEEE]
              bg-[#FDFDFD]
              p-5
              shadow-[0_3px_18px_rgba(0,0,0,0.07)]
              sm:p-6
              lg:p-5
              xl:p-6
            "
          >
            {/* EXISTING LEAD FORM COMPONENT */}
            <LeadForm />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
