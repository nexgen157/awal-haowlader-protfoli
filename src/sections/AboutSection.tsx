import { Layers, Sparkles, Terminal } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { PortraitFrame } from '@/components/PortraitFrame';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolioContent } from '@/context/PortfolioContentContext';

const HIGHLIGHT_ICONS = [Terminal, Layers, Sparkles] as const;

export function AboutSection() {
  const {
    content: { aboutContent: ABOUT_CONTENT, personalInfo: PERSONAL_INFO },
  } = usePortfolioContent();
  return (
    <section
      id="about"
      aria-label="About Md. Awal Howlader"
      className="relative overflow-hidden bg-white py-20 text-[#071426] sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid-light pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Portrait Space & Institutional Note */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal>
              <PortraitFrame
                imageSrc={PERSONAL_INFO.aboutPortraitSrc}
                alt="Md. Awal Howlader — Educator, Technology Trainer, and Digital Skills Mentor"
                monogram={PERSONAL_INFO.monogram}
                captionTitle="Technology Education & Mentorship"
                captionSubtitle={PERSONAL_INFO.institutionName}
                theme="light"
                aspectClass="aspect-[3/4]"
                styleKey="aboutPortrait"
              />

              <div className="mt-8 border border-[#071426]/10 bg-[#EAF3FF]/65 p-6">
                <div className="flex items-center justify-between gap-4 border-b border-[#071426]/10 pb-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#153E75]">
                    Core Credentials
                  </p>
                  <BrandLogo size="sm" />
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#071426]/85">
                  {PERSONAL_INFO.designations.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#3987FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <SectionHeader
                index={ABOUT_CONTENT.sectionIndex}
                eyebrow={ABOUT_CONTENT.eyebrow}
                heading={ABOUT_CONTENT.headingPrefix}
                emphasis={ABOUT_CONTENT.headingEmphasis}
                theme="light"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 text-lg font-medium leading-relaxed text-[#071426] sm:text-xl">
                {ABOUT_CONTENT.leadParagraph}
              </p>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#071426]/75">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Editorial Focus Pillars */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#071426]/12 pt-8 sm:grid-cols-3">
              {ABOUT_CONTENT.highlights.map((highlight, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <Reveal key={highlight.label} delay={0.12 + idx * 0.06}>
                    <div className="flex h-full flex-col justify-between border border-[#071426]/10 bg-[#EAF3FF]/40 p-5 transition-colors hover:border-[#3987FF]/60 hover:bg-[#EAF3FF]/80">
                      <div>
                        <Icon className="h-5 w-5 text-[#153E75]" aria-hidden="true" />
                        <h3 className="mt-4 text-sm font-semibold tracking-tight text-[#071426]">
                          {highlight.label}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#071426]/75">
                          {highlight.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
