import { BookOpen } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolioContent } from '@/context/PortfolioContentContext';

export function EducationSection() {
  const {
    content: { educationItems: EDUCATION_ITEMS },
  } = usePortfolioContent();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Academic Foundation"
      className="relative bg-white py-20 text-[#071426] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="05"
                eyebrow="Education"
                heading="Academic"
                emphasis="Foundation"
                subtitle="Formal academic milestones that inform a disciplined, structured approach to teaching and technical mentorship."
                theme="light"
              />
            </Reveal>
          </div>

          {/* Vertical Animated Timeline */}
          <div className="lg:col-span-7">
            <div className="relative pl-8 sm:pl-12">
              {/* Vertical Spine */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ originY: 0 }}
                className="absolute bottom-4 left-3 top-2 w-px bg-gradient-to-b from-[#3987FF] via-[#153E75]/45 to-[#071426]/10 sm:left-4"
              />

              <div className="space-y-10">
                {EDUCATION_ITEMS.map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 0.12}>
                    <article className="relative border border-[#071426]/12 bg-[#EAF3FF]/35 p-6 transition-colors hover:border-[#3987FF]/55 hover:bg-[#EAF3FF]/65 sm:p-8">
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center border border-[#3987FF] bg-white sm:-left-[41px]"
                      >
                        <span className="h-2 w-2 bg-[#3987FF]" />
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#153E75]">
                          Milestone {item.index}
                        </span>
                        <BookOpen className="h-4 w-4 text-[#3987FF]" aria-hidden="true" />
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#071426] sm:text-2xl">
                        {item.level}
                      </h3>
                      <p className="mt-1 font-serif text-xl italic text-[#153E75]">
                        {item.institution}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#071426]/75 sm:text-base">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
