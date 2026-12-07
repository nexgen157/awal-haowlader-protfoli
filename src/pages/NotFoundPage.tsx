import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/BrandLogo';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function NotFoundPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      aria-label="Page Not Found"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#071426] px-4 pt-28 pb-20 text-white sm:px-6"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[#3987FF]/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-xl border border-[#AAB7C8]/20 bg-[#0B1D36]/85 p-8 text-center sm:p-12">
        <div className="flex justify-center">
          <BrandLogo size="md" />
        </div>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-[#3987FF]">
          Error 404 · Route Not Found
        </p>

        <h1 className="mt-3 font-serif text-4xl font-medium italic text-white sm:text-5xl">
          This page could not be located.
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[#AAB7C8] sm:text-base">
          The requested URL does not match an active page on {PERSONAL_INFO.fullName}&apos;s
          portfolio. Return to the main portfolio to explore expertise, training programs, and
          contact information.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-[#3987FF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#153E75]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
