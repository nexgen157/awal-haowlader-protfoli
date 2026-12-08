import { useState } from 'react';
import { ArrowUpRight, Check, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolioContent } from '@/context/PortfolioContentContext';
import type { TrainingCategory, TrainingProgram } from '@/types/portfolio';

const FILTER_OPTIONS: { key: TrainingCategory; label: string }[] = [
  { key: 'all', label: 'All Programs' },
  { key: 'professional', label: 'Career & Digital Skills' },
  { key: 'academic', label: 'Academic ICT' },
];

export function TrainingSection() {
  const {
    content: { trainingPrograms: TRAINING_PROGRAMS, personalInfo: PERSONAL_INFO },
  } = usePortfolioContent();
  const [category, setCategory] = useState<TrainingCategory>('all');
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram>(TRAINING_PROGRAMS[0]);
  const prefersReducedMotion = useReducedMotion();

  const visiblePrograms =
    category === 'all'
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((program) => program.category === category);

  const handleCategoryChange = (nextCategory: TrainingCategory) => {
    setCategory(nextCategory);
    const matching =
      nextCategory === 'all'
        ? TRAINING_PROGRAMS
        : TRAINING_PROGRAMS.filter((p) => p.category === nextCategory);
    if (matching.length > 0 && !matching.some((p) => p.id === selectedProgram.id)) {
      setSelectedProgram(matching[0]);
    }
  };

  const handleProgramInquiry = (programTitle: string) => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    window.dispatchEvent(
      new CustomEvent('prefill-contact-subject', {
        detail: `Training Inquiry: ${programTitle}`,
      })
    );
  };

  return (
    <section
      id="training"
      aria-label="Training and Services"
      className="relative overflow-hidden bg-[#071426] py-20 text-white sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[#3987FF]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              index="06"
              eyebrow="Training & Services"
              heading="Knowledge That Creates"
              emphasis="Opportunities"
              subtitle={`Structured skill-building and academic ICT programs delivered through ${PERSONAL_INFO.institutionName}.`}
              theme="dark"
            />
          </Reveal>

          {/* Category Filter Controls */}
          <Reveal delay={0.1}>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter training programs by category"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = category === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => handleCategoryChange(option.key)}
                    aria-pressed={isActive}
                    className={`border px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.14em] ${
                      isActive
                        ? 'border-[#3987FF] bg-[#3987FF] text-white'
                        : 'border-[#AAB7C8]/25 bg-[#0B1D36]/70 text-[#AAB7C8] hover:border-[#3987FF]/60 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Program Grid + Active Inspector */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {visiblePrograms.map((program) => {
              const isSelected = selectedProgram.id === program.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className={`group flex flex-col justify-between border p-6 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#3987FF] bg-[#153E75]/35 shadow-[0_14px_36px_rgba(0,0,0,0.3)]'
                      : 'border-[#AAB7C8]/15 bg-[#0B1D36]/75 hover:border-[#3987FF]/55 hover:bg-[#0B1D36]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3987FF]">
                        {program.code}
                      </span>
                      <span className="border border-[#AAB7C8]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#EAF3FF]/85">
                        {program.durationOrLevel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#AAB7C8]">
                      {program.overview}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#AAB7C8]/12 pt-4 text-xs font-medium text-[#EAF3FF]">
                    <span>{isSelected ? 'Selected Program' : 'Inspect Curriculum Focus'}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected
                          ? 'text-[#3987FF]'
                          : 'text-[#AAB7C8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Inspector Panel */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProgram.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="glass-navy-card sticky top-24 flex flex-col justify-between border border-[#3987FF]/40 p-7"
              >
                <div>
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#3987FF]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>{selectedProgram.code} · Program Brief</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                    {selectedProgram.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#EAF3FF]/80">
                    {selectedProgram.durationOrLevel}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#AAB7C8]">
                    {selectedProgram.overview}
                  </p>

                  <div className="mt-6 border-t border-[#AAB7C8]/15 pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAF3FF]">
                      Included Focus Areas
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {selectedProgram.focusAreas.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-center gap-2.5 text-sm text-[#EAF3FF]/90"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#3987FF]" aria-hidden="true" />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#AAB7C8]/15 pt-6">
                  <p className="text-xs leading-relaxed text-[#AAB7C8]">
                    Delivered at {PERSONAL_INFO.institutionName}. Contact directly for batch
                    schedules and enrollment guidance.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleProgramInquiry(selectedProgram.title)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#3987FF] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#153E75]"
                  >
                    <span>Inquire About This Program</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
