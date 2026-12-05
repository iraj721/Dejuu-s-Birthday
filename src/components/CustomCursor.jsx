import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    const onMove = (e) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      if (target && target.closest('button, a, input, [role="button"]')) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0) scale(${active ? 1.45 : 1})`,
        }}
      >
        <div
          className={`h-8 w-8 rounded-full border transition-colors duration-200 ${
            active
              ? 'border-[#D8B77A] bg-[#D8B77A]/15'
              : 'border-[#F3D8E3]/55 bg-[#D8B77A]/5'
          }`}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-[#D8B77A] shadow-[0_0_10px_#D8B77A]" />
      </div>
    </>
  );
}
