import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, Sparkles } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/content';

export default function OurBeginning() {
  const [activeId, setActiveId] = useState(TIMELINE_EVENTS[0].id);

  return (
    <section
      id="beginning"
      className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#2F163B] to-[#511E38]/90 px-4 py-24 sm:px-6"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-xs font-medium tracking-[0.3em] text-[#D8B77A] uppercase">
            01 • Our Beginning
          </p>
          <h2 className="mb-4 font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
            8 October 2024 — The Plot Twist
          </h2>
          <p className="mx-auto max-w-2xl font-editorial text-xl italic text-[#F3D8E3]/85">
            More than two years of laughter, loyalty, reality checks, and becoming each other’s
            constant. Tap any chapter to open its story.
          </p>
        </motion.div>

        {/* Interactive Timeline */}
        <div className="relative">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[1px] bg-gradient-to-b from-[#D8B77A]/70 via-[#C77F9B]/60 to-[#D9C8EF]/70 sm:left-8"
          />

          <div className="space-y-6">
            {TIMELINE_EVENTS.map((ev, index) => {
              const isOpen = activeId === ev.id;
              return (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="relative pl-11 sm:pl-20"
                >
                  {/* Animated Date Marker */}
                  <button
                    type="button"
                    onClick={() => setActiveId(isOpen ? null : ev.id)}
                    aria-label={`Toggle ${ev.dateLabel}`}
                    className={`absolute left-1.5 top-5 flex h-5 w-5 items-center justify-center rounded-full border transition sm:left-[22px] ${
                      isOpen
                        ? 'scale-125 border-[#D8B77A] bg-[#D8B77A] shadow-[0_0_20px_rgba(216,183,122,0.75)]'
                        : 'border-[#D8B77A]/60 bg-[#24132F] hover:border-[#D8B77A]'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#24132F]" />
                  </button>

                  {/* Timeline Event Card */}
                  <div
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#D8B77A]/55 bg-[#2A1335]/90 shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
                        : 'border-[#FFF8F2]/12 bg-[#2B1536]/60 hover:border-[#D8B77A]/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(isOpen ? null : ev.id)}
                      className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
                    >
                      <div>
                        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.22em] text-[#D8B77A] uppercase">
                          <span>{ev.eraLabel}</span>
                          <span className="text-[#FFF8F2]/30">•</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {ev.dateLabel}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFF8F2]">
                          {ev.title}
                        </h3>
                        <p className="mt-2 font-editorial text-lg italic leading-relaxed text-[#F3D8E3]/90">
                          “{ev.quote}”
                        </p>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#D8B77A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-5 border-t border-[#FFF8F2]/10 p-5 sm:grid-cols-12 sm:p-6">
                            <div className="sm:col-span-5">
                              <div className="overflow-hidden rounded-xl border border-[#D8B77A]/35 bg-[#1D0F26] p-1.5">
                                <div className="aspect-[4/5] overflow-hidden rounded-lg">
                                  <img
                                    src={ev.photo}
                                    alt={ev.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                    style={{ objectPosition: ev.objectPosition || 'center 25%' }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col justify-between sm:col-span-7">
                              <div>
                                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#D8B77A]/30 bg-[#511E38]/50 px-3 py-1 text-[11px] tracking-wider text-[#D8B77A]">
                                  <Sparkles className="h-3 w-3" />
                                  {ev.tag}
                                </span>
                                <p className="text-sm sm:text-base leading-relaxed text-[#FFF8F2]/90">
                                  {ev.expandedNote}
                                </p>
                              </div>
                              <p className="mt-5 font-handwritten text-xl text-[#D9C8EF]">
                                Every chapter with you is my favourite chapter.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
