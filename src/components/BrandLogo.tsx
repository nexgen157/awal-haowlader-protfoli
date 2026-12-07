import { PERSONAL_INFO } from '@/data/portfolioData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'h-8 w-10 px-1.5 py-1',
  sm: 'h-10 w-14 px-2 py-1',
  md: 'h-12 w-16 px-2 py-1.5',
  lg: 'h-16 w-24 px-3 py-2',
};

export function BrandLogo({ size = 'sm', className = '', priority = false }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[#3987FF]/40 bg-white shadow-[0_6px_20px_rgba(7,20,38,0.18)] ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={PERSONAL_INFO.brandLogoSrc}
        alt={`${PERSONAL_INFO.institutionName} logo`}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
