import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/BrandLogo';
import { NAV_ITEMS, PERSONAL_INFO } from '@/data/portfolioData';
import { useActiveSection } from '@/hooks/useActiveSection';
import type { NavSectionId } from '@/types/portfolio';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId: NavSectionId) => {
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-navy border-b border-[#AAB7C8]/15 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.28)]'
          : 'border-b border-transparent bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <BrandLogo
            size="sm"
            variant="header"
            priority
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-white">
              {PERSONAL_INFO.fullName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#AAB7C8] sm:block">
              Director &amp; Trainer · NexGen Tech
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-white' : 'text-[#AAB7C8] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-3 bottom-0.5 h-[2px] bg-[#3987FF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden items-center gap-2 border border-[#3987FF]/55 bg-[#153E75]/55 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:border-[#3987FF] hover:bg-[#3987FF] sm:inline-flex"
          >
            <span>Get In Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#AAB7C8]/25 bg-[#0B1D36]/80 text-white transition-colors hover:border-[#3987FF] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#AAB7C8]/15 bg-[#071426]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
              <div className="grid grid-cols-1 divide-y divide-[#AAB7C8]/10 border border-[#AAB7C8]/15">
                {NAV_ITEMS.map((item) => {
                  const isActive = location.pathname === '/' && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between px-4 py-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#153E75]/35 text-white'
                          : 'text-[#AAB7C8] hover:bg-[#0B1D36] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#3987FF]">{item.index}</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#3987FF] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#153E75]"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center border border-[#AAB7C8]/25 px-4 py-3 font-mono text-xs text-[#EAF3FF] transition-colors hover:border-[#3987FF]"
                >
                  Call {PERSONAL_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
