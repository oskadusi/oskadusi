import { Link } from "react-router-dom";
import {
  Instagram,
  Dribbble,
  ArrowUpRight,
  Music,
  Youtube,
  Mail,
} from "lucide-react";
import { footerConfig } from "../config";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram,
  Dribbble,
  Music,
  Youtube,
  Mail,
};

export function Footer() {
  if (!footerConfig.copyright) return null;

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <img
              src="/LOGO_OSKADUSI.png"
              alt="OSKADUSI"
              loading="lazy"
              decoding="async"
              className="h-9 w-auto mb-4 object-contain"
            />
            <p className="text-sm text-white/60 max-w-sm leading-relaxed mb-6">
              {footerConfig.tagline}
            </p>
            <a
              href={footerConfig.ctaHref}
              target={footerConfig.ctaHref.startsWith("http") ? "_blank" : undefined}
              rel={footerConfig.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 text-sm font-semibold text-highlight hover:underline"
            >
              {footerConfig.ctaText}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {footerConfig.navLinks1.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link
                      to={link.href}
                      className="text-sm text-white/65 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-white/65 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social links column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
              Connect With Us
            </h3>
            <ul className="space-y-2.5">
              {footerConfig.navLinks2.map((link) => {
                const IconComponent = link.icon ? iconMap[link.icon] : null;
                const isExternal = link.href.startsWith("http");
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2.5 text-sm text-white/65 hover:text-white transition-colors"
                    >
                      {IconComponent && (
                        <IconComponent className="w-4 h-4 text-highlight" />
                      )}
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>{footerConfig.copyright}</p>
          <p>OSIS SMKN 2 Kota Bekasi</p>
        </div>
      </div>
    </footer>
  );
}
