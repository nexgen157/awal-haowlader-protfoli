import { ArrowDown, ArrowRight, Compass, Globe, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from '@/components/BrandLogo';
import { PortraitFrame } from '@/components/PortraitFrame';
import { usePortfolioContent } from '@/context/PortfolioContentContext';

export function HeroSection() {
  const {
    content: { personalInfo: PERSONAL_INFO },
  } = usePortfolioContent();
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#071426] pt-22 pb-12 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Architectural Grid & Controlled Blue Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-12 h-[520px] w-[520px] rounded-full bg-[#3987FF]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-[380px] w-[380px] rounded-full bg-[#153E75]/30 blur-[110px]"
      />

      {/* Subtle Animated Geometric Technology Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M 80 120 L 420 120 L 520 220 L 1120 220"
          fill="none"
          stroke="#3987FF"
          strokeWidth="1"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 160 580 L 660 580 L 760 460 L 1140 460"
          fill="none"
          stroke="#AAB7C8"
          strokeWidth="0.75"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, delay: 0.3, ease: 'easeOut' }}
        />
        <circle cx="520" cy="220" r="3.5" fill="#3987FF" />
        <circle cx="760" cy="460" r="3.5" fill="#AAB7C8" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Editorial Typography & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 border border-[#3987FF]/35 bg-[#0B1D36]/85 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 bg-[#3987FF]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EAF3FF]">
                01 / Portfolio Identity
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl xl:text-[4.5rem]">
              {PERSONAL_INFO.fullName}
            </h1>

            <p className="mt-4 font-serif text-2xl font-normal italic leading-snug text-[#EAF3FF] sm:text-3xl lg:text-[2.1rem]">
              {PERSONAL_INFO.subtitle}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#AAB7C8] sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary Role Strip */}
            <div className="mt-7 border-l-2 border-[#3987FF] pl-4">
              <div className="flex flex-wrap items-center gap-3.5">
                <BrandLogo size="md" priority />
                <p className="text-sm font-medium tracking-wide text-white sm:text-base">
                  {PERSONAL_INFO.primaryRoleLine}
                </p>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 border border-[#AAB7C8]/20 bg-[#0B1D36]/80 px-3 py-1 font-mono text-[11px] text-[#EAF3FF]">
                  <Globe className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
                  Web Design &amp; Development
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#AAB7C8]/20 bg-[#0B1D36]/80 px-3 py-1 font-mono text-[11px] text-[#EAF3FF]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
                  Freelancing Trainer (NSDA Level-3)
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#AAB7C8]/20 bg-[#0B1D36]/80 px-3 py-1 font-mono text-[11px] text-[#EAF3FF]">
                  <Compass className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
                  Digital Marketing for Freelancing
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToSection('expertise')}
                className="group inline-flex items-center justify-center gap-3 bg-[#3987FF] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-[#153E75]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-3 border border-[#AAB7C8]/30 bg-[#0B1D36]/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all hover:border-[#3987FF] hover:bg-[#153E75]/45"
              >
                <span>Get In Touch</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Architectural Portrait Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[310px] sm:max-w-md lg:col-span-5 lg:max-w-none"
          >
            <PortraitFrame
              imageSrc={PERSONAL_INFO.heroPortraitSrc}
              alt="Md. Awal Howlader — Director & Trainer at NexGen Tech Computer Training Centre, Jashore"
              monogram={PERSONAL_INFO.monogram}
              captionTitle={PERSONAL_INFO.fullName}
              captionSubtitle="Director & Trainer · NexGen Tech Computer Training Centre"
              theme="dark"
              priority
              aspectClass="aspect-[3/4]"
              styleKey="heroPortrait"
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex items-center justify-between border-t border-[#AAB7C8]/12 pt-6">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#AAB7C8] transition-colors hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#AAB7C8]/25 transition-colors group-hover:border-[#3987FF]">
              <ArrowDown className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
            </span>
            <span>Scroll to Explore</span>
          </button>

          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#AAB7C8]/75 sm:block">
            Jashore · Bangladesh
          </span>
        </div>
      </div>
    </section>
  );
}
