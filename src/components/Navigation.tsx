import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigationConfig } from "../config";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!navigationConfig.logo) return null;

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-[#080808]/95 backdrop-blur-md border-b border-white/10 py-3.5"
          : "bg-gradient-to-b from-black/70 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex items-center gap-3"
        >
          <img
            src="/LOGO_OSKADUSI.png"
            alt={navigationConfig.logo}
            className="h-9 w-auto object-contain"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {navigationConfig.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/osissmkn2bekasi/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-md bg-highlight text-white text-sm font-medium hover:bg-[#b30000] transition-colors duration-200"
          >
            Join Us
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-white rounded-md hover:bg-white/10 transition-colors"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="lg:hidden border-t border-white/10 bg-[#0c0c0c] px-6 py-6 flex flex-col gap-4"
        >
          {navigationConfig.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-base font-medium text-white/80 hover:text-white py-2 border-b border-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/osissmkn2bekasi/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 w-full py-3 rounded-md bg-highlight text-center text-white text-sm font-semibold hover:bg-[#b30000] transition-colors"
          >
            Join Us
          </a>
        </nav>
      )}
    </header>
  );
}
