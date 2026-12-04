"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const CATEGORIES = [
  "Classical dance",
  "Folk dance",
  "Dance with property",
  "Ramp walk",
  "Remake of scene",
  "Reels making",
  "Instruments",
  "Singing",
] as const;

export default function Categories() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="events"
      className="w-full bg-page-bg text-text-body py-10 sm:py-14 lg:py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-14">
        <div className="flex flex-col w-full">
          <div className="mb-6 sm:mb-8 text-center lg:text-left">
            <h2 className="text-title-primary font-black tracking-wide uppercase text-3xl sm:text-4xl lg:text-5xl">
              Categories
            </h2>
            <div className="mt-3 flex items-center gap-3 justify-center lg:justify-start">
              <span className="h-[2px] w-12 bg-accent-gold" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-accent-gold">
                Prism 2K27 Competitions
              </span>
              <span className="h-[2px] w-12 bg-accent-gold lg:hidden" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {CATEGORIES.map((category, index) => {
              const isActive = activeIndex === index;
              const numberLabel = String(index + 1).padStart(2, "0");

              return (
                <motion.button
                  key={category}
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === index ? null : index))
                  }
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className={`group relative w-full min-h-[64px] text-left rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 bg-card-bg border-2 transition-all duration-200 cursor-pointer focus-visible:outline-none ${
                    isActive
                      ? "border-btn-primary ring-2 ring-outline-gold shadow-[0_8px_22px_-6px_var(--color-crimson-red)]"
                      : "border-outline-gold/55 hover:border-btn-primary hover:ring-2 hover:ring-outline-gold hover:shadow-[0_8px_22px_-6px_var(--color-crimson-red)] active:border-btn-primary active:ring-2 active:ring-outline-gold focus-visible:border-btn-primary focus-visible:ring-2 focus-visible:ring-outline-gold"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-base sm:text-lg font-bold text-title-primary group-hover:text-btn-primary transition-colors duration-150">
                      {category}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold tabular-nums transition-colors duration-150 ${
                        isActive
                          ? "text-btn-primary"
                          : "text-accent-gold group-hover:text-btn-primary"
                      }`}
                    >
                      {numberLabel}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[460px] h-[390px] sm:h-[490px] lg:h-[580px] rounded-2xl overflow-hidden border-2 border-hero-border bg-card-bg">
            <motion.div
              className="absolute inset-x-0 -top-[12%] h-[124%] will-change-transform"
              initial={{ y: "6%", scale: 1.02 }}
              animate={
                prefersReducedMotion
                  ? { y: "0%", scale: 1 }
                  : {
                      y: ["6%", "-6%", "6%"],
                      scale: [1.02, 1.06, 1.02],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 12,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <Image
                src="/image2.png"
                alt="Prism 2K27 Music and Stage Performance"
                fill
                sizes="(max-width: 640px) 290px, (max-width: 1024px) 380px, 460px"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
