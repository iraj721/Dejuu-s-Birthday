import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, FileSearch, FolderOpen, Check } from 'lucide-react';
import { INVESTIGATION_FILES } from '../data/content';

export default function InvestigationDept({ openedFiles, onToggleFile }) {
  return (
    <section
      id="inside-jokes"
      className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#3A1633] to-[#511E38] px-4 py-24 text-[#FFF8F2] sm:px-6"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/40 bg-[#24132F]/60 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D8B77A] uppercase">
            <FileSearch className="h-3.5 w-3.5" /> 04 • Things Only We Understand
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
            OUR FRIENDSHIP SHOULD PROBABLY BE INVESTIGATED.
          </h2>
          <p className="mx-auto max-w-2xl font-editorial text-xl sm:text-2xl italic text-[#F3D8E3]/90">
            If anyone reads our chats, we are both finished.
          </p>
        </motion.div>

        {/* Playful Warning Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 flex max-w-3xl items-center gap-3.5 rounded-2xl border border-[#D8B77A]/50 bg-[#24132F]/80 px-5 py-4 shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8B77A]/15 text-[#D8B77A]">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#F3D8E3]">
            <strong className="tracking-wider text-[#D8B77A]">WARNING:</strong> Access to this
            department is restricted. Normal people may not understand anything here.
          </p>
        </motion.div>

        {/* 8 Interactive Classified Dossiers */}
        <div className="grid gap-5 md:grid-cols-2">
          {INVESTIGATION_FILES.map((file, idx) => {
            const isOpen = openedFiles.includes(file.id);
            return (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
                className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                  isOpen
                    ? 'border-[#D8B77A]/70 bg-[#24132F]/90 shadow-[0_18px_45px_rgba(0,0,0,0.45)]'
                    : 'border-[#FFF8F2]/15 bg-[#2A1334]/70 hover:border-[#D8B77A]/40'
                }`}
              >
                {/* Official Angled Stamp */}
                <div
                  className="pointer-events-none absolute right-4 top-4 rotate-[-8deg] rounded border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.22em] opacity-85"
                  style={{
                    borderColor: file.stampColor,
                    color: file.stampColor,
                  }}
                >
                  {file.stamp}
                </div>

                <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#D8B77A]">
                  <span>{file.caseNumber}</span>
                  <span className="text-[#FFF8F2]/30">•</span>
                  <span className="text-[#A88AAE]">DETECTIVE ARCHIVE</span>
                </div>

                <h3 className="mb-2.5 pr-24 font-display text-xl font-bold text-[#FFF8F2]">
                  {file.department}
                </h3>

                <p className="mb-4 text-sm leading-relaxed text-[#F3D8E3]/85">
                  {file.summary}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleFile(file.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    isOpen
                      ? 'border-[#D8B77A] bg-[#D8B77A] text-[#24132F]'
                      : 'border-[#D8B77A]/45 bg-[#511E38]/55 text-[#D8B77A] hover:bg-[#D8B77A]/15'
                  }`}
                >
                  {isOpen ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> File Declassified (Hide)
                    </>
                  ) : (
                    <>
                      <FolderOpen className="h-3.5 w-3.5" /> Open Classified Notes
                    </>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 rounded-xl border border-[#D8B77A]/25 bg-[#361842]/75 p-4">
                        <p className="mb-1 text-[10px] font-bold tracking-[0.22em] text-[#D8B77A] uppercase">
                          Field Evidence
                        </p>
                        <p className="font-editorial text-lg italic leading-relaxed text-[#FFF8F2]">
                          “{file.evidence}”
                        </p>
                        <p className="mt-2.5 text-xs font-medium text-[#D9C8EF]">
                          {file.verdict}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
