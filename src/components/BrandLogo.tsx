import { usePortfolioContent } from '@/context/PortfolioContentContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'header' | 'footer' | 'badge';
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'h-8 w-10 px-1.5 py-1',
  sm: 'h-10 w-14 px-2 py-1',
  md: 'h-12 w-16 px-2 py-1.5',
  lg: 'h-16 w-24 px-3 py-2',
};

export function BrandLogo({
  size = 'sm',
  variant = 'badge',
  className = '',
  priority = false,
}: BrandLogoProps) {
  const {
    content: { personalInfo, visualSettings },
  } = usePortfolioContent();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');

  const { logo } = visualSettings;

  if (variant === 'header' && !logo.headerVisible) return null;
  if (variant === 'footer' && !logo.footerVisible) return null;

  const src =
    variant === 'footer'
      ? logo.footerLogoSrc || personalInfo.brandLogoSrc
      : logo.headerLogoSrc || personalInfo.brandLogoSrc;

  const responsiveDims =
    variant === 'footer'
      ? isDesktop
        ? logo.footerSize.desktop
        : isTablet
          ? logo.footerSize.tablet
          : logo.footerSize.mobile
      : variant === 'header'
        ? isDesktop
          ? logo.headerSize.desktop
          : isTablet
            ? logo.headerSize.tablet
            : logo.headerSize.mobile
        : null;

  const justifyClass =
    logo.alignment === 'left'
      ? 'justify-start'
      : logo.alignment === 'right'
        ? 'justify-end'
        : 'justify-center';

  return (
    <span
      style={
        responsiveDims
          ? {
              width: `${responsiveDims.width}px`,
              height: `${responsiveDims.height}px`,
            }
          : undefined
      }
      className={`inline-flex shrink-0 items-center ${justifyClass} border border-[#3987FF]/40 bg-white shadow-[0_6px_20px_rgba(7,20,38,0.18)] ${
        responsiveDims ? 'px-1.5 py-1' : SIZE_CLASSES[size]
      } ${className}`}
    >
      <img
        src={src}
        alt={`${personalInfo.institutionName} logo`}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`h-full w-full ${
          logo.objectFit === 'cover' ? 'object-cover' : 'object-contain'
        }`}
      />
    </span>
  );
}
