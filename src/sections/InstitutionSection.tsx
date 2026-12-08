import { Building, Camera, ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { DEFAULT_IMAGE_STYLE, usePortfolioContent } from '@/context/PortfolioContentContext';

export function InstitutionSection() {
  const {
    content: {
      institutionSlots: INSTITUTION_SHOWCASE_SLOTS,
      personalInfo: PERSONAL_INFO,
      trainingPrograms: TRAINING_PROGRAMS,
      visualSettings,
    },
  } = usePortfolioContent();
  return (
    <section
      id="institution"
      aria-label="NexGen Tech Computer Training Centre"
      className="relative bg-[#EAF3FF] py-20 text-[#071426] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="07"
                eyebrow="Associated Institution"
                heading="NexGen Tech Computer"
                emphasis="Training Centre, Jashore"
                subtitle="A dedicated learning environment in Jashore committed to structured computer education, web development, digital marketing, and academic ICT guidance."
                theme="light"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href={PERSONAL_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#071426] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#153E75]"
                >
                  <Globe className="h-4 w-4 text-[#3987FF]" aria-hidden="true" />
                  <span>Official Website</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#071426]/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#071426] transition-colors hover:border-[#3987FF] hover:text-[#153E75]"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Institutional Details Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-[#071426]/12 bg-white p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#153E75]">
                    <Building className="h-4 w-4 text-[#3987FF]" aria-hidden="true" />
                    <span>Institutional Profile</span>
                  </div>
                  <BrandLogo size="lg" />
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#071426]">
                  {PERSONAL_INFO.institutionName}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-[#071426]/10 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3987FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#071426]/55">
                        Address
                      </dt>
                      <dd className="mt-1 text-[#071426]/85">{PERSONAL_INFO.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3987FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#071426]/55">
                        Phone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={PERSONAL_INFO.phoneHref}
                          className="font-medium text-[#071426] hover:text-[#3987FF]"
                        >
                          {PERSONAL_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3987FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#071426]/55">
                        Email
                      </dt>
                      <dd className="mt-1 break-all">
                        <a
                          href={PERSONAL_INFO.emailHref}
                          className="font-medium text-[#071426] hover:text-[#3987FF]"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#071426]/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#153E75]">
                  Available Training Tracks
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TRAINING_PROGRAMS.map((program) => (
                    <span
                      key={program.id}
                      className="border border-[#071426]/12 bg-[#EAF3FF]/60 px-2.5 py-1 text-xs font-medium text-[#071426]"
                    >
                      {program.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Space for Real Classroom, Training, and Student Activity Photographs */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
            {INSTITUTION_SHOWCASE_SLOTS.map((slot, idx) => (
              <Reveal key={slot.id} delay={idx * 0.08} className="h-full">
                <figure className="flex h-full flex-col justify-between border border-[#071426]/12 bg-white p-4">
                  <div
                    style={{
                      borderRadius: `${
                        (visualSettings.imageStyles[`institution-${idx}`] ?? DEFAULT_IMAGE_STYLE)
                          .borderRadius
                      }px`,
                    }}
                    className={`relative overflow-hidden border border-[#071426]/10 bg-[#071426] ${slot.aspect}`}
                  >
                    {slot.imageSrc ? (
                      <img
                        src={slot.imageSrc}
                        alt={slot.imageAlt}
                        loading="lazy"
                        decoding="async"
                        style={{
                          objectFit: (
                            visualSettings.imageStyles[`institution-${idx}`] ?? DEFAULT_IMAGE_STYLE
                          ).objectFit,
                          objectPosition: `${
                            (
                              visualSettings.imageStyles[`institution-${idx}`] ??
                              DEFAULT_IMAGE_STYLE
                            ).positionX
                          }% ${
                            (
                              visualSettings.imageStyles[`institution-${idx}`] ??
                              DEFAULT_IMAGE_STYLE
                            ).positionY
                          }%`,
                        }}
                        className="h-full w-full transition-transform duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={slot.imageAlt}
                        className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(57,135,255,0.22),transparent_60%),linear-gradient(155deg,#0B1D36_0%,#071426_100%)] p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#3987FF]">
                            Gallery Slot
                          </span>
                          <Camera className="h-4 w-4 text-[#AAB7C8]" aria-hidden="true" />
                        </div>

                        <div className="my-auto border border-dashed border-[#AAB7C8]/25 p-4 text-center">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAF3FF]">
                            Photo Ready
                          </p>
                          <p className="mt-1.5 text-xs text-[#AAB7C8]">
                            {slot.label.split(' / ')[1]}
                          </p>
                        </div>

                        <span className="font-mono text-[10px] text-[#AAB7C8]/75">
                          NexGen Tech · Jashore
                        </span>
                      </div>
                    )}
                  </div>

                  <figcaption className="mt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#153E75]">
                      {slot.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#071426]/75">
                      {slot.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
