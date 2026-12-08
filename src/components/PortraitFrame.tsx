import { Camera } from 'lucide-react';
import { DEFAULT_IMAGE_STYLE, usePortfolioContent } from '@/context/PortfolioContentContext';

interface PortraitFrameProps {
  imageSrc: string | null;
  alt: string;
  monogram?: string;
  captionTitle: string;
  captionSubtitle: string;
  theme?: 'dark' | 'light';
  priority?: boolean;
  aspectClass?: string;
  styleKey?: string;
}

export function PortraitFrame({
  imageSrc,
  alt,
  monogram = 'AH',
  captionTitle,
  captionSubtitle,
  theme = 'dark',
  priority = false,
  aspectClass = 'aspect-[3/4]',
  styleKey,
}: PortraitFrameProps) {
  const isDark = theme === 'dark';
  const {
    content: { visualSettings },
  } = usePortfolioContent();
  const imgStyle = (styleKey && visualSettings.imageStyles[styleKey]) || DEFAULT_IMAGE_STYLE;

  return (
    <div className="relative">
      {/* Offset architectural frame line */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-3 -right-3 h-full w-full border sm:-bottom-4 sm:-right-4 ${
          isDark ? 'border-[#3987FF]/35' : 'border-[#153E75]/22'
        }`}
      />

      <div
        style={{ borderRadius: `${imgStyle.borderRadius}px` }}
        className={`group relative overflow-hidden border ${aspectClass} ${
          isDark
            ? 'border-[#AAB7C8]/25 bg-[#0B1D36]'
            : 'border-[#071426]/14 bg-[#EAF3FF]'
        }`}
      >
        {imageSrc ? (
          <div className="relative h-full w-full bg-[linear-gradient(180deg,#FFFFFF_0%,#F4F8FF_72%,#EAF3FF_100%)]">
            <img
              src={imageSrc}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              style={{
                objectFit: imgStyle.objectFit,
                objectPosition: `${imgStyle.positionX}% ${imgStyle.positionY}%`,
                transform: imgStyle.zoom !== 1 ? `scale(${imgStyle.zoom})` : undefined,
              }}
              className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Subtle editorial frame vignette & corner markers */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-3 border ${
                isDark ? 'border-[#071426]/10' : 'border-[#153E75]/12'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#071426]/88 via-[#071426]/42 to-transparent"
            />

            {/* Editorial Caption Plaque */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
              <div className="border-l-2 border-[#3987FF] pl-3.5">
                <p className="text-sm font-semibold tracking-tight text-white sm:text-base">
                  {captionTitle}
                </p>
                <p className="mt-0.5 text-xs text-[#EAF3FF]/85">{captionSubtitle}</p>
              </div>
            </div>
          </div>
        ) : (
          <div
            role="img"
            aria-label={alt}
            className={`relative flex h-full w-full flex-col justify-between p-6 sm:p-8 ${
              isDark
                ? 'bg-[radial-gradient(circle_at_top_right,rgba(57,135,255,0.20),transparent_55%),linear-gradient(160deg,#0B1D36_0%,#071426_100%)]'
                : 'bg-[radial-gradient(circle_at_top_right,rgba(57,135,255,0.16),transparent_55%),linear-gradient(160deg,#FFFFFF_0%,#EAF3FF_100%)]'
            }`}
          >
            {/* Subtle architectural crosshairs */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-5 border ${
                isDark ? 'border-[#AAB7C8]/12' : 'border-[#153E75]/12'
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-5 h-5 w-px -translate-x-1/2 ${
                isDark ? 'bg-[#3987FF]/40' : 'bg-[#153E75]/30'
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-5 left-1/2 h-5 w-px -translate-x-1/2 ${
                isDark ? 'bg-[#3987FF]/40' : 'bg-[#153E75]/30'
              }`}
            />

            {/* Top frame metadata */}
            <div className="relative z-10 flex items-center justify-between">
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.24em] ${
                  isDark ? 'text-[#AAB7C8]' : 'text-[#153E75]/80'
                }`}
              >
                Editorial Portrait
              </span>
              <span
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
                  isDark
                    ? 'border-[#3987FF]/35 bg-[#071426]/70 text-[#EAF3FF]'
                    : 'border-[#153E75]/20 bg-white/80 text-[#071426]'
                }`}
              >
                <Camera className="h-3 w-3 text-[#3987FF]" aria-hidden="true" />
                Photo Ready
              </span>
            </div>

            {/* Center monogram composition */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6 text-center">
              <div
                className={`relative flex h-28 w-28 items-center justify-center border sm:h-36 sm:w-36 ${
                  isDark
                    ? 'border-[#3987FF]/40 bg-[#071426]/60'
                    : 'border-[#153E75]/25 bg-white/75'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-1.5 -top-1.5 h-3 w-3 border-l-2 border-t-2 ${
                    isDark ? 'border-[#3987FF]' : 'border-[#153E75]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 ${
                    isDark ? 'border-[#3987FF]' : 'border-[#153E75]'
                  }`}
                />
                <span
                  className={`font-serif text-4xl font-medium italic tracking-tight sm:text-5xl ${
                    isDark ? 'text-white' : 'text-[#071426]'
                  }`}
                >
                  {monogram}
                </span>
              </div>
              <p
                className={`mt-5 max-w-[220px] font-mono text-[11px] uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#AAB7C8]/80' : 'text-[#071426]/65'
                }`}
              >
                Portrait Placeholder
              </p>
            </div>

            {/* Bottom caption */}
            <div
              className={`relative z-10 border-t pt-4 ${
                isDark ? 'border-[#AAB7C8]/15' : 'border-[#071426]/10'
              }`}
            >
              <p
                className={`text-sm font-semibold tracking-tight ${
                  isDark ? 'text-white' : 'text-[#071426]'
                }`}
              >
                {captionTitle}
              </p>
              <p
                className={`mt-1 text-xs ${
                  isDark ? 'text-[#AAB7C8]' : 'text-[#071426]/70'
                }`}
              >
                {captionSubtitle}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
