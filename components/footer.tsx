import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/#events" },
  { label: "Schedule", href: "/#schedule" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Register", href: "/#register" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-navbar-bg text-text-body border-t border-outline-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-extrabold tracking-wide text-title-primary whitespace-nowrap"
            >
              PRISM 2K27
            </Link>
            <p className="text-xs sm:text-sm text-accent-gold">
              Where Talent Meets Grandeur
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-text-body hover:text-btn-primary transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 pt-5 border-t border-outline-gold/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-text-body">
          <p>&copy; 2027 Prism 2K27. All rights reserved.</p>

          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-outline-gold bg-cream-gold shrink-0">
              <Image
                src="/bbclogo.jpeg"
                alt="Basement Blues Club Logo"
                fill
                sizes="28px"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-text-body">
              Organized by{" "}
              <span className="font-bold text-title-primary">
                Basement Blues Club
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
