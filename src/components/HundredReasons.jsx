import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Shuffle, Sparkles, Check } from 'lucide-react';
import { HUNDRED_REASONS } from '../data/content';

const CATEGORIES = [
  'All 100',
  'Reality Checks & Trust',
  'Our Chaotic Moments',
  'Who You Are',
  'Our Future',
];

export default function HundredReasons({ openedReasons, onOpenReason, onOpenAllBatch }) {
  const [filter, setFilter] = useState('All 100');
  const [showCount, setShowCount] = useState(20);
  const [spotlightId, setSpotlightId] = useState(null);

  const filtered = useMemo(() => {
    if (filter === 'All 100') return HUNDRED_REASONS;
    return HUNDRED_REASONS.filter((r) => r.category === filter);
  }, [filter]);

  const visibleReasons = filtered.slice(0, showCount);

  const handleSurprisePick = () => {
    const unopened = HUNDRED_REASONS.filter((r) => !openedReasons.includes(r.id));
    const pool = unopened.length > 0 ? unopened : HUNDRED_REASONS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onOpenReason(pick.id);
    setSpotlightId(pick.id);
    setFilter('All 100');
    if (pick.id > showCount) {
      setShowCount(Math.min(100, Math.ceil(pick.id / 20) * 20));
    }
  };

  return (
    <section
      id="wishes-surprises"
      className="paper-texture relative overflow-hidden px-4 py-24 text-[#24132F] sm:px-6"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#511E38]/20 bg-[#F3D8E3]/70 px-4 py-1 text-[11px] font-semibold tracking-[0.26em] text-[#511E38] uppercase">
            <Heart className="h-3.5 w-3.5 text-[#C77F9B]" /> 07 • Wishes & Little Surprises
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#24132F]">
            100 Little Reasons Why You’re Irreplaceable
          </h2>
          <p className="mx-auto max-w-2xl font-editorial text-xl italic text-[#511E38]/85">
            Tap any numbered note to unseal it, or draw a random reason whenever you need a reminder
            of who you are to me.
          </p>
        </motion.div>

        {/* Progress & Action Bar */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#511E38]/15 bg-white/85 p-4 sm:flex-row sm:px-6 shadow-sm">
          <div className="w-full sm:w-auto">
            <div className="mb-1.5 flex items-center justify-between gap-4 text-xs font-semibold text-[#511E38]">
              <span>Notes Unsealed</span>
              <span>{openedReasons.length} / 100</span>
            </div>
            <div className="h-2 w-full sm:w-56 overflow-hidden rounded-full bg-[#F3D8E3]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C77F9B] to-[#511E38] transition-all duration-500"
                style={{ width: `${openedReasons.length}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleSurprisePick}
              className="inline-flex items-center gap-2 rounded-full bg-[#511E38] px-4 py-2 text-xs font-semibold text-[#FFF8F2] shadow transition hover:bg-[#3A1427]"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#D8B77A]" />
              <span>Surprise Me With One</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAllBatch(visibleReasons.map((r) => r.id))}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#511E38]/25 bg-[#F3D8E3]/50 px-4 py-2 text-xs font-semibold text-[#511E38] transition hover:bg-[#F3D8E3]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Unseal Visible</span>
            </button>
          </div>
        </div>

        {/* Spotlight Card if picked */}
        {spotlightId && (
          <motion.div
            key={spotlightId}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 rounded-2xl border border-[#D8B77A] bg-gradient-to-r from-[#24132F] to-[#511E38] p-6 text-center text-[#FFF8F2] shadow-lg"
          >
            <p className="text-[11px] font-semibold tracking-[0.25em] text-[#D8B77A] uppercase">
              Reason #{String(spotlightId).padStart(3, '0')} Drawn For You
            </p>
            <p className="mt-2 font-editorial text-2xl italic">
              “{HUNDRED_REASONS[spotlightId - 1].text}”
            </p>
          </motion.div>
        )}

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                setShowCount(24);
              }}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                filter === cat
                  ? 'border-[#511E38] bg-[#511E38] text-[#FFF8F2]'
                  : 'border-[#511E38]/20 bg-white/80 text-[#511E38] hover:border-[#C77F9B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Note Envelopes Grid */}
        <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visibleReasons.map((reason) => {
            const isOpened = openedReasons.includes(reason.id);
            return (
              <motion.button
                key={reason.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenReason(reason.id)}
                className={`group relative flex min-h-[126px] flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  isOpened
                    ? 'border-[#C77F9B]/55 bg-white shadow-[0_10px_26px_rgba(81,30,56,0.1)]'
                    : 'border-[#511E38]/15 bg-gradient-to-br from-[#F3D8E3]/70 to-[#FFF8F2] hover:border-[#C77F9B]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-[#C77F9B]">
                    #{reason.number}
                  </span>
                  {isOpened ? (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#511E38] text-[#D8B77A]">
                      <Check className="h-3 w-3" />
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold tracking-wider text-[#511E38]/65 uppercase">
                      Tap to open
                    </span>
                  )}
                </div>

                {isOpened ? (
                  <p className="mt-2 font-editorial text-lg leading-snug text-[#24132F]">
                    {reason.text}
                  </p>
                ) : (
                  <div className="my-auto py-2 text-center">
                    <p className="font-handwritten text-xl text-[#511E38]/80">
                      A little note waiting for you...
                    </p>
                  </div>
                )}

                <span className="mt-2 text-[10px] font-medium text-[#A88AAE]">
                  {reason.category}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Load More / Show All 100 */}
        {visibleReasons.length < filtered.length && (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowCount((c) => c + 24)}
              className="rounded-full border border-[#511E38] bg-[#511E38] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FFF8F2] transition hover:bg-[#3A1427]"
            >
              Show More Notes ({filtered.length - visibleReasons.length} left)
            </button>
            <button
              type="button"
              onClick={() => setShowCount(filtered.length)}
              className="rounded-full border border-[#511E38]/35 bg-white px-6 py-2.5 text-xs font-semibold tracking-wider text-[#511E38] transition hover:bg-[#F3D8E3]/50"
            >
              Show All {filtered.length}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
