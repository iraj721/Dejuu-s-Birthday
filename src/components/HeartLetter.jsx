import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, HeartHandshake, Heart } from 'lucide-react';
import { HEART_LETTER, OPEN_WHEN_NOTES } from '../data/content';

export default function HeartLetter() {
  const [opened, setOpened] = useState(false);
  const [openNoteId, setOpenNoteId] = useState(OPEN_WHEN_NOTES[0].id);

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#411936] to-[#24132F] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center sm:mb-12"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/40 bg-[#511E38]/40 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D8B77A] uppercase">
            <HeartHandshake className="h-3.5 w-3.5" /> 06 • A Letter From My Heart
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
            Read This Slowly, Meri Jaan
          </h2>
          <p className="mx-auto max-w-xl font-editorial text-xl italic text-[#F3D8E3]/85">
            Everything I don’t always know how to say out loud on an ordinary day.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!opened ? (
            /* Sealed Letter Envelope */
            <motion.div
              key="sealed-letter"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="mx-auto max-w-lg rounded-3xl border border-[#D8B77A]/45 bg-gradient-to-br from-[#3C183F] via-[#511E38] to-[#281233] p-7 sm:p-12 text-center shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
            >
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#D8B77A]/60 bg-gradient-to-br from-[#D8B77A] via-[#C77F9B] to-[#511E38] shadow-[0_0_35px_rgba(216,183,122,0.45)]">
                <span className="font-display text-lg font-bold text-[#FFF8F2]">I ♡ K</span>
              </div>
              <p className="mb-2 text-xs tracking-[0.28em] text-[#D8B77A] uppercase">
                Personal Correspondence
              </p>
              <h3 className="mb-3 font-display text-2xl sm:text-3xl text-[#FFF8F2]">
                For Khadeeja’s Eyes Only
              </h3>
              <p className="mb-8 font-editorial text-lg italic text-[#F3D8E3]/85">
                Sealed on {HEART_LETTER.dateStamp}. Tap below to break the seal and read my heart.
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setOpened(true)}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D8B77A] to-[#F3D8E3] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.18em] text-[#24132F] shadow-xl transition hover:brightness-105"
              >
                <MailOpen className="h-4 w-4" />
                <span>OPEN MY LETTER</span>
              </motion.button>
            </motion.div>
          ) : (
            /* Unfolded Stationery Paper */
            <motion.article
              key="open-letter"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="paper-texture relative overflow-hidden rounded-2xl border-2 border-[#D8B77A]/55 p-5 sm:p-12 md:p-14 text-[#24132F] shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
            >
              {/* Inner delicate filigree frame */}
              <div className="pointer-events-none absolute inset-2.5 sm:inset-5 rounded-xl border border-[#C77F9B]/30" />

              <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#511E38]/15 pb-4 sm:mb-8">
                  <span className="font-handwritten text-2xl text-[#511E38]">
                    {HEART_LETTER.greeting}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#C77F9B] uppercase">
                    {HEART_LETTER.dateStamp}
                  </span>
                </div>

                <div className="space-y-4 font-editorial text-[18px] sm:text-[21px] leading-[1.78] text-[#2B1734] sm:space-y-5">
                  {HEART_LETTER.paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: Math.min(idx * 0.03, 0.2) }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                {/* Highlighted Closing Line */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="my-8 rounded-xl border-l-4 border-[#C77F9B] bg-[#F3D8E3]/45 px-4 py-4 sm:my-9 sm:px-5"
                >
                  <p className="font-display text-base sm:text-xl italic font-semibold text-[#511E38]">
                    “{HEART_LETTER.closingLine}”
                  </p>
                </motion.div>

                <div className="mt-8 flex flex-col items-end text-right">
                  <p className="font-editorial text-lg italic text-[#511E38]/80">
                    {HEART_LETTER.signOff}
                  </p>
                  <p className="mt-1 font-handwritten text-4xl font-bold text-[#511E38]">
                    {HEART_LETTER.signature}
                  </p>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Deeply Emotional "Open When..." Pocket Envelopes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 rounded-3xl border border-[#D8B77A]/25 bg-[#2B1438]/75 p-5 sm:p-8 backdrop-blur-md"
        >
          <div className="mb-6 text-center">
            <p className="mb-1 text-[11px] font-semibold tracking-[0.26em] text-[#D8B77A] uppercase">
              Keep These In Your Pocket
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFF8F2]">
              “Open When...” Notes For Dejuu
            </h3>
            <p className="mt-1 font-editorial text-lg italic text-[#F3D8E3]/80">
              Whenever you open this site on your phone on a hard or quiet night, tap one.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {OPEN_WHEN_NOTES.map((item) => {
              const active = openNoteId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    active
                      ? 'border-[#D8B77A] bg-[#3B1946]/90 shadow-lg'
                      : 'border-[#FFF8F2]/12 bg-[#24132F]/70 hover:border-[#D8B77A]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenNoteId(active ? null : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D8B77A] uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-[#FFF8F2]">
                        {item.title}
                      </p>
                    </div>
                    <Heart
                      className={`h-4 w-4 shrink-0 transition ${
                        active ? 'fill-[#C77F9B] text-[#C77F9B]' : 'text-[#D8B77A]/60'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#FFF8F2]/10 px-4 pb-4 pt-3">
                          <p className="font-editorial text-lg italic leading-relaxed text-[#FFF8F2]/95">
                            “{item.note}”
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
