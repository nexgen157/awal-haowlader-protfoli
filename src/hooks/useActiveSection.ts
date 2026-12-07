import { useEffect, useState } from 'react';
import type { NavSectionId } from '@/types/portfolio';

export function useActiveSection(sectionIds: NavSectionId[]): NavSectionId {
  const [activeSection, setActiveSection] = useState<NavSectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current: NavSectionId = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
}
