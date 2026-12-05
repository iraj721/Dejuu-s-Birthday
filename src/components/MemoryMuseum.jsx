import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, X, Maximize2, RotateCcw, Sparkles } from 'lucide-react';
import { MEMORIES, GALLERY_PHOTOS } from '../data/content';

function EditorialIllustration({ type }) {
  // Tasteful luxury editorial line-art SVG illustrations for memories without literal photos
  switch (type) {
    case 'scooty':
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#F8ECEF" />
          <circle cx="190" cy="42" r="20" fill="#D8B77A" opacity="0.28" />
          <path d="M20 138 Q120 128 220 138" stroke="#C77F9B" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
          <circle cx="76" cy="122" r="18" fill="none" stroke="#511E38" strokeWidth="2.5" />
          <circle cx="164" cy="122" r="18" fill="none" stroke="#511E38" strokeWidth="2.5" />
          <path d="M76 122 L106 122 L128 92 L152 92 L164 122" fill="none" stroke="#511E38" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M144 68 L158 92 M138 68 L154 68" stroke="#D8B77A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M92 92 Q108 86 124 92" stroke="#C77F9B" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M36 58 Q64 48 92 58" stroke="#A88AAE" strokeWidth="1.4" fill="none" />
          <path d="M46 72 Q70 64 98 72" stroke="#C77F9B" strokeWidth="1.2" fill="none" />
        </svg>
      );
    case 'software-house':
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#F2EBF8" />
          <rect x="46" y="42" width="148" height="98" rx="8" fill="#FFF8F2" stroke="#511E38" strokeWidth="2" />
          <line x1="46" y1="62" x2="194" y2="62" stroke="#D8B77A" strokeWidth="1.5" />
          <circle cx="60" cy="52" r="3" fill="#C77F9B" />
          <circle cx="70" cy="52" r="3" fill="#D8B77A" />
          <circle cx="80" cy="52" r="3" fill="#A88AAE" />
          <path d="M72 86 L92 100 L72 114" fill="none" stroke="#511E38" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="114" x2="124" y2="114" stroke="#D8B77A" strokeWidth="2" strokeLinecap="round" />
          <path d="M144 82 C156 72 174 82 162 96 C152 106 144 114 144 114 C144 114 136 106 126 96 C114 82 132 72 144 82 Z" fill="#C77F9B" opacity="0.35" stroke="#511E38" strokeWidth="1.5" />
        </svg>
      );
    case 'gym':
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#F9F0EA" />
          <line x1="58" y1="90" x2="182" y2="90" stroke="#511E38" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="64" y="66" width="12" height="48" rx="4" fill="#C77F9B" stroke="#511E38" strokeWidth="1.8" />
          <rect x="50" y="74" width="10" height="32" rx="3" fill="#D8B77A" stroke="#511E38" strokeWidth="1.8" />
          <rect x="164" y="66" width="12" height="48" rx="4" fill="#C77F9B" stroke="#511E38" strokeWidth="1.8" />
          <rect x="180" y="74" width="10" height="32" rx="3" fill="#D8B77A" stroke="#511E38" strokeWidth="1.8" />
          <text x="120" y="45" textAnchor="middle" fill="#511E38" fontSize="11" fontFamily="serif" fontStyle="italic">
            20% workout • 80% tea
          </text>
        </svg>
      );
    case 'cockroach':
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#F7ECEF" />
          <circle cx="110" cy="84" r="34" fill="#FFF8F2" stroke="#511E38" strokeWidth="2.5" />
          <line x1="135" y1="109" x2="165" y2="139" stroke="#511E38" strokeWidth="4.5" strokeLinecap="round" />
          <text x="110" y="88" textAnchor="middle" fill="#511E38" fontSize="12" fontFamily="serif" fontWeight="bold">
            CONFIDENTIAL
          </text>
          <rect x="44" y="28" width="152" height="124" rx="6" fill="none" stroke="#D8B77A" strokeDasharray="5 4" strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#F3EAF6" />
          <rect x="58" y="40" width="124" height="100" rx="6" fill="#FFF8F2" stroke="#511E38" strokeWidth="1.8" />
          <path d="M58 58 H182" stroke="#D8B77A" strokeWidth="1.5" />
          <text x="120" y="92" textAnchor="middle" fill="#511E38" fontSize="13" fontFamily="serif" fontWeight="bold">
            ARCHIVE #KH-01
          </text>
          <text x="120" y="112" textAnchor="middle" fill="#C77F9B" fontSize="10" fontFamily="serif" fontStyle="italic">
            University History Dept.
          </text>
        </svg>
      );
  }
}

