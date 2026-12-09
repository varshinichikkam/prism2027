
"use client";

import { motion, useReducedMotion } from "motion/react";
import { Phone, MessageCircle } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="18" cy="6" r="1" fill="currentColor" />
  </svg>
);

const CONTACT_BLOCKS = [
  {
    id: "instagram",
    label: "Instagram",
    value: "@prism2k27_official",
    detail: "Follow event highlights",
    href: "https://www.instagram.com/prism_2k27?utm_source=qr&gwpx=a2djMXg2c25iOXg3",
    external: true,
    icon: InstagramIcon,
  },
  {
    id: "phone",
    label: "Contact Number",
    value: "+919398671287",
    detail: "Student helpdesk",
    href: "tel:+919398671287",
    external: false,
    icon: Phone,
  },
  {
    id: "whatsapp",
    label: "WhatsApp Community",
    value: "PRISM 2K27 Updates",
    detail: "Join live announcements",
    href: "https://chat.whatsapp.com/LU6GoOdruuX4RPPIavbHgo?s=cl&p=a&iam=2",
    external: true,
    icon: MessageCircle,
  },
];

export default function ContactUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full flex flex-col">
      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-bold tracking-[0.24em] uppercase text-accent-gold mb-2">
          Get In Touch
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide text-title-primary">
          Contact Us
        </h2>

        <div aria-hidden="true" className="mt-3 flex items-center gap-2.5">
          <span className="h-[2px] w-14 bg-outline-gold" />
          <span className="w-1.5 h-1.5 rotate-45 bg-btn-primary" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CONTACT_BLOCKS.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className={`group flex flex-col justify-between gap-4 rounded-xl border border-outline-gold/75 bg-warm-ivory p-5 text-left transition-colors duration-200 hover:border-btn-primary hover:bg-navbar-bg/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold shadow-[0_8px_22px_-14px_var(--color-deep-royal-red)] will-change-transform ${
                index === CONTACT_BLOCKS.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-burgundy text-champagne-gold border border-outline-gold/70 group-hover:bg-btn-primary transition-colors duration-200 shrink-0">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-accent-gold">
                  {item.label}
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-base font-bold text-title-primary group-hover:text-btn-primary transition-colors duration-150 break-words">
                  {item.value}
                </p>

                <p className="mt-1 text-xs font-medium text-text-body/75">
                  {item.detail}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
