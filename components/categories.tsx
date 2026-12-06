"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const GALLERY_PETALS = [
  {
    src: "/image2.png",
    alt: "Live Singing and Guitar Performance",
    desktop: {
      x: [-84, -170, -222] as [number, number, number],
      y: [-56, -112, -142] as [number, number, number],
      rotate: [-8, -13, 0] as [number, number, number],
    },
    mobile: {
      x: [-58, -78, -76] as [number, number, number],
      y: [-42, -116, -128] as [number, number, number],
      rotate: [-7, -11, 0] as [number, number, number],
    },
    window: [0.04, 0.34] as [number, number],
    zIndex: "z-20",
  },
  {
    src: "/image3.png",
    alt: "Cinema Projector and Film Screening",
    desktop: {
      x: [84, 170, 222] as [number, number, number],
      y: [-56, -112, -142] as [number, number, number],
      rotate: [8, 13, 0] as [number, number, number],
    },
    mobile: {
      x: [58, 78, 76] as [number, number, number],
      y: [-42, -116, -128] as [number, number, number],
      rotate: [7, 11, 0] as [number, number, number],
    },
    window: [0.22, 0.52] as [number, number],
    zIndex: "z-20",
  },
  {
    src: "/image4.jpg",
    alt: "Classical Tabla Percussionist",
    desktop: {
      x: [84, 170, 222] as [number, number, number],
      y: [56, 112, 142] as [number, number, number],
      rotate: [-7, 12, 0] as [number, number, number],
    },
    mobile: {
      x: [58, 78, 76] as [number, number, number],
      y: [42, 116, 128] as [number, number, number],
      rotate: [-6, 10, 0] as [number, number, number],
    },
    window: [0.4, 0.7] as [number, number],
    zIndex: "z-10",
  },
  {
    src: "/image5.png",
    alt: "Theatrical Stage Spotlight Performance",
    desktop: {
      x: [-84, -170, -222] as [number, number, number],
      y: [56, 112, 142] as [number, number, number],
      rotate: [7, -12, 0] as [number, number, number],
    },
    mobile: {
      x: [-58, -78, -76] as [number, number, number],
      y: [42, 116, 128] as [number, number, number],
      rotate: [6, -10, 0] as [number, number, number],
    },
    window: [0.58, 0.88] as [number, number],
    zIndex: "z-10",
  },
] as const;

const EVENT_CATEGORIES = [
  { id: 1, emoji: "💃", name: "Classical Dance" },
  { id: 2, emoji: "🕶️", name: "Retro Theme Walk" },
  { id: 3, emoji: "🎬", name: "Remake of a Scene / Dance" },
  { id: 4, emoji: "🕺", name: "Dance" },
  { id: 5, emoji: "🎶", name: "Musical Instruments" },
  { id: 6, emoji: "🎥", name: "Reels Making" },
  { id: 7, emoji: "🎭", name: "Skit" },
  { id: 8, emoji: "🎤", name: "Singing" },
  { id: 9, emoji: "😂", name: "Stand-Up Comedy" },
] as const;

