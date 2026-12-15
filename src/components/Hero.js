
import Image from "next/image";
import { asset } from "@/lib/asset";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="
        relative isolate
        w-full overflow-hidden
        rounded-none
        bg-[#1563AC]
      "
    >
      {/* MAIN HERO CONTAINER */}
      <div
        className="
          relative mx-auto
          flex w-full flex-col
          lg:min-h-[480px]
          xl:min-h-[520px]
          2xl:min-h-[580px]
        "
      >
        {/* RIGHT SIDE BANNER IMAGE */}
        <div
          className="
            relative order-2
            h-[260px] w-full
            sm:h-[360px]
            md:h-[420px]
            lg:absolute lg:inset-y-0 lg:right-0
            lg:h-full lg:w-[56%]
          "
        >
          <Image
            src={asset("/malaysia-dubai-banner.webp")}
            alt="International students with iconic landmarks from Malaysia and Dubai"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 56vw"
            className="
              select-none
              object-cover object-center
              motion-safe:animate-[heroImageEnter_1000ms_ease-out_both]
            "
          />

          {/* DESKTOP GRADIENT BLENDING */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              hidden lg:block
              bg-[linear-gradient(90deg,#1563AC_0%,rgba(21,99,172,0.65)_15%,rgba(21,99,172,0)_45%)]
            "
          />

          {/* MOBILE GRADIENT BLENDING */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              bg-gradient-to-b
              from-[#1563AC]
              via-transparent
              to-transparent
              lg:hidden
            "
          />
        </div>

        {/* CONTENT CONTAINER */}
        <div
          className="
            relative z-20 order-1
            mx-auto flex w-full
            max-w-[1440px]
            flex-1 items-center
          "
        >
          {/* LEFT HERO CONTENT */}
          <div
            className="
              flex w-full flex-col
              justify-center
              px-6 py-10
              sm:px-10 sm:py-12
              lg:w-[57%]
              lg:px-12 lg:py-12
              xl:px-16
              2xl:px-20
            "
          >
            {/* REGISTER FOR */}
            <p
              className="
                mb-2
                text-[14px]
                font-medium uppercase
                tracking-[0.42em]
                text-white
                sm:text-[18px]
                lg:text-[21px]
                xl:text-[24px]
                motion-safe:animate-[heroFadeUp_800ms_ease-out_both]
              "
            >
              Register for
            </p>

            {/* MAIN HEADING */}
            <h1
              id="hero-title"
              className="
                font-display font-normal uppercase
                text-[clamp(3rem,4.8vw,5rem)]
                leading-[1]
                tracking-[-0.015em]
                text-white
                motion-safe:animate-[heroFadeUp_800ms_ease-out_100ms_both]
              "
            >
              Malaysia &amp; Dubai
            </h1>

            {/* ADMISSION DAY AND FLAGS */}
            <div
              className="
                mt-2 flex flex-wrap
                items-center gap-3
                sm:gap-4
                motion-safe:animate-[heroFadeUp_800ms_ease-out_200ms_both]
              "
            >
              <h2
                className="
                  text-[clamp(2rem,2.8vw,2.75rem)]
                  font-normal
                  leading-tight
                  tracking-[-0.02em]
                  text-white
                "
              >
                Admission Day
              </h2>

              {/* COUNTRY FLAGS */}
              <div className="flex shrink-0 items-center gap-2">

                {/* MALAYSIA FLAG */}
                <Image
                  src={asset("/flags/malaysia.png")}
                  alt="Malaysia flag"
                  width={72}
                  height={36}
                  className="
                    h-[23px] w-[46px]
                    select-none object-contain
                    sm:h-[28px] sm:w-[56px]
                    xl:h-[34px] xl:w-[68px]
                  "
                />

                {/* UAE FLAG */}
                <Image
                  src={asset("/flags/uae.png")}
                  alt="United Arab Emirates flag"
                  width={72}
                  height={36}
                  className="
                    h-[23px] w-[46px]
                    select-none object-contain
                    sm:h-[28px] sm:w-[56px]
                    xl:h-[34px] xl:w-[68px]
                  "
                />
              </div>
            </div>

            {/* HERO DESCRIPTION */}
            <p
              className="
                mt-5
                max-w-[520px]
                text-sm font-normal
                leading-relaxed
                text-[#C6DFF5]
                sm:text-base
                lg:text-[17px]
                xl:text-[19px]
                lg:leading-[1.45]
                motion-safe:animate-[heroFadeUp_800ms_ease-out_300ms_both]
              "
            >
              Explore Globally Recognized degrees, exciting
              scholarships at renowned institutions!
            </p>

            {/* REGISTRATION BUTTON */}
            <div
              className="
                mt-6 flex items-center
                motion-safe:animate-[heroFadeUp_800ms_ease-out_400ms_both]
              "
            >
              <a
                href="#register"
                className="
                  group inline-flex
                  items-center justify-center
                  gap-3
                  rounded-none
                  bg-[#EB4630]
                  px-5 py-3
                  text-[13px]
                  font-bold text-white
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#D93A25]
                  hover:shadow-lg
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                  sm:text-sm
                "
              >
                Register for FREE

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* EVENT DETAILS */}
            <div
              className="
                mt-7 grid grid-cols-1
                gap-5
                sm:grid-cols-2
                sm:gap-5
                lg:mt-8
                xl:gap-7
                motion-safe:animate-[heroFadeUp_800ms_ease-out_500ms_both]
              "
            >
              {/* EVENT DATE AND TIME */}
              <div className="flex items-start gap-3">

                {/* CALENDAR ICON */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="
                    mt-0.5
                    h-7 w-7 shrink-0
                    text-[#D8EBFF]
                    sm:h-8 sm:w-8
                  "
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="2"
                  />
                  <path d="M16 3v4" />
                  <path d="M8 3v4" />
                  <path d="M3 10h18" />
                </svg>

                <div>
                  <p
                    className="
                      font-display font-normal uppercase
                      text-[19px]
                      leading-tight
                      text-white
                      sm:text-[21px]
                      xl:text-[25px]
                    "
                  >
                    MON | 21 DEC 2026
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-[#D8EBFF]
                      sm:text-[13px]
                      xl:text-sm
                    "
                  >
                    11:30AM - 4:30PM
                  </p>
                </div>
              </div>

              {/* EVENT VENUE */}
              <div className="flex items-start gap-3">

                {/* LOCATION ICON */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="
                    mt-0.5
                    h-7 w-7 shrink-0
                    text-[#D8EBFF]
                    sm:h-8 sm:w-8
                  "
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>

                <div>
                  <p
                    className="
                      font-display font-normal uppercase
                      text-[19px]
                      leading-tight
                      text-white
                      sm:text-[21px]
                      xl:text-[25px]
                    "
                  >
                    PFEC GLOBAL OFFICE
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-[#D8EBFF]
                      sm:text-[13px]
                      xl:text-sm
                    "
                  >
                    A J C Bose Road, Kolkata
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPONENT ANIMATIONS */}
      <style>{`
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroImageEnter {
          from {
            opacity: 0;
            transform: scale(1.035);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
