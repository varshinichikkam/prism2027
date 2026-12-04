import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-navbar-bg/65 backdrop-blur-md supports-[backdrop-filter]:bg-navbar-bg/55 border-b border-outline-gold/70">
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

        <div className="flex justify-center min-w-0">
          <span className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-wide text-metallic-gold drop-shadow-[0_1px_1px_var(--color-deep-royal-red)] whitespace-nowrap truncate">
            Prism 2K27
          </span>
        </div>

        <div className="flex items-center justify-end shrink-0">
          <button
            type="button"
            className="px-3 py-2 sm:px-5 sm:py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md bg-btn-primary hover:bg-btn-hover text-cream-gold border border-outline-gold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-outline-gold"
          >
            Register Now
          </button>
        </div>
      </div>
    </header>
  );
}
