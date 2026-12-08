import { Building2, CheckCircle2, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolioContent } from '@/context/PortfolioContentContext';

export function ExperienceSection() {
  const {
    content: { experienceItems: EXPERIENCE_ITEMS, personalInfo: PERSONAL_INFO },
  } = usePortfolioContent();
  const currentRole = EXPERIENCE_ITEMS[0];

  return (
    <section
      id="experience"
      aria-label="Professional Experience and Leadership"
      className="relative bg-[#EAF3FF] py-20 text-[#071426] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="04"
                eyebrow="Leadership & Practice"
                heading="Leading Applied"
                emphasis="Digital Education."
                subtitle="Focused institutional leadership centered on practical technical instruction, mentorship, and career-oriented skill readiness."
                theme="light"
              />

              <div className="mt-8 border border-[#153E75]/20 bg-white p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-[#153E75]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                      Active Appointment
                    </span>
                  </div>
                  <BrandLogo size="sm" />
                </div>
                <p className="mt-3 text-base font-semibold text-[#071426]">
                  {currentRole.organization}
                </p>
                <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-[#071426]/70">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3987FF]" aria-hidden="true" />
                  <span>{currentRole.location}</span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Timeline / Feature Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative border border-[#071426]/12 bg-white p-7 shadow-[0_20px_50px_rgba(7,20,38,0.06)] sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#071426]/10 pb-6">
                  <div>
                    <span className="inline-block border border-[#3987FF]/40 bg-[#EAF3FF] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#153E75]">
                      {currentRole.statusLabel}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#071426] sm:text-3xl">
                      {currentRole.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#153E75]">
                      {currentRole.organization}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 overflow-hidden border border-[#153E75]/25 bg-white">
                      <img
                        src={PERSONAL_INFO.heroPortraitSrc}
                        alt={PERSONAL_INFO.fullName}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <span className="font-serif text-5xl italic text-[#071426]/12">01</span>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#071426]/80">
                  {currentRole.overview}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#153E75]">
                    Core Responsibilities
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {currentRole.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex items-start gap-3.5 border-b border-[#071426]/8 pb-3.5 text-sm leading-relaxed text-[#071426]/85 last:border-b-0 last:pb-0"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#3987FF]"
                          aria-hidden="true"
                        />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
