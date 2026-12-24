"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  GripHorizontal,
} from "lucide-react";


type CoordinatorProfile = {
  id: string;
  name: string;
  designation?: string;
  department?: string;
  branch?: string;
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
    branch: "CSE(AI)",
    image: "/varshini.png",
    alt: "Portrait of Ch. S. Varshini, Student Coordinator",
  },
  {
    id: "student-2",
    name: "B.Surya Abhilash",
    branch: "CSE",
    image: "/suryabbc.jpeg",
    alt: "Portrait of B.Surya Abhilash, Student Coordinator",
  },
  {
    id: "student-3",
    name: "K.S.A.Vaishnavi",
    branch: "CSE(CS)",
    image: "/vaishnavi.jpeg",
    alt: "Portrait of K.S.A.Vaishnavi, Student Coordinator",
  },
  {
    id: "student-4",
    name: "Deekshithaa.P",
    branch: "CSE",
    image: "/deekshithabbc.jpeg",
    alt: "Portrait of Deekshithaa.P, Student Coordinator",
  },
  {
    id: "student-5",
    name: "Venkatesh",
    branch: "CSE(AIML)",
    image: "/venkatbbc.jpeg" ,
    alt: "Portrait of Venkatesh, Student Coordinator",
  },
  {
    id: "student-6",
    name: "Sai Akhil Cholla",
    branch: "CSE(DS)",
    image: "/akhilbbc.jpeg" ,
    alt: "Portrait of Sai Akhil Cholla, Student Coordinator",
  },
  {
    id: "student-7",
    name: "P. Lakshmi Chaitanya",
    branch: "IT",
    image: "/chaitanyabbc.jpeg",
    alt: "Portrait of P. Lakshmi Chaitanya, Student Coordinator",
  },
  {
    id: "student-8",
    name: "V. Gayatri",
    branch: "ECE",
    image: "/gayatribbc.jpeg",
    alt: "Portrait of V. Gayatri, Student Coordinator",
  },
  {
    id: "student-9",
    name: "G.Anusri",
    branch: "EEE",
    image: "/anusri.jpeg",
    alt: "Portrait of G.Anusri, Student Coordinator",
  },
  {
    id: "student-10",
    name: "SRK.Akshara",
    branch: "CSE(AIML)",
    image: "/aksharabbc.jpeg" ,
    alt: "Portrait of SRK.Akshara, Student Coordinator",
  },
  {
    id: "student-11",
    name: "O. Rama Krishna",
    branch: "CSE(AI)",
    image: "/rk.jpeg" ,
    alt: "Portrait of O. Rama Krishna, Student Coordinator",
  },
  {
    id: "student-12",
    name: "P. Sailakshmi",
    branch: "CSE(DS)",
    image: "/sailakshmibbc.jpeg",
    alt: "Portrait of P. Sailakshmi, Student Coordinator",
  },
  {
    id: "student-13",
    name: "B. Hema Madhulika",
    branch: "CSE(CS)",
    image: "/hemabbc.jpeg",
    alt: "Portrait of B. Hema Madhulika, Student Coordinator",
  },
  {
    id: "student-14",
    name: "R. Jishnu Tej ",
    branch: "CSE",
    image: "/jishnubbc.jpeg",
    alt: "Portrait of R. Jishnu Tej, Student Coordinator",
  },
  {
    id: "student-15",
    name: "Akshaya",
    branch: "ECE",
    image: "/akshayaecebbc.jpeg",
    alt: "Portrait of Akshaya, Student Coordinator",
  },
  {
    id: "student-16",
    name: "Mkr Yashasvi",
    branch: "IT",
    image: "/yashasvibbc.jpeg",
    alt: "Portrait of Mkr Yashasvi, Student Coordinator",
  },
  {
    id: "student-17",
    name: "S. Mounika",
    branch: "CIVIL",
    image: null,
    alt: "Portrait of S. Mounika, Student Coordinator",
  },
  {
    id: "student-18",
    name: "Santhoshi",
    branch: "MECH",
    image: null,
    alt: "Portrait of Santhoshi, Student Coordinator",
  },
  {
    id: "student-19",
    name: "P. Satya swaroop",
    branch: "CIVIL",
    image: null,
    alt: "Portrait of P. Satya swaroop, Student Coordinator",
  },
  {
    id: "student-20",
    name: "Jyothika",
    branch: "MECH",
    image: null,
    alt: "Portrait of Jyothika, Student Coordinator",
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

function MobileStudentCoordinators({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean | null;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDraggingRef = useRef(false);

  const total = STUDENT_COORDINATORS.length;

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const stackedOffsets = [2, 1, 0];

  return (
    <div className="block md:hidden w-full">
      {/* Click-to-open toggle header */}
      <div className="flex items-center justify-center mb-6">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-xl border border-outline-gold/75 bg-deep-royal-red/80 hover:bg-btn-primary text-champagne-gold text-xs font-bold tracking-[0.16em] uppercase shadow-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold"
        >
          <span>
            {isOpen ? "Close Coordinators" : `View All ${total} Coordinators`}
          </span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!isOpen ? (
          <motion.div
            key="mobile-deck"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Draggable Card Stack */}
            <div className="relative w-[264px] h-[306px] mx-auto select-none">
              {stackedOffsets.map((offset) => {
                const idx = (activeIndex + offset) % total;
                const student = STUDENT_COORDINATORS[idx];
                const isFront = offset === 0;

                if (isFront) {
                  return (
                    <motion.article
                      key={student.id}
                      drag={prefersReducedMotion ? false : "x"}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.45}
                      whileDrag={{ scale: 1.03, rotate: 2 }}
                      onDragStart={() => {
                        isDraggingRef.current = true;
                      }}
                      onDragEnd={(_, info) => {
                        if (
                          info.offset.x < -50 ||
                          info.velocity.x < -300
                        ) {
                          goToNext();
                        } else if (
                          info.offset.x > 50 ||
                          info.velocity.x > 300
                        ) {
                          goToPrev();
                        }
                        setTimeout(() => {
                          isDraggingRef.current = false;
                        }, 120);
                      }}
                      onClick={() => {
                        if (!isDraggingRef.current) {
                          setIsOpen(true);
                        }
                      }}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { scale: 0.94, opacity: 0, y: 10 }
                      }
                      animate={{ scale: 1, opacity: 1, y: 0, x: 0, rotate: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="group absolute inset-0 z-30 rounded-2xl border border-outline-gold/80 bg-gradient-to-b from-royal-burgundy to-deep-royal-red px-5 py-6 flex flex-col items-center justify-center text-center shadow-[0_20px_42px_-12px_var(--color-deep-royal-red)] touch-pan-y cursor-grab active:cursor-grabbing will-change-transform"
                    >
                      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-outline-gold/80">
                        <GripHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Drag or Tap</span>
                      </div>

                      <HexagonalPortrait
                        src={student.image}
                        alt={student.alt}
                        size="small"
                      />

                      <h4
                        className={`font-playfair mt-4 text-lg font-semibold tracking-wide text-warm-ivory leading-snug`}
                      >
                        {student.name}
                      </h4>

                      <div
                        aria-hidden="true"
                        className="my-1.5 h-[1px] w-14 bg-outline-gold/80"
                      />

                      <p className="text-xs font-medium tracking-[0.12em] uppercase text-champagne-gold/90">
                        {student.branch}
                      </p>
                    </motion.article>
                  );
                }

                return (
                  <div
                    key={student.id}
                    aria-hidden="true"
                    style={{
                      transform: `translateY(${offset * 10}px) scale(${
                        1 - offset * 0.05
                      })`,
                      zIndex: 30 - offset * 10,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-2xl border border-outline-gold/45 bg-deep-royal-red/90 shadow-lg transition-transform duration-200"
                  />
                );
              })}
            </div>

            {/* Deck Controls & Counter */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous coordinator"
                onClick={goToPrev}
                className="w-9 h-9 rounded-full border border-outline-gold/70 bg-deep-royal-red/80 hover:bg-btn-primary text-champagne-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-outline-gold tabular-nums">
                {activeIndex + 1} / {total}
              </span>
              <button
                type="button"
                aria-label="Next coordinator"
                onClick={goToNext}
                className="w-9 h-9 rounded-full border border-outline-gold/70 bg-deep-royal-red/80 hover:bg-btn-primary text-champagne-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="mobile-expanded-grid"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }
            }
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-x-4 gap-y-8 items-start justify-items-center"
          >
            {STUDENT_COORDINATORS.map((student) => (
              <article
                key={`mobile-grid-${student.id}`}
                className="group flex flex-col items-center text-center"
              >
                <HexagonalPortrait
                  src={student.image}
                  alt={student.alt}
                  size="small"
                />

                <h4
                  className={`font-playfair  mt-3.5 text-sm font-semibold tracking-wide text-warm-ivory leading-snug`}
                >
                  {student.name}
                </h4>

                <div
                  aria-hidden="true"
                  className="my-1.5 h-[1px] w-12 bg-outline-gold/75"
                />

                <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-champagne-gold/85 leading-snug">
                  {student.branch}
                </p>
              </article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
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
            className={`font-playfair  text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-warm-ivory text-balance`}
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
                className={`font-playfair  text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-wide text-warm-ivory leading-[1.15] text-balance`}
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
            className={`font-playfair  text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.14em] uppercase text-warm-ivory text-balance`}
          >
            STUDENT COORDINATORS
          </h3>
          <GoldOrnamentalDivider compact />
        </motion.div>

        {/* Mobile View: Drag-and-drop card stack + click to open all 20 */}
        <MobileStudentCoordinators prefersReducedMotion={prefersReducedMotion} />

        {/* Desktop/Tablet View: 20 Student Profiles Grid */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.04,
                delayChildren: 0.05,
              },
            },
          }}
          className="hidden md:grid md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-9 lg:gap-x-6 lg:gap-y-10 items-start justify-items-center"
        >
          {STUDENT_COORDINATORS.map((student) => (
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
                          duration: 0.5,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }
              }
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col items-center text-center will-change-transform"
            >
              <HexagonalPortrait
                src={student.image}
                alt={student.alt}
                size="small"
              />

              <h4
                className={`font-playfair  mt-4 sm:mt-5 text-base sm:text-lg lg:text-[1.1rem] font-semibold tracking-wide text-warm-ivory group-hover:text-champagne-gold transition-colors duration-200 leading-snug`}
              >
                {student.name}
              </h4>

              <div
                aria-hidden="true"
                className="my-1.5 h-[1px] w-14 bg-outline-gold/75 scale-x-55 group-hover:scale-x-100 group-hover:bg-outline-gold transition-transform duration-200 ease-out"
              />

              <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] uppercase text-champagne-gold/85 leading-snug">
                {student.branch}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