function PetalPhoto({
  petal,
  progress,
  variant,
  prefersReducedMotion,
}: {
  petal: (typeof GALLERY_PETALS)[number];
  progress: MotionValue<number>;
  variant: "desktop" | "mobile";
  prefersReducedMotion: boolean | null;
}) {
  const [start, end] = petal.window;
  const mid = (start + end) / 2;
  const coords = variant === "desktop" ? petal.desktop : petal.mobile;

  const x = useTransform(progress, [start, mid, end], coords.x);
  const y = useTransform(progress, [start, mid, end], coords.y);
  const rotate = useTransform(progress, [start, mid, end], coords.rotate);
  const scale = useTransform(progress, [start, mid, end], [0.8, 0.94, 1]);
  const innerY = useTransform(progress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      style={
        prefersReducedMotion
          ? {
              x: coords.x[2],
              y: coords.y[2],
              rotate: 0,
              scale: 1,
            }
          : { x, y, rotate, scale }
      }
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${petal.zIndex} will-change-transform ${
        variant === "desktop"
          ? "w-[210px] lg:w-[248px] h-[152px] lg:h-[180px]"
          : "w-[136px] h-[106px]"
      }`}
    >
      <div className="relative w-full h-full rounded-xl p-[2px] bg-outline-gold shadow-[0_14px_34px_-10px_var(--color-deep-royal-red)]">
        <div className="relative w-full h-full rounded-[10px] p-1 bg-warm-ivory border border-hero-border">
          <div className="relative w-full h-full rounded-[7px] overflow-hidden border border-outline-gold/50 bg-navbar-bg">
            <motion.div
              style={
                prefersReducedMotion ? undefined : { y: innerY, scale: 1.14 }
              }
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={petal.src}
                alt={petal.alt}
                fill
                sizes={variant === "desktop" ? "248px" : "136px"}
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Categories() {
  const prefersReducedMotion = useReducedMotion();
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: galleryTrackRef,
    offset: ["start 80px", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const centerScale = useTransform(smoothProgress, [0, 1], [1.1, 0.94]);
  const centerInnerScale = useTransform(smoothProgress, [0, 1], [1.15, 1.04]);
  const centerInnerY = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, 90]);
  const ringReverseRotate = useTransform(smoothProgress, [0, 1], [0, -75]);
  const bgCircleScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.92, 1.08, 1]
  );

  return (
    <section
      id="events"
      className="relative w-full bg-page-bg text-text-body py-12 sm:py-16 lg:py-20 overflow-x-clip"
    >
      {/* Centered Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-4 sm:mb-6">
        <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-accent-gold mb-2">
          Prism 2K27 Showcase
        </p>
        <h2 className="text-title-primary font-black tracking-wider uppercase text-4xl sm:text-5xl lg:text-6xl">
          Categories
        </h2>
        <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3">
          <span className="h-[2px] w-12 sm:w-20 bg-outline-gold" />
          <span className="w-2 h-2 rotate-45 bg-btn-primary" />
          <span className="h-[2px] w-12 sm:w-20 bg-outline-gold" />
        </div>
      </div>

      {/* Tall Scroll-Controlled Sticky Gallery */}
      <div
        ref={galleryTrackRef}
        className="relative w-full h-[220vh] sm:h-[250vh] lg:h-[270vh]"
      >
        <div className="sticky top-16 sm:top-20 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] min-h-[480px] max-h-[820px] w-full flex flex-col items-center justify-center overflow-hidden px-4">
          {/* Cinema-inspired moving background circles and gold decorative rings */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion ? undefined : { scale: bgCircleScale }
            }
            className="pointer-events-none absolute w-[300px] sm:w-[460px] lg:w-[580px] h-[300px] sm:h-[460px] lg:h-[580px] rounded-full bg-warm-ivory/65 border border-outline-gold/25"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { rotate: ringRotate }}
            className="pointer-events-none absolute w-[260px] sm:w-[400px] lg:w-[520px] h-[260px] sm:h-[400px] lg:h-[520px] rounded-full border border-dashed border-outline-gold/55"
          />
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion ? undefined : { rotate: ringReverseRotate }
            }
            className="pointer-events-none absolute w-[210px] sm:w-[330px] lg:w-[420px] h-[210px] sm:h-[330px] lg:h-[420px] rounded-full border border-hero-border/20"
          />

          {/* Desktop 5-Image Clockwise Unfolding Gallery */}
          <div className="hidden md:block relative w-full max-w-4xl h-[480px] lg:h-[520px]">
            {GALLERY_PETALS.map((petal) => (
              <PetalPhoto
                key={`desktop-${petal.src}`}
                petal={petal}
                progress={smoothProgress}
                variant="desktop"
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}

            {/* Center Featured Cinema Photograph */}
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: centerScale }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[285px] lg:w-[336px] h-[205px] lg:h-[240px] will-change-transform"
            >
              <div className="relative w-full h-full rounded-2xl p-[2.5px] bg-outline-gold shadow-[0_22px_50px_-12px_var(--color-deep-royal-red)]">
                <div className="relative w-full h-full rounded-[13px] p-1.5 bg-warm-ivory border-2 border-hero-border">
                  <div className="relative w-full h-full rounded-[9px] overflow-hidden border border-outline-gold/60 bg-navbar-bg">
                    <motion.div
                      style={
                        prefersReducedMotion
                          ? undefined
                          : { y: centerInnerY, scale: centerInnerScale }
                      }
                      className="absolute inset-0 will-change-transform"
                    >
                      <Image
                        src="/image6.png"
                        alt="Prism 2K27 Live Band Grand Stage"
                        fill
                        sizes="336px"
                        className="object-cover object-center"
                        referrerPolicy="no-referrer"
                        priority
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile 5-Image Unfolding Gallery (2 top, 1 center, 2 bottom) */}
          <div className="block md:hidden relative w-full max-w-[330px] h-[420px]">
            {GALLERY_PETALS.map((petal) => (
              <PetalPhoto
                key={`mobile-${petal.src}`}
                petal={petal}
                progress={smoothProgress}
                variant="mobile"
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}

            <motion.div
              style={prefersReducedMotion ? undefined : { scale: centerScale }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[212px] h-[152px] will-change-transform"
            >
              <div className="relative w-full h-full rounded-2xl p-[2px] bg-outline-gold shadow-[0_18px_40px_-10px_var(--color-deep-royal-red)]">
                <div className="relative w-full h-full rounded-[13px] p-1 bg-warm-ivory border-2 border-hero-border">
                  <div className="relative w-full h-full rounded-[9px] overflow-hidden border border-outline-gold/60 bg-navbar-bg">
                    <motion.div
                      style={
                        prefersReducedMotion
                          ? undefined
                          : { y: centerInnerY, scale: centerInnerScale }
                      }
                      className="absolute inset-0 will-change-transform"
                    >
                      <Image
                        src="/image6.png"
                        alt="Prism 2K27 Live Band Grand Stage"
                        fill
                        sizes="212px"
                        className="object-cover object-center"
                        referrerPolicy="no-referrer"
                        priority
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Small Scroll Progress Bar */}
          <div className="mt-3 sm:mt-5 w-40 sm:w-52 flex flex-col items-center gap-1.5">
            <div className="w-full h-1.5 rounded-full bg-navbar-bg border border-outline-gold/60 overflow-hidden">
              <motion.div
                style={{
                  scaleX: prefersReducedMotion ? 1 : smoothProgress,
                  transformOrigin: "left",
                }}
                className="w-full h-full bg-btn-primary"
              />
            </div>
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase text-accent-gold">
              Scroll to Unfold
            </span>
          </div>
        </div>
      </div>

      {/* Cultural Events Section — Enters seamlessly after the gallery */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-6 sm:pb-10">
        {/* Seamless ornamental bridge from gallery */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, scaleY: 0.6 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-8 sm:mb-10 flex flex-col items-center origin-top"
        >
          <span className="w-px h-10 sm:h-14 bg-outline-gold/80" />
          <span className="mt-1.5 w-2.5 h-2.5 rotate-45 border border-outline-gold bg-title-primary" />
        </motion.div>

        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-accent-gold mb-2">
            PRISM 2K27 Lineup
          </p>
          <h3 className="text-title-primary font-black tracking-wider uppercase text-3xl sm:text-4xl lg:text-5xl">
            Cultural Events
          </h3>
          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-16 bg-outline-gold" />
            <span className="w-1.5 h-1.5 rotate-45 bg-btn-primary" />
            <span className="h-[2px] w-10 sm:w-16 bg-outline-gold" />
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.085,
                delayChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto"
        >
          {EVENT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            const numberLabel = String(category.id).padStart(2, "0");

            return (
              <motion.div
                key={category.id}
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 26, scale: 0.94 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: {
                            duration: 0.52,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        },
                      }
                }
                whileHover={
                  prefersReducedMotion ? undefined : { y: -4, scale: 1.015 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                className="will-change-transform"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) =>
                      prev === category.id ? null : category.id
                    )
                  }
                  className={`group relative w-full h-full min-h-[82px] rounded-2xl p-[1.5px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-none ${
                    isSelected
                      ? "bg-btn-primary ring-2 ring-outline-gold shadow-[0_14px_30px_-10px_var(--color-deep-royal-red)]"
                      : "bg-outline-gold/75 hover:bg-btn-primary hover:ring-2 hover:ring-outline-gold hover:shadow-[0_14px_30px_-10px_var(--color-deep-royal-red)] focus-visible:ring-2 focus-visible:ring-outline-gold"
                  }`}
                >
                  <div
                    className={`relative w-full h-full rounded-[14.5px] px-5 py-4 flex items-center justify-between gap-3 border transition-colors duration-200 ${
                      isSelected
                        ? "bg-navbar-bg border-outline-gold/80"
                        : "bg-warm-ivory border-hero-border/15 group-hover:bg-navbar-bg/60"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="text-2xl sm:text-[1.65rem] leading-none shrink-0"
                      >
                        {category.emoji}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold tracking-wide text-title-primary group-hover:text-btn-primary transition-colors duration-150">
                        {category.name}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-extrabold tabular-nums shrink-0 transition-colors duration-150 ${
                        isSelected
                          ? "text-btn-primary"
                          : "text-accent-gold group-hover:text-btn-primary"
                      }`}
                    >
                      {numberLabel}
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
