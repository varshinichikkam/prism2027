import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-dark-red/70 via-crimson-red/65 to-royal-burgundy/70 backdrop-blur-md supports-[backdrop-filter]:from-dark-red/60 supports-[backdrop-filter]:via-crimson-red/55 supports-[backdrop-filter]:to-royal-burgundy/60 border-b border-outline-gold/70 shadow-[inset_0_1px_0_rgba(255,241,194,0.28),0_6px_24px_-6px_rgba(74,0,31,0.35)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-6">
        <div className="flex items-center shrink-0">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-outline-gold bg-cream-gold shrink-0">
            <Image
              src="/prismlogo.png"
              alt="Prism 2K27 Logo"
              fill
              sizes="(max-width: 640px) 40px, (max-width: 768px) 48px, 56px"
              className="object-contain p-1"
              referrerPolicy="no-referrer"
              priority
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-3.5 md:gap-4 min-w-0">
          <div
            aria-hidden="true"
            className="flex items-center gap-1 sm:gap-1.5 shrink-0"
          >
            <span className="h-[1.5px] w-4 sm:w-10 md:w-14 bg-gradient-to-r from-transparent to-outline-gold" />
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-cream-gold/90" />
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-45 border border-outline-gold bg-cream-gold/90 shadow-[0_0_6px_rgba(212,175,55,0.65)]" />
          </div>

          <span className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-wide text-metallic-gold drop-shadow-[0_1px_2px_rgba(74,0,31,0.9)] whitespace-nowrap truncate">
            Prism 2K27
          </span>

          <div
            aria-hidden="true"
            className="flex items-center gap-1 sm:gap-1.5 shrink-0"
          >
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-45 border border-outline-gold bg-cream-gold/90 shadow-[0_0_6px_rgba(212,175,55,0.65)]" />
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-cream-gold/90" />
            <span className="h-[1.5px] w-4 sm:w-10 md:w-14 bg-gradient-to-l from-transparent to-outline-gold" />
          </div>
        </div>

        <div className="flex items-center justify-end shrink-0">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdWqZWtPZSmcaYkqjLOi1KqQhaEIsjb75-N-b0Olzd_JqVLnA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 py-2 sm:px-5 sm:py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md bg-deep-royal-red/85 hover:bg-btn-hover text-cream-gold border border-outline-gold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-outline-gold"
          >
            Registration closed
          </a>
        </div>
      </div>
    </header>
  );
}
