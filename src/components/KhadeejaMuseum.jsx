import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, Sparkles } from 'lucide-react';
import { MUSEUM_EXHIBITS } from '../data/content';

export default function KhadeejaMuseum() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = MUSEUM_EXHIBITS[selectedIdx];

  return (
    <section
      id="museum"
      className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#2C163B] to-[#24132F] px-4 py-20 sm:px-6 sm:py-24 text-[#FFF8F2]"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#D8B77A]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center sm:mb-12"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/40 bg-[#511E38]/40 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D8B77A] uppercase">
            <Landmark className="h-3.5 w-3.5" /> 03 • Curated Exhibition
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFF8F2]">
            THE KHADEEJA MUSEUM
          </h2>
          <p className="mx-auto max-w-xl font-editorial text-xl italic text-[#D9C8EF]">
            A collection of things that make you, YOU.
          </p>
        </motion.div>

        {/* Exhibition Selector Pills (swipeable on mobile) */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 sm:mb-10 sm:flex-wrap sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {MUSEUM_EXHIBITS.map((ex, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={ex.code}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  active
                    ? 'border-[#D8B77A] bg-[#D8B77A] text-[#24132F] shadow-[0_0_25px_rgba(216,183,122,0.35)]'
                    : 'border-[#FFF8F2]/15 bg-[#331842]/60 text-[#F3D8E3]/85 hover:border-[#D8B77A]/50'
                }`}
              >
                <span className="mr-1.5 opacity-75">{ex.code}:</span>
                <span className="font-semibold">{ex.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Exhibition Wing */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.code}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mb-10 grid items-center gap-6 rounded-3xl border border-[#D8B77A]/35 bg-gradient-to-br from-[#341843]/80 via-[#2A1335]/90 to-[#511E38]/55 p-5 sm:mb-12 sm:gap-8 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.5)] lg:grid-cols-12"
          >
            {/* Framed Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[260px] sm:max-w-sm">
                <div className="absolute -inset-2 rounded-t-[160px] rounded-b-2xl border border-[#D8B77A]/35" />
                <div className="relative overflow-hidden rounded-t-[155px] rounded-b-xl border-2 border-[#D8B77A]/65 bg-[#1C0D24] p-2 shadow-2xl">
                  <div className="aspect-[3/4] overflow-hidden rounded-t-[145px] rounded-b-lg">
                    <img
                      src={current.photo}
                      alt={`${current.code} — ${current.title}`}
                      className="h-full w-full object-cover"
                      style={{ objectPosition: current.objectPosition || 'center 20%' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Museum Placard */}
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/30 bg-[#24132F]/70 px-3.5 py-1 text-[11px] tracking-[0.2em] text-[#D8B77A] uppercase">
                <Sparkles className="h-3 w-3" />
                {current.curatorNote}
              </div>
              <p className="mb-1 font-display text-sm tracking-[0.25em] text-[#C77F9B]">
                {current.code}
              </p>
              <h3 className="mb-4 font-display text-2xl sm:text-4xl font-bold text-[#FFF8F2]">
                {current.title}
              </h3>
              <div className="rounded-2xl border-l-2 border-[#D8B77A] bg-[#24132F]/65 p-4 sm:p-6">
                <p className="font-editorial text-xl sm:text-2xl italic leading-relaxed text-[#FFF8F2]/95">
                  “{current.description}”
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A88AAE]">
                <span>Exhibit {selectedIdx + 1} of {MUSEUM_EXHIBITS.length}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx(
                        (selectedIdx - 1 + MUSEUM_EXHIBITS.length) % MUSEUM_EXHIBITS.length
                      )
                    }
                    className="min-h-[38px] rounded-full border border-[#FFF8F2]/15 px-4 py-1.5 text-[#FFF8F2] transition hover:border-[#D8B77A]"
                  >
                    Previous Wing
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx((selectedIdx + 1) % MUSEUM_EXHIBITS.length)}
                    className="min-h-[38px] rounded-full border border-[#D8B77A]/60 bg-[#D8B77A]/15 px-4 py-1.5 text-[#D8B77A] transition hover:bg-[#D8B77A] hover:text-[#24132F]"
                  >
                    Next Wing
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Full 7-Wing Overview Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MUSEUM_EXHIBITS.map((ex, idx) => (
            <button
              key={ex.code}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-2xl border p-4 text-left transition ${
                selectedIdx === idx
                  ? 'border-[#D8B77A] bg-[#511E38]/60'
                  : 'border-[#FFF8F2]/10 bg-[#2F163D]/45 hover:border-[#D8B77A]/40'
              }`}
            >
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D8B77A]">
                {ex.code}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#FFF8F2]">
                {ex.title}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-[#D9C8EF]/75">{ex.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
