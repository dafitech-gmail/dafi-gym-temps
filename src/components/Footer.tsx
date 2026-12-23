import { Instagram, Facebook, Youtube } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, PROGRAMS } from '../data/clubData';

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
} as const;

interface FooterProps {
  phoneDisplayOverride?: string;
  socialOverrides?: Record<'instagram' | 'facebook' | 'youtube', string>;
}

export function Footer({ phoneDisplayOverride, socialOverrides }: FooterProps) {
  const year = new Date().getFullYear();
  const activePhone = phoneDisplayOverride || BUSINESS_INFO.phoneDisplay;
  const activePhoneHref = `tel:${activePhone.replace(/[^\d+]/g, '')}`;

  const handleAnchor = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#090909] border-t border-[#292929]">
      {/* Subtle Electric Lime Accent Bar */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-[#C8FF00] via-[#C8FF00]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-20 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#292929]">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleAnchor('#home');
              }}
              className="font-display-tight text-4xl tracking-[0.06em] text-white hover:text-[#C8FF00] transition-colors inline-block"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-4 text-[14px] leading-relaxed text-[#A1A1A1] max-w-sm">
              {BUSINESS_INFO.shortDescription}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {BUSINESS_INFO.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.id];
                const href = socialOverrides?.[social.id] || social.href;
                const isExternal = href.startsWith('http');
                return (
                  <a
                    key={social.id}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    title={social.note}
                    aria-label={`${BUSINESS_INFO.name} on ${social.label}`}
                    onClick={(e) => {
                      if (href.startsWith('#')) {
                        e.preventDefault();
                        handleAnchor(href);
                      }
                    }}
                    className="w-10 h-10 border border-[#292929] flex items-center justify-center text-[#A1A1A1] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchor(link.href);
                    }}
                    className="text-[14px] text-[#A1A1A1] hover:text-[#C8FF00] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white mb-5">
              Programs
            </h3>
            <ul className="space-y-2.5">
              {PROGRAMS.map((program) => (
                <li key={program.id}>
                  <a
                    href="#programs"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchor('#programs');
                    }}
                    className="text-[14px] text-[#A1A1A1] hover:text-[#C8FF00] transition-colors"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white mb-5">
              Contact
            </h3>
            <address className="not-italic text-[14px] leading-relaxed text-[#A1A1A1]">
              {BUSINESS_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 space-y-1.5 text-[14px]">
              <a
                href={activePhoneHref}
                className="block text-white hover:text-[#C8FF00] transition-colors tabular-nums"
              >
                {activePhone}
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="block text-[#A1A1A1] hover:text-[#C8FF00] transition-colors break-all"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#A1A1A1]">
          <p className="tabular-nums">
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-[#D4D4D4]">
            Proposal Demo Only — Do not use for any other purpose.
          </p>
          <p>Thudiyalur, Coimbatore · Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
