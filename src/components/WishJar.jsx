import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { WISH_JAR_WISHES } from '../data/content';

export default function WishJar({ revealedWishes, onRevealWish }) {
  const [activeWish, setActiveWish] = useState(WISH_JAR_WISHES[0]);

  const handleSelectWish = (wish) => {
    setActiveWish(wish);
    onRevealWish(wish.id);
  };

  const handleDrawRandom = () => {
    const unrevealed = WISH_JAR_WISHES.filter((w) => !revealedWishes.includes(w.id));
    const pool = unrevealed.length > 0 ? unrevealed : WISH_JAR_WISHES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleSelectWish(pick);
  };

  // Precomputed star positions inside the jar
  const starPositions = [
    { left: '24%', top: '34%' },
    { left: '48%', top: '28%' },
    { left: '68%', top: '36%' },
    { left: '30%', top: '48%' },
    { left: '54%', top: '45%' },
    { left: '72%', top: '52%' },
    { left: '22%', top: '63%' },
    { left: '44%', top: '60%' },
    { left: '64%', top: '66%' },
    { left: '32%', top: '77%' },
    { left: '52%', top: '75%' },
    { left: '70%', top: '79%' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#311640] to-[#24132F] px-4 py-24 text-[#FFF8F2] sm:px-6">
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/3 top-1/3 h-80 w-80 rounded-full bg-[#D8B77A]/12 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/40 bg-[#511E38]/40 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D8B77A] uppercase">
            <Sparkles className="h-3.5 w-3.5" /> The Wish Jar
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
            Twelve Duas & Wishes For Your 22nd Year
          </h2>
          <p className="mx-auto max-w-2xl font-editorial text-xl italic text-[#F3D8E3]/85">
            Tap any glowing star inside the glass jar to open a prayer I made for you.
          </p>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive Animated Glass Jar */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex h-[380px] w-[260px] flex-col items-center justify-end">
              {/* Cork Stopper */}
              <div className="z-20 h-8 w-28 rounded-t-xl border border-[#D8B77A]/45 bg-gradient-to-b from-[#B98D58] to-[#7A5430] shadow-md" />
              {/* Glass Rim */}
              <div className="z-20 -mt-1 h-4 w-36 rounded-full border border-[#FFF8F2]/35 bg-[#FFF8F2]/15 backdrop-blur-sm" />

              {/* Jar Body */}
              <div className="relative -mt-1 h-[315px] w-full overflow-hidden rounded-b-[46px] rounded-t-[36px] border-2 border-[#FFF8F2]/25 bg-gradient-to-b from-[#FFF8F2]/10 via-[#511E38]/25 to-[#D8B77A]/15 shadow-[inset_0_0_40px_rgba(255,248,242,0.12),0_25px_70px_rgba(0,0,0,0.5)] backdrop-blur-md">
                {/* Glass Highlight */}
                <div className="pointer-events-none absolute left-4 top-6 bottom-8 w-3 rounded-full bg-gradient-to-b from-white/35 via-white/10 to-transparent" />

                {/* 12 Interactive Wish Stars */}
                {WISH_JAR_WISHES.map((w, idx) => {
                  const pos = starPositions[idx];
                  const isRevealed = revealedWishes.includes(w.id);
                  const isActive = activeWish?.id === w.id;
                  return (
                    <motion.button
                      key={w.id}
                      type="button"
                      onClick={() => handleSelectWish(w)}
                      animate={{ y: [0, idx % 2 === 0 ? -5 : 5, 0] }}
                      transition={{
                        duration: 3 + (idx % 3),
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.15,
                      }}
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.92 }}
                      style={{ left: pos.left, top: pos.top }}
                      aria-label={`Open wish ${w.id}: ${w.title}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border transition ${
                        isActive
                          ? 'z-30 border-[#FFF8F2] bg-[#D8B77A] text-[#24132F] shadow-[0_0_24px_#D8B77A]'
                          : isRevealed
                            ? 'border-[#D8B77A]/80 bg-[#511E38]/85 text-[#D8B77A] shadow-[0_0_15px_rgba(216,183,122,0.45)]'
                            : 'border-[#F3D8E3]/50 bg-[#24132F]/70 text-[#F3D8E3] hover:border-[#D8B77A]'
                      }`}
                    >
                      <Star className="h-4 w-4 fill-current" />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleDrawRandom}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C77F9B] to-[#D8B77A] px-6 py-2.5 text-xs font-bold tracking-wider text-[#24132F] shadow-lg transition hover:brightness-110"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>DRAW A WISH ({revealedWishes.length}/12 OPENED)</span>
              </button>
            </div>
          </div>

          {/* Active Wish Card + Selector Grid */}
          <div className="space-y-6 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWish.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-[#D8B77A]/45 bg-[#2B1438]/90 p-6 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.45)]"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.25em] text-[#D8B77A] uppercase">
                    Wish {String(activeWish.id).padStart(2, '0')} of 12 • {activeWish.theme}
                  </span>
                  <span className="font-handwritten text-lg text-[#F3D8E3]">Ameen</span>
                </div>
                <h3 className="mb-4 font-display text-2xl sm:text-3xl font-bold text-[#FFF8F2]">
                  {activeWish.title}
                </h3>
                <p className="font-editorial text-xl sm:text-2xl italic leading-relaxed text-[#FFF8F2]/95">
                  “{activeWish.wish}”
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Quick 12-Wish List */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {WISH_JAR_WISHES.map((w) => {
                const opened = revealedWishes.includes(w.id);
                const selected = activeWish.id === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => handleSelectWish(w)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition ${
                      selected
                        ? 'border-[#D8B77A] bg-[#511E38]/80'
                        : opened
                          ? 'border-[#D8B77A]/35 bg-[#361A46]/60'
                          : 'border-[#FFF8F2]/10 bg-[#271333]/60 hover:border-[#D8B77A]/40'
                    }`}
                  >
                    <p className="text-[10px] font-semibold tracking-wider text-[#D8B77A]">
                      #{String(w.id).padStart(2, '0')} {opened ? '✦' : ''}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#FFF8F2]">
                      {w.theme}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
