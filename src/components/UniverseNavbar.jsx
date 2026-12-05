import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, Sparkles, ArrowUp, Compass } from 'lucide-react';
import { UNIVERSE_DESTINATIONS } from '../data/content';

export default function UniverseNavbar({
  visitedSections,
  overallPercent,
  soundOn,
  onToggleSound,
  onReplayOpening,
  activeSection,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scrollTo = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Sticky Mobile-First Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D8B77A]/15 bg-[#24132F]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={() => scrollTo('universe-hub')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8B77A]/50 bg-[#511E38]/75 font-display text-xs font-bold text-[#D8B77A]">
              22
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold tracking-wide text-[#FFF8F2]">
                Khadeeja’s Universe
              </p>
              <p className="text-[10px] tracking-[0.18em] text-[#D8B77A]/85 uppercase">
                Dejuu • {overallPercent}% explored
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#D8B77A]/25 bg-[#321740]/80 px-3 py-1.5">
              <Compass className="h-3.5 w-3.5 text-[#D8B77A]" />
              <span className="text-xs text-[#F3D8E3]">
                Explored <strong className="text-[#D8B77A]">{overallPercent}%</strong>
              </span>
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#FFF8F2]/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C77F9B] to-[#D8B77A] transition-all duration-500"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Turn sound off' : 'Turn gentle music on'}
              title={soundOn ? 'Music: On (Click to mute)' : 'Music: Off (Click for soft melody)'}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                soundOn
                  ? 'border-[#D8B77A] bg-[#D8B77A]/20 text-[#D8B77A]'
                  : 'border-[#FFF8F2]/15 bg-[#321740]/70 text-[#F3D8E3]/85 hover:border-[#D8B77A]/40'
              }`}
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden md:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open universe navigation"
              className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#D8B77A]/45 bg-[#511E38]/75 px-3.5 py-1.5 text-xs font-medium text-[#FFF8F2] transition hover:border-[#D8B77A]"
            >
              <Menu className="h-4 w-4 text-[#D8B77A]" />
              <span>Chapters</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Chapter Strip (horizontally swipeable on phones) */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-[#FFF8F2]/5 px-3.5 py-2 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {UNIVERSE_DESTINATIONS.map((dest) => {
            const isActive = activeSection === dest.id;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => scrollTo(dest.id)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                  isActive
                    ? 'border-[#D8B77A] bg-[#D8B77A] text-[#24132F]'
                    : 'border-[#FFF8F2]/12 bg-[#321740]/60 text-[#F3D8E3]/85'
                }`}
              >
                {dest.number} {dest.title}
              </button>
            );
          })}
        </div>
      </header>

      {/* Slide-out Chapter Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex justify-end bg-black/65 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Universe Chapters"
              className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-[#D8B77A]/25 bg-[#24132F] p-5 sm:p-6 text-[#FFF8F2]"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[#FFF8F2]/10 pb-4">
                  <div>
                    <p className="text-[11px] tracking-[0.25em] text-[#D8B77A] uppercase">
                      Universe Map
                    </p>
                    <h2 className="font-display text-xl text-[#FFF8F2]">
                      Nine Destinations
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation"
                    className="rounded-full border border-[#FFF8F2]/15 p-2.5 text-[#F3D8E3] hover:border-[#D8B77A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Progress summary */}
                <div className="mb-5 rounded-2xl border border-[#D8B77A]/20 bg-[#321740]/70 p-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-[#F3D8E3]/80">Universe Explored</span>
                    <span className="font-semibold text-[#D8B77A]">{overallPercent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#24132F]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C77F9B] via-[#D8B77A] to-[#D9C8EF] transition-all duration-500"
                      style={{ width: `${overallPercent}%` }}
                    />
                  </div>
                </div>

                <ul className="space-y-2">
                  {UNIVERSE_DESTINATIONS.map((dest) => {
                    const isVisited = visitedSections.includes(dest.id);
                    const isActive = activeSection === dest.id;
                    return (
                      <li key={dest.id}>
                        <button
                          type="button"
                          onClick={() => scrollTo(dest.id)}
                          className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                            isActive
                              ? 'border-[#D8B77A] bg-[#511E38]/75'
                              : 'border-[#FFF8F2]/10 bg-[#31183E]/40 hover:border-[#D8B77A]/40'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-display text-xs font-semibold text-[#D8B77A]">
                              {dest.number}
                            </span>
                            <div>
                              <p className="text-sm font-medium text-[#FFF8F2]">{dest.title}</p>
                              <p className="text-[11px] text-[#A88AAE]">{dest.subtitle}</p>
                            </div>
                          </div>
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                              isVisited ? 'bg-[#D8B77A] shadow-[0_0_8px_#D8B77A]' : 'bg-[#FFF8F2]/20'
                            }`}
                            title={isVisited ? 'Visited' : 'Unvisited'}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#FFF8F2]/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onReplayOpening();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#FFF8F2]/15 bg-[#31183E]/60 px-4 py-2.5 text-xs text-[#F3D8E3]/85 transition hover:border-[#D8B77A]/50 hover:text-[#FFF8F2]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D8B77A]" />
                  <span>Replay Birthday Opening</span>
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Back-to-top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B77A]/45 bg-[#24132F]/90 text-[#D8B77A] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:scale-105 hover:border-[#D8B77A]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
