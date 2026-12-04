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

        <div className="flex flex-col items-center lg:items-start justify-center text-center lg:text-left px-2 sm:px-0">
          <h1 className="text-title-primary font-black tracking-wider uppercase leading-none text-5xl sm:text-6xl md:text-7xl xl:text-8xl">
            PRISM 2K27
          </h1>

          <div className="mt-4 sm:mt-5 flex items-center gap-3 w-full max-w-md justify-center lg:justify-start">
            <span className="h-[2px] w-10 sm:w-14 bg-accent-gold shrink-0" />
            <p className="text-xs sm:text-sm md:text-base font-bold tracking-[0.18em] uppercase text-accent-gold">
              WHERE TALENT MEETS GRANDEUR
            </p>
            <span className="h-[2px] w-10 sm:w-14 bg-accent-gold shrink-0 lg:hidden" />
          </div>

          <div className="mt-5 sm:mt-6 space-y-2 max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-text-body">
            <p className="font-medium">
              A Royal Celebration of Talent, Passion &amp; Brilliance.
            </p>
            <p className="font-medium">
              The Cultural Fest of Pragati University.
            </p>
            <p className="pt-2 font-bold text-btn-primary">
              Let&apos;s meet 11th of January 2K27
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