export default function MemoryMuseum({ customPhotos, onSaveCustomPhoto, onResetCustomPhoto }) {
  const [lightbox, setLightbox] = useState(null);
  const [showAll22, setShowAll22] = useState(true);

  const handleUpload = (memoryId, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSaveCustomPhoto(memoryId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const tapeStyles = {
    gold: 'bg-[#D8B77A]/55',
    rose: 'bg-[#C77F9B]/50',
    lavender: 'bg-[#D9C8EF]/65',
  };

  return (
    <section
      id="memories"
      className="paper-texture relative overflow-hidden px-4 py-24 text-[#24132F] sm:px-6"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Scrapbook Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#511E38]/20 bg-[#F3D8E3]/70 px-4 py-1 text-[11px] font-semibold tracking-[0.26em] text-[#511E38] uppercase">
            <Camera className="h-3.5 w-3.5" /> 02 • Our Memory Museum
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#24132F]">
            The Scrapbook of Us
          </h2>
          <p className="mx-auto max-w-2xl font-editorial text-xl italic text-[#511E38]/85">
            Seven chapters that belong only to us — and slots where you can even add more photos
            anytime.
          </p>
        </motion.div>

        {/* 12 Polaroid Memory Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MEMORIES.map((mem, idx) => {
            const uploadedSrc = customPhotos[mem.id];
            const activePhoto = uploadedSrc || mem.photo;

            return (
              <motion.article
                key={mem.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                whileHover={{ y: -6, rotate: 0 }}
                style={{ transform: `rotate(${mem.rotation})` }}
                className="group relative flex flex-col justify-between rounded-md border border-[#511E38]/12 bg-white p-4 pb-6 shadow-[0_14px_34px_rgba(36,19,47,0.12)] transition-all duration-300 hover:shadow-[0_22px_50px_rgba(81,30,56,0.2)]"
              >
                {/* Washi Tape */}
                <div
                  aria-hidden="true"
                  className={`washi-tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm ${
                    tapeStyles[mem.tapeColor] || tapeStyles.gold
                  }`}
                />

                <div>
                  {/* Photo / Editorial Frame */}
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-sm border border-[#24132F]/10 bg-[#FBF4F0]">
                    {activePhoto ? (
                      <>
                        <img
                          src={activePhoto}
                          alt={mem.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          style={{ objectPosition: mem.objectPosition || 'center 25%' }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: activePhoto,
                              title: `${mem.number}: ${mem.title}`,
                              caption: mem.caption,
                            })
                          }
                          aria-label={`View ${mem.title} larger`}
                          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#24132F]/75 text-[#FFF8F2] opacity-90 backdrop-blur-sm transition hover:bg-[#511E38] sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <div className="relative h-full w-full">
                        <EditorialIllustration type={mem.illustrationType} />
                        <span className="absolute bottom-2 left-2 right-2 rounded bg-[#FFF8F2]/90 px-2 py-1 text-center text-[10px] font-medium text-[#511E38]/80 backdrop-blur-xs">
                          {mem.slotLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Metadata & Caption */}
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold tracking-[0.22em] text-[#C77F9B] uppercase">
                      {mem.number}
                    </span>
                    <span className="rounded-full bg-[#F3D8E3]/70 px-2.5 py-0.5 text-[10px] font-medium text-[#511E38]">
                      {mem.tag}
                    </span>
                  </div>

                  <h3 className="mb-2 font-display text-lg font-bold text-[#24132F]">
                    {mem.title}
                  </h3>
                  <p className="font-handwritten text-xl leading-snug text-[#511E38]">
                    “{mem.caption}”
                  </p>
                </div>

                {/* Optional Photo Upload / Swap Control */}
                <div className="mt-4 flex items-center justify-between border-t border-[#511E38]/10 pt-3">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-[#511E38]/75 transition hover:text-[#511E38]">
                    <Upload className="h-3 w-3 text-[#C77F9B]" />
                    <span>{uploadedSrc ? 'Change photo' : 'Attach your photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleUpload(mem.id, e.target.files?.[0])}
                    />
                  </label>
                  {uploadedSrc && (
                    <button
                      type="button"
                      onClick={() => onResetCustomPhoto(mem.id)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#A88AAE] hover:text-[#511E38]"
                    >
                      <RotateCcw className="h-3 w-3" /> Reset
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 22 Moments for 22 Years — Full 22-Photo Gallery */}
        <div className="mt-20 rounded-3xl border border-[#511E38]/15 bg-[#FFF8F2]/90 p-6 sm:p-10 shadow-[0_20px_60px_rgba(36,19,47,0.08)]">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.24em] text-[#C77F9B] uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Turning 22 Collection
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#24132F]">
                22 Moments for 22 Years
              </h3>
              <p className="mt-1 font-editorial text-lg italic text-[#511E38]/80">
                Every real photograph we’ve collected so far — tap any frame to enlarge.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAll22((v) => !v)}
              className="rounded-full border border-[#511E38]/25 bg-[#F3D8E3]/60 px-4 py-2 text-xs font-semibold text-[#511E38] transition hover:bg-[#F3D8E3]"
            >
              {showAll22 ? 'Collapse Gallery' : 'Show All 22 Photos'}
            </button>
          </div>

          {showAll22 && (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
              {GALLERY_PHOTOS.map((item, i) => (
                <motion.button
                  key={item.src}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: (i % 4) * 0.04 }}
                  whileHover={{ y: -4 }}
                  onClick={() =>
                    setLightbox({
                      src: item.src,
                      title: `Moment ${String(i + 1).padStart(2, '0')} of 22`,
                      caption: item.caption,
                    })
                  }
                  className="group overflow-hidden rounded-xl border border-[#511E38]/12 bg-white p-2 text-left shadow-sm transition hover:border-[#C77F9B] hover:shadow-md"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-lg bg-[#F3D8E3]/30">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: item.pos || 'center 22%' }}
                    />
                  </div>
                  <p className="mt-2 line-clamp-2 px-1 font-handwritten text-base leading-tight text-[#511E38]">
                    {item.caption}
                  </p>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#24132F]/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-hidden rounded-2xl border border-[#D8B77A]/40 bg-[#FFF8F2] p-3 text-[#24132F] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo"
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#24132F]/80 text-[#FFF8F2] hover:bg-[#511E38]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="max-h-[68vh] overflow-hidden rounded-xl bg-[#24132F]">
                <img
                  src={lightbox.src}
                  alt={lightbox.title}
                  className="mx-auto max-h-[68vh] w-auto object-contain"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#C77F9B] uppercase">
                  {lightbox.title}
                </p>
                <p className="mt-1 font-handwritten text-2xl text-[#511E38]">
                  {lightbox.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
