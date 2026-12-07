import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '@/sections/AboutSection';
import { ContactSection } from '@/sections/ContactSection';
import { EducationSection } from '@/sections/EducationSection';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { ExpertiseSection } from '@/sections/ExpertiseSection';
import { HeroSection } from '@/sections/HeroSection';
import { InstitutionSection } from '@/sections/InstitutionSection';
import { TrainingSection } from '@/sections/TrainingSection';
import type { NavSectionId } from '@/types/portfolio';

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: NavSectionId } | null;
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }, 80);
      }
    }
  }, [location.state, prefersReducedMotion]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ExperienceSection />
      <EducationSection />
      <TrainingSection />
      <InstitutionSection />
      <ContactSection />
    </motion.div>
  );
}
