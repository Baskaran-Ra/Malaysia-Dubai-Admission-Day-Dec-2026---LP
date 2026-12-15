"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";

/* ==========================================
   TESTIMONIAL DATA
========================================== */

const testimonials = [
  {
    id: 1,
    name: "Yashveer Singh Mangat",
    quote: `Provide genuine guidance for the students great future my experience is very good all the staff members are very polite and straight forward to the point`,
  },
  {
    id: 2,
    name: "Sujal Patel",
    quote: `I had an excellent experience with PFEC Global, and I must say Jalpa Rathod has been truly outstanding. Her guidance and expertise throughout the entire study visa process were exceptional. What sets PFEC Global apart is its commitment to personalized service, and Jalpa ensured that every step was smooth and stress-free. I am genuinely grateful for her efforts in helping me achieve my study abroad dreams.`,
  },
  {
    id: 3,
    name: "Prathik M Shetty",
    quote: `Well let's say the one solution for everything is this place PFEC. where there is answer for your every question and that too any time. They did my visa filing for Germany without any charge. I repeat ‘without taking any FEE.’ Had many doubts which they cleared and helped a lot for filing visa, motivated and always positive. I would refer PFEC to everyone.`,
  },
];

const AUTOPLAY_MS = 5000;

/* ==========================================
   TESTIMONIAL CARD
========================================== */

