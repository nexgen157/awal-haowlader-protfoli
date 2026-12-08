import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  GraduationCap,
  Megaphone,
  Monitor,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolioContent } from '@/context/PortfolioContentContext';
import type { ExpertiseItem } from '@/types/portfolio';

const ICON_MAP = {
  code: Code2,
  megaphone: Megaphone,
  briefcase: Briefcase,
  monitor: Monitor,
  graduation: GraduationCap,
} as const;

export function ExpertiseSection() {
  const {
    content: { expertiseItems: EXPERTISE_ITEMS },
  } = usePortfolioContent();
  const [selectedId, setSelectedId] = useState<string>(EXPERTISE_ITEMS[0]?.id ?? '');
  const prefersReducedMotion = useReducedMotion();

  const activeItem: ExpertiseItem =
    EXPERTISE_ITEMS.find((item) => item.id === selectedId) ?? EXPERTISE_ITEMS[0];
  const ActiveIcon = ICON_MAP[activeItem.iconKey];

  const handleInquireClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="expertise"
      aria-label="Professional Expertise"
      className="relative overflow-hidden bg-[#071426] py-20 text-white sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-[#3987FF]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Professional Expertise"
            heading="Five Core Disciplines."
            emphasis="One Practical Standard."
            subtitle="Each discipline combines structured theoretical clarity with applied, real-world training designed for modern digital capability."
            theme="dark"
          />
        </Reveal>

        {/* Interactive Split Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Five Interactive Visual Blocks */}
          <div className="space-y-3 lg:col-span-6" role="tablist" aria-label="Expertise disciplines">
            {EXPERTISE_ITEMS.map((item) => {
              const Icon = ICON_MAP[item.iconKey];
              const isSelected = item.id === activeItem.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`expertise-panel-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  className={`group flex w-full items-start justify-between gap-4 border p-5 text-left transition-all duration-300 sm:p-6 ${
                    isSelected
                      ? 'border-[#3987FF] bg-[#153E75]/35 shadow-[0_16px_40px_rgba(0,0,0,0.28)]'
                      : 'border-[#AAB7C8]/15 bg-[#0B1D36]/65 hover:border-[#3987FF]/50 hover:bg-[#0B1D36]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                        isSelected
                          ? 'border-[#3987FF] bg-[#3987FF] text-white'
                          : 'border-[#AAB7C8]/25 bg-[#071426] text-[#3987FF]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3987FF]">
                          {item.index}
                        </span>
                        <span className="text-xs text-[#AAB7C8]">{item.subtitle}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-white sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                      isSelected
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#3987FF]'
                        : 'text-[#AAB7C8]/50 group-hover:text-white'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Editorial Inspection Stage */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                id={`expertise-panel-${activeItem.id}`}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="glass-navy-card flex h-full flex-col justify-between border border-[#3987FF]/35 p-7 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#AAB7C8]/15 pb-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center border border-[#3987FF]/50 bg-[#071426] text-[#3987FF]">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3987FF]">
                          Discipline {activeItem.index}
                        </p>
                        <p className="text-xs text-[#AAB7C8]">{activeItem.subtitle}</p>
                      </div>
                    </div>

                    <span className="font-serif text-4xl italic text-[#AAB7C8]/25">
                      {activeItem.index}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {activeItem.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#AAB7C8]">
                    {activeItem.summary}
                  </p>

                  <div className="mt-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EAF3FF]">
                      Key Focus Areas
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {activeItem.pillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="flex items-start gap-3 border-b border-[#AAB7C8]/10 pb-3 text-sm text-[#EAF3FF]/90 last:border-b-0 last:pb-0"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#3987FF]"
                            aria-hidden="true"
                          />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#AAB7C8]/15 pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3987FF]">
                    Learning Outcome
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB7C8]">
                    {activeItem.outcome}
                  </p>

                  <button
                    type="button"
                    onClick={handleInquireClick}
                    className="mt-6 inline-flex items-center gap-2 border border-[#3987FF]/55 bg-[#071426]/80 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#3987FF]"
                  >
                    <span>Discuss This Discipline</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
