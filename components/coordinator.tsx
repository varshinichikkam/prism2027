"use client";

import Image, { type StaticImageData } from "next/image";
import { Playfair_Display } from "next/font/google";
import { motion, useReducedMotion } from "motion/react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
});

type CoordinatorProfile = {
  id: string;
  name: string;
  designation: string;
  department?: string;
  image?: StaticImageData | string | null;
  alt: string;
};

const FACULTY_COORDINATOR: CoordinatorProfile = {
  id: "faculty-1",
  name: "Mrs. K. Lakhmi Viveka",
  designation: "Associate Professor & Head of the Department,",
  department: "Department of AI",
  image: "/vivekamam.jpeg",
  alt: "Portrait of Mrs. K. Lakhmi Viveka, Faculty Coordinator",
};

const STUDENT_COORDINATORS: CoordinatorProfile[] = [
  {
    id: "student-1",
    name: "Ch. S. Varshini",
    designation: "Cultural Secretary",
    image:"/varshini.png",
    alt: "Portrait of Ananya Sharma, Cultural Secretary",
  },
  {
    id: "student-2",
    name: "Karthikeya Varma",
    designation: "Event Operations Lead",
    image: null,
    alt: "Portrait of Karthikeya Varma, Event Operations Lead",
  },
  {
    id: "student-3",
    name: "Meghana Reddy",
    designation: "Stage & Hospitality Head",
    image: null,
    alt: "Portrait of Meghana Reddy, Stage & Hospitality Head",
  },
  {
    id: "student-4",
    name: "Rohan Kulkarni",
    designation: "Technical & Media Lead",
    image: null,
    alt: "Portrait of Rohan Kulkarni, Technical & Media Lead",
  },
  {
    id: "student-5",
    name: "Sai Priya Nair",
    designation: "Registrations & PR Lead",
    image: null,
    alt: "Portrait of Sai Priya Nair, Registrations & PR Lead",
  },
];

const HEX_CLIP_CLASS =
  "[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]";

function GoldOrnamentalDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${
        compact ? "mt-3" : "mt-4"
      }`}
    >
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-outline-gold" />
      <span className="w-2 h-2 rotate-45 border border-outline-gold bg-champagne-gold/30" />
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-outline-gold" />
    </div>
  );
}

function HexagonalPortrait({
  src,
  alt,
  size,
  priority = false,
}: {
  src?: StaticImageData | string | null;
  alt: string;
  size: "large" | "small";
  priority?: boolean;
}) {
  const isLarge = size === "large";

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${
        isLarge
          ? "w-[220px] h-[254px] sm:w-[252px] sm:h-[291px] lg:w-[276px] lg:h-[319px]"
          : "w-[132px] h-[152px] sm:w-[144px] sm:h-[166px] lg:w-[152px] lg:h-[175px]"
      }`}
    >
      {/* Subtle radial gold aura behind frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,var(--color-outline-gold)/25_0%,transparent_70%)] transition-opacity duration-300 ${
          isLarge
            ? "opacity-75"
            : "opacity-35 group-hover:opacity-95"
        }`}
      />

      {/* Outer decorative offset gold hairline hexagon */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${
          isLarge ? "-inset-[10px]" : "-inset-[7px]"
        } ${HEX_CLIP_CLASS} p-[1px] bg-gradient-to-b from-outline-gold/65 via-champagne-gold/25 to-outline-gold/65 transition-transform duration-300 ${
          isLarge ? "" : "group-hover:scale-[1.03]"
        }`}
      >
        <div
          className={`w-full h-full ${HEX_CLIP_CLASS} bg-deep-royal-red/85`}
        />
      </div>

      {/* Primary hexagonal portrait with thin metallic gold border */}
      <div
        className={`relative w-full h-full ${HEX_CLIP_CLASS} ${
          isLarge ? "p-[2.5px]" : "p-[2px]"
        } bg-gradient-to-b from-champagne-gold via-outline-gold to-accent-gold shadow-[0_18px_38px_-12px_var(--color-deep-royal-red)]`}
      >
        <div
          className={`relative w-full h-full ${HEX_CLIP_CLASS} overflow-hidden bg-deep-royal-red`}
        >
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={
                isLarge
                  ? "(max-width: 640px) 220px, (max-width: 1024px) 252px, 276px"
                  : "(max-width: 640px) 132px, (max-width: 1024px) 144px, 152px"
              }
              className={`object-cover object-top transition-transform duration-300 ease-out ${
                isLarge ? "" : "group-hover:scale-[1.05]"
              }`}
              referrerPolicy="no-referrer"
            />
          ) : null}

          {/* Subtle royal burgundy vignette at base of portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-royal-red/55 via-transparent to-champagne-gold/10"
          />
        </div>
      </div>
    </div>
  );
}

export default function Coordinator() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="coordinators"
      aria-labelledby="faculty-coordinator-heading"
      className="relative w-full overflow-x-clip bg-gradient-to-b from-deep-royal-red via-royal-burgundy to-deep-royal-red text-warm-ivory py-16 sm:py-20 lg:py-24 border-y border-outline-gold/50"
    >
      {/* Subtle royal radial illumination & decorative corner rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,var(--color-champagne-gold)/10,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full border border-outline-gold/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[8%] w-56 h-56 rounded-full border border-outline-gold/10 hidden lg:block"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section 1 Heading: Faculty Coordinator */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 sm:mb-14 lg:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase text-outline-gold mb-2.5">
            PRISM 2K27 Patronage
          </p>
          <h2
            id="faculty-coordinator-heading"
            className= "font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-warm-ivory text-balance"
          >
            Faculty Coordinator
          </h2>
          <GoldOrnamentalDivider />
        </motion.div>

        {/* Large Elegant Faculty Profile Layout */}
        <div className="relative max-w-5xl mx-auto rounded-2xl border border-outline-gold/35 bg-deep-royal-red/55 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-[0_24px_60px_-18px_var(--color-deep-royal-red)]">
          {/* Subtle inner hairline accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-champagne-gold/15"
          />

          <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-16">
            {/* Left Side: Hexagonal Faculty Portrait */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="will-change-transform"
            >
              <HexagonalPortrait
                src={FACULTY_COORDINATOR.image}
                alt={FACULTY_COORDINATOR.alt}
                size="large"
                priority
              />
            </motion.div>

            {/* Right Side: Faculty Name & Designation */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex-1 text-center md:text-left max-w-xl will-change-transform"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-outline-gold mb-3">
                {FACULTY_COORDINATOR.department}
              </p>

              <h3
                className={`${playfair.className} text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-wide text-warm-ivory leading-[1.15] text-balance`}
              >
                {FACULTY_COORDINATOR.name}
              </h3>

              <div
                aria-hidden="true"
                className="my-4 sm:my-5 flex items-center justify-center md:justify-start gap-2.5"
              >
                <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-r from-outline-gold to-champagne-gold/30" />
                <span className="w-1.5 h-1.5 rotate-45 bg-outline-gold" />
              </div>

              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-champagne-gold tracking-wide leading-relaxed">
                {FACULTY_COORDINATOR.designation}
              </p>

              <p className="mt-4 text-sm sm:text-base text-champagne-gold/80 leading-relaxed max-w-md mx-auto md:mx-0">
                Guiding artistic excellence, campus culture, and student
                leadership for Pragati Engineering College&apos;s flagship
                celebration.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Ornamental Transition Divider */}
        <div
          aria-hidden="true"
          className="my-14 sm:my-16 lg:my-20 flex items-center justify-center gap-4"
        >
          <span className="h-[1px] flex-1 max-w-xs bg-gradient-to-r from-transparent via-outline-gold/55 to-outline-gold" />
          <span className="w-2.5 h-2.5 rotate-45 border border-outline-gold bg-royal-burgundy" />
          <span className="h-[1px] flex-1 max-w-xs bg-gradient-to-l from-transparent via-outline-gold/55 to-outline-gold" />
        </div>

        {/* Section 2: Student Coordinators */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-outline-gold mb-2">
            Organizing Core Team
          </p>
          <h3
            className={`${playfair.className} text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.14em] uppercase text-warm-ivory text-balance`}
          >
            STUDENT COORDINATORS
          </h3>
          <GoldOrnamentalDivider compact />
        </motion.div>

        {/* 5 Student Profiles: 1 horizontal row on desktop, responsive grid on mobile */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.08,
              },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-9 sm:gap-x-6 sm:gap-y-10 lg:gap-5 items-start"
        >
          {STUDENT_COORDINATORS.map((student, index) => (
            <motion.article
              key={student.id}
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 24 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.55,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }
              }
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col items-center text-center will-change-transform ${
                index === STUDENT_COORDINATORS.length - 1
                  ? "col-span-2 sm:col-span-1 justify-self-center w-full max-w-[200px] sm:max-w-none"
                  : ""
              }`}
            >
              <HexagonalPortrait
                src={student.image}
                alt={student.alt}
                size="small"
              />

              <h4
                className={`${playfair.className} mt-4 sm:mt-5 text-base sm:text-lg lg:text-[1.15rem] font-semibold tracking-wide text-warm-ivory group-hover:text-champagne-gold transition-colors duration-200 leading-snug`}
              >
                {student.name}
              </h4>

              <div
                aria-hidden="true"
                className="my-1.5 h-[1px] w-14 bg-outline-gold/75 scale-x-55 group-hover:scale-x-100 group-hover:bg-outline-gold transition-transform duration-200 ease-out"
              />

              <p className="text-xs sm:text-[13px] font-medium tracking-[0.08em] uppercase text-champagne-gold/85 leading-snug">
                {student.designation}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
