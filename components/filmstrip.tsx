"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type FilmFrame = {
  id: string;
  code: string;
  src: string;
  alt: string;
};

const FILM_FRAMES: FilmFrame[] = [
  {
    id: "frame-1",
    code: "01A",
    src: "/image1.png",
    alt: "PRISM 2K27 classical dance performance beneath a royal arch",
  },
  {
    id: "frame-2",
    code: "02A",
    src: "/image2.png",
    alt: "PRISM 2K27 live vocalist and acoustic guitarist under warm stage lights",
  },
  {
    id: "frame-3",
    code: "03A",
    src: "/image3.png",
    alt: "Vintage cinema projector casting a golden beam across crimson theater seats",
  },
  {
    id: "frame-4",
    code: "04A",
    src: "/image4.jpg",
    alt: "Classical tabla percussionist hands illuminated in dramatic spotlight",
  },
  {
    id: "frame-5",
    code: "05A",
    src: "/image5.png",
    alt: "Theatrical stage framed by royal crimson curtains and floating script pages",
  },
  {
    id: "frame-6",
    code: "06A",
    src: "/image6.png",
    alt: "PRISM 2K27 grand circular stage band ensemble in golden light",
  },
];

const SPROCKETS_PER_FRAME = 4;
const TRACK_REPEATS = [0, 1, 2];

function SprocketRow({ code, position }: { code: string; position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full flex items-center justify-between gap-0.5 px-0.5 ${
        position === "top" ? "pb-0.5" : "pt-0.5"
      }`}
    >
      <span className="text-[5px] sm:text-[6px] font-mono font-bold tracking-[0.08em] text-champagne-gold/75 select-none shrink-0">
        {position === "top" ? `P27•${code}` : `35MM`}
      </span>
      <div className="flex items-center justify-between gap-0.5 flex-1">
        {Array.from({ length: SPROCKETS_PER_FRAME }).map((_, index) => (
          <span
            key={index}
            className="h-1 sm:h-1.5 w-1.5 sm:w-2 rounded-[1.5px] bg-warm-ivory/90 border border-outline-gold/80 shadow-[inset_0_1px_1px_var(--color-deep-royal-red)] shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

function FilmStripTrack({
  trackKey,
  imageParallaxY,
}: {
  trackKey: string;
  imageParallaxY: ReturnType<typeof useTransform<number, number>>;
}) {
  return (
    <div
      aria-hidden={trackKey === "copy" ? true : undefined}
      className="flex shrink-0 items-stretch gap-1.5 sm:gap-2 pr-1.5 sm:pr-2"
    >
      {TRACK_REPEATS.map((repeatIdx) =>
        FILM_FRAMES.map((frame) => (
          <div
            key={`${trackKey}-${repeatIdx}-${frame.id}`}
            className="group relative flex flex-col shrink-0 w-[64px] sm:w-[76px] md:w-[88px]"
          >
            <SprocketRow code={frame.code} position="top" />

            {/* Compact rectangular cinema frame */}
            <div className="relative w-full aspect-[16/10] rounded-[3px] p-[1px] bg-gradient-to-br from-outline-gold via-champagne-gold/75 to-accent-gold shadow-[0_4px_10px_-3px_var(--color-deep-royal-red)]">
              <div className="relative w-full h-full rounded-[2px] overflow-hidden bg-deep-royal-red border border-warm-ivory/25">
                <motion.div
                  style={{ y: imageParallaxY }}
                  className="absolute inset-x-0 -top-[8%] h-[116%] w-full will-change-transform"
                >
                  <Image
                    src={frame.src}
                    alt={trackKey === "primary" && repeatIdx === 0 ? frame.alt : ""}
                    fill
                    sizes="(max-width: 640px) 64px, (max-width: 768px) 76px, 88px"
                    className="object-cover contrast-[1.06] saturate-[1.05] brightness-[0.95] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Subtle vintage projector lighting & vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--color-deep-royal-red)_125%)] opacity-60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-royal-burgundy/35 via-transparent to-champagne-gold/20 mix-blend-soft-light"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-champagne-gold/25"
                />
              </div>
            </div>

            <SprocketRow code={frame.code} position="bottom" />
          </div>
        ))
      )}
    </div>
  );
}

export default function FilmStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const stripParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [6, -6]
  );
  const stripParallaxX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [16, -16]
  );
  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-5, 5]
  );

  return (
    <section
      ref={sectionRef}
      aria-label="PRISM 2K27 Vintage Cinema Film Strip"
      className="relative w-full overflow-x-clip py-1.5 sm:py-2 bg-page-bg"
    >
      {/* Compact horizontal celluloid film strip */}
      <motion.div
        style={{ y: stripParallaxY }}
        className="relative w-full will-change-transform"
      >
        <div className="relative w-full overflow-hidden border-y-[1.5px] border-outline-gold bg-gradient-to-b from-deep-royal-red via-royal-burgundy to-deep-royal-red py-0.5 sm:py-1 shadow-[0_10px_22px_-10px_var(--color-deep-royal-red),0_-6px_16px_-10px_var(--color-deep-royal-red)]">
          {/* Inner champagne hairline borders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[2px] h-[1px] bg-champagne-gold/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[2px] h-[1px] bg-champagne-gold/45"
          />

          {/* Vintage celluloid grain & subtle projector scanline texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,transparent_0px,transparent_3px,var(--color-deep-royal-red)_3px,var(--color-deep-royal-red)_4px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_110%_at_50%_50%,var(--color-champagne-gold)/12,transparent_70%)]"
          />

          {/* Parallax drift layer + seamless right-to-left continuous marquee */}
          <motion.div
            style={{ x: stripParallaxX }}
            className="relative z-10 -ml-6 w-max will-change-transform"
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 54,
                      repeat: Infinity,
                      ease: "linear",
                    }
              }
              className="flex w-max items-stretch will-change-transform"
            >
              <FilmStripTrack trackKey="primary" imageParallaxY={imageParallaxY} />
              <FilmStripTrack trackKey="copy" imageParallaxY={imageParallaxY} />
            </motion.div>
          </motion.div>

          {/* Left & right soft cinema-gate vignette curtains */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-14 lg:w-20 bg-gradient-to-r from-deep-royal-red via-deep-royal-red/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-14 lg:w-20 bg-gradient-to-l from-deep-royal-red via-deep-royal-red/70 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
