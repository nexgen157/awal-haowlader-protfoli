import { useReducedMotion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/BrandLogo';
import { usePortfolioContent } from '@/context/PortfolioContentContext';
import { FOOTER_NAV_ITEMS } from '@/data/portfolioData';
import type { NavSectionId } from '@/types/portfolio';

export function FooterSection() {
  const {
    content: { personalInfo: PERSONAL_INFO },
  } = usePortfolioContent();
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (sectionId: NavSectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <footer className="border-t border-[#AAB7C8]/15 bg-[#050E1C] py-14 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-[#AAB7C8]/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <BrandLogo size="md" variant="footer" />
              <div>
                <p className="text-lg font-semibold tracking-tight text-white">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="text-xs text-[#AAB7C8]">
                  Director &amp; Trainer · {PERSONAL_INFO.institutionName}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#AAB7C8]/80">
              {PERSONAL_INFO.address}
            </p>
          </div>

          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {FOOTER_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className="text-xs font-medium uppercase tracking-[0.16em] text-[#AAB7C8] transition-colors hover:text-[#3987FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#AAB7C8]/75 sm:flex-row sm:items-center">
          <p>© 2026 Md. Awal Howlader. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PERSONAL_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              nexgentech-bd.com
            </a>
            <a
              href={PERSONAL_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Facebook
            </a>
            <a href={PERSONAL_INFO.phoneHref} className="transition-colors hover:text-white">
              {PERSONAL_INFO.phoneDisplay}
            </a>
            <Link to="/admin" className="text-[#3987FF] transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
