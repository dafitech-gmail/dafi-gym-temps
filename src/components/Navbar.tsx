import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/clubData';

interface NavbarProps {
  onJoinClick: () => void;
}

export function Navbar({ onJoinClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavLinkClick = (href: string) => {
    setMobileOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-[var(--demo-bar-h)] inset-x-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#090909]/95 backdrop-blur-md border-b border-[#292929]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[var(--nav-h)] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick('#home');
            }}
            className="font-display-tight text-[26px] sm:text-[28px] tracking-[0.06em] text-white whitespace-nowrap shrink-0 hover:text-[#C8FF00] transition-colors"
            aria-label={`${BUSINESS_INFO.name} Home`}
          >
            {BUSINESS_INFO.name}
          </a>

          {/* Zone 2: Clean single-line navigation links with active highlight */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick(link.href);
                  }}
                  className={`relative py-1 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 group ${
                    isActive ? 'text-white' : 'text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[#C8FF00] transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJoinClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.12em] hover:bg-[#d7ff40] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join Now
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#292929] text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        {!shouldReduceMotion && scrolled && (
          <motion.div
            style={{ scaleX }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8FF00] origin-left"
            aria-hidden="true"
          />
        )}
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-[calc(var(--demo-bar-h)+var(--nav-h))] z-40 bg-[#090909] lg:hidden overflow-y-auto"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-5 py-8 flex flex-col justify-between min-h-[calc(100svh-var(--demo-bar-h)-var(--nav-h))]"
            >
              <div className="flex flex-col divide-y divide-[#292929] border-t border-b border-[#292929]">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.3 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavLinkClick(link.href);
                      }}
                      className={`py-5 flex items-center justify-between font-display-tight text-4xl transition-colors ${
                        isActive ? 'text-[#C8FF00]' : 'text-white hover:text-[#C8FF00]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-sans font-semibold tracking-[0.16em] text-[#A1A1A1] tabular-nums">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="pt-10 space-y-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onJoinClick();
                  }}
                  className="w-full py-4 bg-[#C8FF00] text-[#090909] font-extrabold text-sm uppercase tracking-[0.14em] flex items-center justify-center gap-2 hover:bg-[#d7ff40] transition-colors cursor-pointer"
                >
                  Book Free Trial
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </button>
                <div className="text-xs text-[#A1A1A1] space-y-1">
                  <p>{BUSINESS_INFO.phoneDisplay}</p>
                  <p>Thudiyalur, Coimbatore · Tamil Nadu</p>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
