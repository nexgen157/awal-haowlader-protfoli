import type { ReactNode } from 'react';
import { BackToTop } from '@/components/BackToTop';
import { DesktopCursor } from '@/components/DesktopCursor';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/sections/FooterSection';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#071426] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#3987FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <DesktopCursor />
      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <FooterSection />
      <BackToTop />
    </div>
  );
}
