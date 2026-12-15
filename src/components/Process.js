
import Reveal from "./Reveal";

/* ==========================================
   PROCESS STEPS DATA
========================================== */

const steps = [
  {
    id: 1,
    title: "Explore Universities and Programs",
    text: "Discover participating universities and courses across popular disciplines that match your academic background.",
  },
  {
    id: 2,
    title: "Learn About Admission Process & Timelines",
    text: "Review entry requirements, essential documents, and upcoming intake cycles to plan your enrollment.",
  },
  {
    id: 3,
    title: "Explore Scholarships and Funding Options",
    text: "Find funding opportunities, eligibility criteria, and potential tuition fee reductions up to 50%*.",
  },
  {
    id: 4,
    title: "Submit Your Application",
    text: "Get practical guidance to prepare materials and officially submit your application during the event.",
  },
];

/* ==========================================
   PROCESS CARD COMPONENT
========================================== */

function ProcessCard({ step }) {
  return (
    <div
      className="
        group relative
        h-full min-h-[190px]
        overflow-hidden
        rounded-[20px]
        bg-[#F5F4FB]
        p-5
        transition-all duration-300
        hover:-translate-y-1
        hover:bg-[#F0EEFA]
        hover:shadow-[0_8px_24px_rgba(39,10,148,0.08)]
        sm:p-6
        lg:min-h-[220px]
      "
    >
      {/* STEP NUMBER */}
      <div
        className="
          flex h-10 w-10
          items-center justify-center
          rounded-[12px]
          bg-[#270A94]
          text-[20px]
          font-bold
          leading-none
          text-[#FFD52D]
          transition-transform duration-300
          group-hover:scale-110
          sm:h-11 sm:w-11
        "
      >
        {step.id}
      </div>

      {/* STEP TITLE */}
      <h3
        className="
          mt-4
          text-[16px]
          font-bold
          leading-[1.4]
          tracking-[-0.015em]
          text-[#151136]
          sm:text-[17px]
        "
      >
        {step.title}
      </h3>

      {/* STEP DESCRIPTION */}
      <p
        className="
          mt-3
          text-[13px]
          font-normal
          leading-[1.6]
          text-[#625E75]
          sm:text-[14px]
        "
      >
        {step.text}
      </p>
    </div>
  );
}

/* ==========================================
   MAIN PROCESS SECTION
========================================== */

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#FDFDFD]
        py-12
        sm:py-16
        lg:py-20
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto
          w-full
          max-w-[1320px]
          px-5
          sm:px-8
          lg:px-10
          xl:px-12
        "
      >
        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <div
          className="
            flex flex-col
            gap-4
            lg:flex-row
            lg:items-end
            lg:justify-between
            lg:gap-12
          "
        >
          {/* LEFT SIDE HEADING */}

          <Reveal className="w-full lg:max-w-[560px]">

            {/* SECTION LABEL */}
            <p
              className="
                mb-3
                text-[11px]
                font-extrabold
                uppercase
                tracking-[0.02em]
                text-[#270A94]
                sm:text-[12px]
              "
            >
              How It Works
            </p>

            {/* MAIN HEADING */}
            <h2
              id="process-title"
              className="
                text-[25px]
                font-bold
                leading-[1.15]
                tracking-[-0.025em]
                text-[#151136]
                sm:text-[28px]
                lg:text-[30px]
              "
            >
              Your plan, your goals. We
              <br className="hidden sm:block" />
              {" "}just make it happen.
            </h2>

          </Reveal>

          {/* RIGHT SIDE DESCRIPTION */}

          <Reveal
            delay={100}
            className="w-full lg:max-w-[320px]"
          >
            <p
              className="
                text-[13px]
                font-normal
                leading-[1.6]
                text-[#625E75]
                sm:text-[14px]
                lg:text-right
              "
            >
              We&apos;re here to assist you, not to change your
              plans. Four steps from first chat to take-off.
            </p>
          </Reveal>

        </div>

        {/* =====================================
            FOUR PROCESS CARDS
        ===================================== */}

        <ol
          className="
            mt-8
            grid
            grid-cols-1
            items-stretch
            gap-4
            sm:mt-9
            sm:grid-cols-2
            lg:mt-10
            lg:grid-cols-4
            lg:gap-4
          "
        >
          {steps.map((step, index) => (
            <li
              key={step.id}
              className="h-full min-w-0"
            >
              <Reveal
                delay={index * 100}
                className="h-full"
              >
                <ProcessCard step={step} />
              </Reveal>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
