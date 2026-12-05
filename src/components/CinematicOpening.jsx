import { useMemo } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowDown } from 'lucide-react';
import StarfieldCanvas from './StarfieldCanvas';
import { SITE_CONFIG } from '../data/content';

export default function CinematicOpening({ onEnterUniverse }) {
  // Lightweight drifting rose petals optimized for mobile GPUs
  const petals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${(i * 8 + (i % 3) * 4) % 94}%`,
        delay: (i % 5) * 0.9,
        duration: 8.5 + (i % 4) * 1.6,
        size: 10 + (i % 3) * 4,
        drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 8),
      })),
    []
  );

  const handleEnter = () => {
    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.72 },
      colors: ['#D8B77A', '#F3D8E3', '#D9C8EF', '#C77F9B', '#FFF8F2'],
    });
    onEnterUniverse();
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#24132F] via-[#3A1636] to-[#24132F] px-5 py-12 sm:py-16 text-[#FFF8F2]">
      <StarfieldCanvas density={80} />
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      {/* Delicate silk ribbons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-35"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M-60,120 C260,10 520,240 840,110 C1120,-5 1300,190 1500,80"
          fill="none"
          stroke="url(#ribbonGrad)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.0, ease: 'easeOut' }}
        />
        <motion.path
          d="M-40,210 C310,330 610,60 940,210 C1190,320 1350,120 1500,200"
          fill="none"
          stroke="url(#ribbonGrad2)"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.4, delay: 0.25, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C77F9B" stopOpacity="0" />
            <stop offset="50%" stopColor="#D8B77A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D9C8EF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F3D8E3" stopOpacity="0" />
            <stop offset="50%" stopColor="#C77F9B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D8B77A" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft falling rose petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: ['0vh', '108vh'],
              x: [0, p.drift, -p.drift * 0.5],
              opacity: [0, 0.72, 0.72, 0],
              rotate: [0, 140, 290],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: p.left, width: p.size, height: p.size * 1.25 }}
            className="absolute -top-6 rounded-[65%_35%_70%_30%/55%_45%_55%_45%] bg-gradient-to-br from-[#F3D8E3]/80 via-[#C77F9B]/75 to-[#511E38]/70"
          />
        ))}
      </div>

      {/* Central Editorial Composition */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/40 bg-[#511E38]/50 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D8B77A]" />
          <span className="text-[11px] sm:text-xs font-medium tracking-[0.26em] text-[#D8B77A]">
            8 DECEMBER 2026
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mb-6 max-w-sm sm:max-w-lg font-editorial text-lg sm:text-2xl italic text-[#F3D8E3]/90"
        >
          Today, the universe celebrates someone extraordinary.
        </motion.p>

        {/* Arch Portrait Spotlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
          className="relative mb-7"
        >
          <div className="absolute -inset-3 rounded-t-full rounded-b-[40px] bg-gradient-to-b from-[#D8B77A]/35 via-[#C77F9B]/20 to-transparent blur-xl" />
          <div className="relative h-56 w-44 sm:h-72 sm:w-56 overflow-hidden rounded-t-full rounded-b-[32px] border border-[#D8B77A]/55 bg-[#24132F] p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <img
              src={SITE_CONFIG.heroPhoto}
              alt={SITE_CONFIG.heroPhotoAlt}
              className="h-full w-full rounded-t-full rounded-b-[26px] object-cover"
              style={{ objectPosition: 'center 18%' }}
            />
          </div>
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D8B77A]/60 bg-[#24132F] px-4 py-1 font-handwritten text-base text-[#D8B77A] shadow-lg"
          >
            Turning 22 Today
          </motion.span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mb-1.5 text-[11px] sm:text-sm font-medium tracking-[0.34em] text-[#D9C8EF]"
        >
          HAPPY 22ND BIRTHDAY
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.9 }}
          className="gold-shimmer mb-2 font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight"
        >
          KHADEEJA ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.1 }}
          className="mb-8 font-editorial text-xl sm:text-3xl italic text-[#FFF8F2]/90"
        >
          My favourite human. My forever Dejuu.
        </motion.p>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.3 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleEnter}
          className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[#D8B77A]/70 bg-gradient-to-r from-[#511E38] via-[#6D284C] to-[#511E38] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#FFF8F2] shadow-[0_12px_40px_rgba(216,183,122,0.28)] transition hover:border-[#D8B77A] hover:shadow-[0_14px_45px_rgba(216,183,122,0.42)]"
        >
          <span>ENTER YOUR LITTLE UNIVERSE</span>
          <ArrowDown className="h-4 w-4 text-[#D8B77A] transition-transform group-hover:translate-y-0.5" />
        </motion.button>
      </div>
    </section>
  );
}
