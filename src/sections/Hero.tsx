import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroConfig } from "../config";

function getResponsiveHeroBg(width: number): string {
  if (width < 768) return "/OSKADUSI_MOBILE.webp";
  if (width < 1280) return "/OSKADUSI_SQUARE.webp";
  return heroConfig.backgroundImage || "/OSKADUSI.webp";
}

export function Hero() {
  const [bg, setBg] = useState(() =>
    typeof window !== "undefined"
      ? getResponsiveHeroBg(window.innerWidth)
      : "/OSKADUSI.webp",
  );

  useEffect(() => {
    const updateImage = () => {
      setBg(getResponsiveHeroBg(window.innerWidth));
    };

    window.addEventListener("resize", updateImage, { passive: true });
    return () => window.removeEventListener("resize", updateImage);
  }, []);

  if (!heroConfig.title) return null;

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={bg}
          alt="OSKADUSI Hero Background"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        {/* Clean conventional dark gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-[#080808]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
        <img
          src="/LOGO_OSKADUSI.png"
          alt={heroConfig.title}
          className="w-52 md:w-64 h-auto mb-8 object-contain drop-shadow-lg"
        />

        <h1 className="sr-only">{heroConfig.title}</h1>

        <div className="premium-divider max-w-xs mb-6" />

        <p className="text-lg md:text-2xl text-white/85 font-light tracking-[0.25em] uppercase mb-10">
          {heroConfig.subtitle}
        </p>

        {/* Conventional CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#programs"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-highlight text-white text-sm font-semibold hover:bg-[#b30000] transition-colors duration-200"
          >
            Explore Programs
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-white/25 bg-white/5 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/15 transition-colors duration-200"
          >
            About Us
          </a>
        </div>
      </div>

      {/* Copyright - bottom right */}
      <div className="hidden sm:flex absolute right-8 bottom-8 z-10 items-center gap-3">
        <span className="w-px h-6 bg-white/20 inline-block" />
        <span className="text-xs text-white/40 tracking-widest uppercase">
          {heroConfig.copyright}
        </span>
      </div>
    </section>
  );
}
