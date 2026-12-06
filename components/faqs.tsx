"use client";

import { useState } from "react";
import { Playfair_Display } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
});

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const PRISM_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "When and where is PRISM 2K27 being held?",
    answer:
      "PRISM 2K27 will take place on 11 January 2K27 from 10:00 AM to 4:00 PM at Pragati Engineering College, presented by Basement Blues Club.",
  },
  {
    id: "faq-2",
    question: "Who is eligible to participate in PRISM 2K27 events?",
    answer:
      "Students across departments at Pragati Engineering College and invited collegiate participants can register for solo and group cultural events.",
  },
  {
    id: "faq-3",
    question: "Which cultural categories are included in PRISM 2K27?",
    answer:
      "PRISM 2K27 features Classical Dance, Retro Theme Walk, Remake of a Scene / Dance, Dance, Musical Instruments, Reels Making, Skit, Singing, and Stand-Up Comedy.",
  },
  {
    id: "faq-4",
    question: "How do I register for my preferred event category?",
    answer:
      "Use the Register Now button in the header or hero section to complete your registration form and reserve your performance slot.",
  },
  {
    id: "faq-5",
    question: "Can a participant register for multiple events or team acts?",
    answer:
      "Yes, participants may enter multiple non-overlapping solo events as well as team categories such as Skit, Group Dance, and Reels Making.",
  },
];

export default function Faqs() {
  const [openId, setOpenId] = useState<string | null>(PRISM_FAQS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full flex flex-col">
      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-bold tracking-[0.24em] uppercase text-accent-gold mb-2">
          Event Guide
        </p>
        <h2
          className={`${playfair.className} text-3xl sm:text-4xl font-bold tracking-wide text-title-primary`}
        >
          Frequently Asked Questions
        </h2>
        <div
          aria-hidden="true"
          className="mt-3 flex items-center gap-2.5"
        >
          <span className="h-[2px] w-14 bg-outline-gold" />
          <span className="w-1.5 h-1.5 rotate-45 bg-btn-primary" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {PRISM_FAQS.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-colors duration-200 ${
                isOpen
                  ? "border-btn-primary bg-navbar-bg/85"
                  : "border-outline-gold/75 bg-warm-ivory hover:border-btn-primary/80"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(faq.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded-xl"
              >
                <span className="text-sm sm:text-base font-bold text-title-primary leading-snug">
                  {faq.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-btn-primary transition-transform duration-200 ease-out ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="px-5 pb-4 pt-0.5 text-sm text-text-body/90 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