function TestimonialCard({ testimonial }) {
  return (
    <article
      className="
        group flex h-full min-w-0
        flex-col justify-between
        rounded-[10px]
        border border-[#E8E8E8]
        bg-[#FDFDFD]
        p-5
        shadow-[0_1px_8px_rgba(0,0,0,0.08)]
        transition-all duration-300
        hover:border-[#DDDDDD]
        hover:shadow-[0_5px_18px_rgba(0,0,0,0.10)]
        sm:p-6
        lg:min-h-[300px]
      "
    >
      {/* REVIEW CONTENT */}
      <div
        className="
          whitespace-pre-line
          text-[12px]
          font-normal
          leading-[1.5]
          text-[#333333]
          sm:text-[13px]
        "
      >
        &ldquo;{testimonial.quote}&rdquo;
      </div>

      {/* CARD FOOTER */}
      <div
        className="
          mt-6 flex
          items-end justify-between
          gap-3
        "
      >
        {/* STUDENT NAME */}
        <h3
          className="
            text-[14px]
            font-bold
            leading-tight
            text-[#161616]
            sm:text-[15px]
          "
        >
          {testimonial.name}
        </h3>

        {/* GOOGLE REVIEWS LOGO */}
        <div
          className="
            relative
            h-[42px] w-[90px]
            shrink-0
          "
        >
          <Image
            src={asset("/google-reviews.png")}
            alt="Google Reviews"
            fill
            unoptimized
            sizes="90px"
            className="select-none object-contain"
          />
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   MAIN TESTIMONIAL COMPONENT
========================================== */

export default function Testimonials() {
  const viewportRef = useRef(null);

  const [activePage, setActivePage] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] =
    useState(false);

  const pageCount = Math.ceil(
    testimonials.length / cardsPerView
  );

  /* ========================================
     RESPONSIVE CAROUSEL
  ======================================== */

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;

      if (width >= 1024) {
        setCardsPerView(3);
      } else if (width >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }

      setActivePage(0);

      viewportRef.current?.scrollTo({
        left: 0,
        behavior: "auto",
      });
    };

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotion = () => {
      setReducedMotion(motionQuery.matches);
    };

    updateLayout();
    updateMotion();

    window.addEventListener("resize", updateLayout);

    motionQuery.addEventListener(
      "change",
      updateMotion
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateLayout
      );

      motionQuery.removeEventListener(
        "change",
        updateMotion
      );
    };
  }, []);

  /* ========================================
     GO TO SPECIFIC CAROUSEL PAGE
  ======================================== */

  function goToPage(page) {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const nextPage =
      ((page % pageCount) + pageCount) % pageCount;

    viewport.scrollTo({
      left: nextPage * viewport.clientWidth,
      behavior: reducedMotion ? "auto" : "smooth",
    });

    setActivePage(nextPage);
  }

  /* ========================================
     AUTO PLAY
  ======================================== */

  useEffect(() => {
    if (
      paused ||
      reducedMotion ||
      pageCount <= 1
    ) {
      return;
    }

    const timer = setTimeout(() => {
      const viewport = viewportRef.current;

      if (!viewport) return;

      const nextPage =
        (activePage + 1) % pageCount;

      viewport.scrollTo({
        left: nextPage * viewport.clientWidth,
        behavior: "smooth",
      });

      setActivePage(nextPage);
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [
    activePage,
    paused,
    reducedMotion,
    pageCount,
  ]);

  /* ========================================
     UPDATE PAGINATION ON SWIPE
  ======================================== */

  function handleScroll() {
    const viewport = viewportRef.current;

    if (!viewport || !viewport.clientWidth) return;

    const currentPage = Math.round(
      viewport.scrollLeft / viewport.clientWidth
    );

    setActivePage(
      Math.min(currentPage, pageCount - 1)
    );
  }

  /* ========================================
     CREATE CAROUSEL PAGES
  ======================================== */

  const pages = Array.from(
    { length: pageCount },
    (_, index) =>
      testimonials.slice(
        index * cardsPerView,
        (index + 1) * cardsPerView
      )
  );

  return (
    <section
      id="stories"
      aria-labelledby="testimonial-title"
      className="
        relative w-full
        overflow-hidden
        bg-[#F7F7F7]
        py-10
        sm:py-12
        lg:py-14
      "
    >
      {/* =====================================
          SECTION HEADING
      ===================================== */}

      <div
        className="
          mx-auto w-full
          max-w-[1400px]
          px-5
          sm:px-8
        "
      >
        <Reveal>
          <h2
            id="testimonial-title"
            className="
              text-center
              text-[23px]
              font-bold
              leading-tight
              tracking-[-0.02em]
              text-[#161616]
              sm:text-[27px]
              lg:text-[29px]
            "
          >
            22,000+ Success Stories.{" "}

            <span className="text-[#1D297C]">
              You could be the next.
            </span>
          </h2>
        </Reveal>
      </div>

      {/* =====================================
          TESTIMONIAL CAROUSEL
      ===================================== */}

      <Reveal delay={100}>
        <div
          className="
            mx-auto mt-6
            w-full max-w-[1400px]
            px-4
            sm:mt-8 sm:px-6
            lg:px-10
          "
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onTouchCancel={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setPaused(false);
            }
          }}
        >
          {/* SLIDER VIEWPORT */}

          <div
            ref={viewportRef}
            onScroll={handleScroll}
            role="region"
            aria-roledescription="carousel"
            aria-label="Student testimonials"
            tabIndex={0}
            className="
              flex w-full
              snap-x snap-mandatory
              overflow-x-auto
              overscroll-x-contain
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              py-2
            "
          >
            {pages.map((page, pageIndex) => (
              <div
                key={pageIndex}
                className="
                  grid w-full
                  shrink-0
                  snap-start
                  items-stretch
                  gap-4
                  px-1
                  lg:gap-6
                "
                style={{
                  gridTemplateColumns: `repeat(${cardsPerView}, minmax(0, 1fr))`,
                }}
              >
                {page.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.id}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* =================================
              CAROUSEL PAGINATION DOTS
          ================================= */}

          {pageCount > 1 && (
            <div
              className="
                mt-5 flex
                items-center justify-center
                gap-2
              "
              aria-label="Testimonial navigation"
            >
              {pages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToPage(index)}
                  aria-label={`Go to testimonial page ${index + 1}`}
                  aria-current={
                    activePage === index
                      ? "true"
                      : undefined
                  }
                  className="
                    flex h-6 w-6
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-[#EB4630]
                  "
                >
                  <span
                    className={`
                      block h-[9px] w-[9px]
                      rounded-full
                      transition-all duration-300
                      ${
                        activePage === index
                          ? "scale-110 bg-[#EB4630]"
                          : "bg-[#FBE5E1] hover:bg-[#F5B9AE]"
                      }
                    `}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </Reveal>

      {/* =====================================
          BOTTOM CTA SECTION
      ===================================== */}

      <Reveal
        delay={200}
        className="
          mx-auto mt-8
          flex max-w-[600px]
          flex-col items-center
          px-5 text-center
          sm:mt-10
        "
      >
        {/* CTA DESCRIPTION */}

        <p
          className="
            text-[13px]
            font-normal
            leading-relaxed
            text-[#777777]
            sm:text-[14px]
          "
        >
          You too can get started with PFEC&apos;s Expert
          Guidance!
        </p>

        {/* CTA BUTTON */}

        <a
          href="#register"
          className="
            group mt-3
            inline-flex
            items-center justify-center
            gap-2.5
            rounded-[8px]
            bg-[#EB4630]
            px-5 py-3
            text-[13px]
            font-bold
            text-white
            transition-all duration-300
            hover:-translate-y-0.5
            hover:bg-[#D93A25]
            hover:shadow-[0_6px_16px_rgba(235,70,48,0.25)]
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#EB4630]
          "
        >
          Get Started for FREE

          <ArrowRight
            size={17}
            strokeWidth={1.8}
            aria-hidden="true"
            className="
              transition-transform duration-300
              group-hover:translate-x-1
            "
          />
        </a>
      </Reveal>
    </section>
  );
}