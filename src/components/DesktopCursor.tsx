import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function DesktopCursor() {
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      const isInteractiveTarget = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setInteractive(isInteractiveTarget);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, isFinePointer, prefersReducedMotion, visible]);

  if (!isFinePointer || prefersReducedMotion || !visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{
        scale: interactive ? 1.65 : 1,
        opacity: interactive ? 0.55 : 0.85,
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3987FF]/75 bg-[#3987FF]/10 lg:block"
    >
      <div className="h-7 w-7" />
    </motion.div>
  );
}
