interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  heading: string;
  emphasis?: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  heading,
  emphasis,
  subtitle,
  theme = 'dark',
  align = 'left',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] ${
          isDark ? 'text-[#3987FF]' : 'text-[#153E75]'
        }`}
      >
        <span>{index}</span>
        <span className={`h-px w-8 ${isDark ? 'bg-[#3987FF]/50' : 'bg-[#153E75]/35'}`} />
        <span className={isDark ? 'text-[#AAB7C8]' : 'text-[#071426]/70'}>{eyebrow}</span>
      </div>

      <h2
        className={`text-3xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-4xl lg:text-5xl ${
          isDark ? 'text-white' : 'text-[#071426]'
        }`}
      >
        {heading}{' '}
        {emphasis && (
          <span
            className={`font-serif text-[1.08em] font-medium italic ${
              isDark ? 'text-[#EAF3FF]' : 'text-[#153E75]'
            }`}
          >
            {emphasis}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[#AAB7C8]' : 'text-[#071426]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
