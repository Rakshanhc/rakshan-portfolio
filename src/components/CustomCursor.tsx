import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateEnabled = () => {
      const isFine = mediaQuery.matches;
      setEnabled(isFine);
      if (isFine) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, [data-cursor="interactive"]'),
      );
      setInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      mediaQuery.removeEventListener('change', updateEnabled);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [prefersReducedMotion]);

  if (!enabled || !visible) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden lg:block">
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#B5A58A]/70 mix-blend-difference"
        animate={{
          x: pos.x - (interactive ? 22 : 14),
          y: pos.y - (interactive ? 22 : 14),
          width: interactive ? 44 : 28,
          height: interactive ? 44 : 28,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.45 }}
      />
      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#B5A58A]"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          scale: interactive ? 0.6 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 700, damping: 36, mass: 0.25 }}
      />
    </div>
  );
}
