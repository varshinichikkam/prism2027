"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="w-full bg-page-bg text-text-body py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-14">
        <div className="w-full flex justify-center lg:justify-start">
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
                src="/image1.png"
                alt="Prism 2K27 Classical Dance Performance"
                fill
                sizes="(max-width: 640px) 290px, (max-width: 1024px) 380px, 460px"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
                priority
              />
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col items-center lg:items-start justify-center text-center lg:text-left min-w-0 px-2 sm:px-0">
          <p className="mb-3 text-xs sm:text-sm md:text-base font-bold tracking-[0.2em] uppercase text-accent-gold">
            PRAGATI ENGINEERING COLLEGE PRESENTS
          </p>

          <h1 className="text-title-primary font-black tracking-wider uppercase leading-none text-6xl sm:text-7xl md:text-8xl xl:text-[5.5rem]">
            PRISM 2K27
          </h1>

          <div className="mt-4 sm:mt-5 flex items-center gap-3 w-full max-w-xl justify-center lg:justify-start">
            <span className="h-[2px] w-10 sm:w-14 bg-accent-gold shrink-0" />
            <p className="text-sm sm:text-base md:text-lg lg:text-xl font-bold tracking-[0.18em] uppercase text-accent-gold">
              WHERE TALENT MEETS GRANDEUR
            </p>
            <span className="h-[2px] w-10 sm:w-14 bg-accent-gold shrink-0 lg:hidden" />
          </div>

          <p className="mt-5 sm:mt-6 max-w-xl text-lg sm:text-xl md:text-2xl leading-relaxed font-medium text-text-body">
            A Royal Celebration of Talent, Passion &amp; Brilliance.
          </p>

          <div className="mt-6 sm:mt-7 flex items-center gap-3.5 sm:gap-4 justify-center lg:justify-start">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-outline-gold bg-cream-gold shrink-0">
              <Image
                src="/bbclogo.jpeg"
                alt="Basement Blues Club Logo"
                fill
                sizes="(max-width: 640px) 48px, (max-width: 768px) 56px, 64px"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-base sm:text-lg md:text-xl font-semibold tracking-wide text-text-body">
              Presented by{" "}
              <span className="font-extrabold text-title-primary">
                Basement Blues Club
              </span>
            </p>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 sm:gap-6 w-full">
            <button
              type="button"
              className="px-7 py-3.5 min-h-[46px] rounded-md bg-btn-primary hover:bg-btn-hover text-cream-gold border border-outline-gold text-sm sm:text-base font-bold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-outline-gold"
            >
              REGISTER NOW
            </button>

            <motion.aside
              aria-label="Event Date and Time"
              className="shrink-0 w-[126px] sm:w-[136px] will-change-transform"
              style={{ transformOrigin: "top center" }}
              initial={{ y: 0, rotate: 0 }}
              animate={
                prefersReducedMotion
                  ? { y: 0, rotate: 0 }
                  : { y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <div className="h-1.5 w-full rounded-t-sm bg-outline-gold border border-accent-gold shadow-sm" />
              <div className="bg-accent-gold/80 p-[1.5px] [clip-path:polygon(0_0,100%_0,100%_100%,50%_87%,0_100%)]">
                <div className="relative bg-card-bg [clip-path:polygon(0_0,100%_0,100%_100%,50%_87%,0_100%)]">
                  <div className="bg-crimson-red/25 p-1 pb-6">
                    <div className="border-x border-t border-outline-gold/50 px-2 pt-2 pb-2 flex flex-col items-center text-center">
                      <span className="text-2xl sm:text-3xl font-black leading-none tabular-nums text-title-primary">
                        11
                      </span>
                      <span className="mt-0.5 text-[10px] font-extrabold tracking-[0.12em] uppercase text-text-body whitespace-nowrap">
                        January 2K27
                      </span>
                      <div className="my-1.5 flex items-center gap-1 w-16">
                        <span className="h-[1px] flex-1 bg-accent-gold/70" />
                        <span className="w-1 h-1 rotate-45 bg-outline-gold shrink-0" />
                        <span className="h-[1px] flex-1 bg-accent-gold/70" />
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-extrabold tracking-[0.1em] uppercase text-btn-primary tabular-nums whitespace-nowrap">
                        10 AM to 4 PM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
