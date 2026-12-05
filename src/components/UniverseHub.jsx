import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { SITE_CONFIG, UNIVERSE_DESTINATIONS } from '../data/content';

function useFriendshipDuration(startIso) {
  const calc = () => {
    const start = new Date(startIso).getTime();
    const now = Date.now();
    const diff = Math.max(0, now - start);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    return { days, hours, mins };
  };

  const [elapsed, setElapsed] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setElapsed(calc()), 30000);
    return () => clearInterval(id);
  }, [startIso]);
  return elapsed;
}

export default function UniverseHub({
  visitedSections,
  overallPercent,
  openedReasonsCount,
  revealedWishesCount,
}) {
  const { days, hours, mins } = useFriendshipDuration(SITE_CONFIG.firstMetISO);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="universe-hub"
      className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#34163C] to-[#24132F] px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-28"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#C77F9B]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#D8B77A]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial Intro Grid */}
        <div className="mb-12 grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/35 bg-[#511E38]/40 px-4 py-1 text-[11px] font-medium tracking-[0.24em] text-[#D8B77A] uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>Welcome Inside, Dejuu</span>
            </div>

            <h2 className="mb-3.5 font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.08] text-[#FFF8F2]">
              A UNIVERSE OF{' '}
              <span className="italic font-normal text-[#F3D8E3]">HER OWN</span>
            </h2>

            <p className="mb-5 max-w-xl font-editorial text-xl sm:text-2xl italic leading-relaxed text-[#D9C8EF]">
              Some people make life beautiful just by existing. You’re one of them, Khadeeja.
            </p>

            {/* Central Message */}
            <blockquote className="mb-6 rounded-2xl border-l-2 border-[#D8B77A] bg-[#361942]/60 px-4 py-4 sm:px-5 backdrop-blur-md">
              <p className="font-editorial text-lg sm:text-xl text-[#FFF8F2]/95">
                “{SITE_CONFIG.centralMessage}”
              </p>
              <footer className="mt-1.5 font-handwritten text-lg text-[#D8B77A]">
                — Built with all my heart, {SITE_CONFIG.creatorName}
              </footer>
            </blockquote>

            {/* Live Friendship Counter Since 8 Oct 2024 */}
            <div className="mb-5 rounded-2xl border border-[#C77F9B]/30 bg-gradient-to-r from-[#381845]/80 to-[#511E38]/65 p-4 sm:p-5">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#F3D8E3] uppercase">
                <Clock className="h-3.5 w-3.5 text-[#D8B77A]" />
                <span>Since 8 October 2024 • Every Moment Counts</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-center sm:gap-3">
                <div className="rounded-xl bg-[#24132F]/70 py-2.5">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#D8B77A]">
                    {days}
                  </p>
                  <p className="text-[10px] tracking-widest text-[#F3D8E3]/75 uppercase">Days</p>
                </div>
                <div className="rounded-xl bg-[#24132F]/70 py-2.5">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#F3D8E3]">
                    {hours}
                  </p>
                  <p className="text-[10px] tracking-widest text-[#F3D8E3]/75 uppercase">Hours</p>
                </div>
                <div className="rounded-xl bg-[#24132F]/70 py-2.5">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#D9C8EF]">
                    {mins}
                  </p>
                  <p className="text-[10px] tracking-widest text-[#F3D8E3]/75 uppercase">Minutes</p>
                </div>
              </div>
              <p className="mt-2.5 text-center font-editorial text-sm sm:text-base italic text-[#D9C8EF]">
                Of choosing you as my favourite human — and we are only getting started.
              </p>
            </div>

            {/* Universe Exploration Progress */}
            <div className="rounded-2xl border border-[#D8B77A]/25 bg-[#2A1436]/80 p-4 sm:p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="tracking-[0.18em] text-[#D8B77A] uppercase">
                  Universe Exploration Tracker
                </span>
                <span className="text-[#F3D8E3]">
                  <strong>{overallPercent}%</strong> Complete • {visitedSections.length}/9 Chapters •{' '}
                  {openedReasonsCount}/100 Reasons • {revealedWishesCount}/12 Wishes
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#FFF8F2]/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallPercent}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#C77F9B] via-[#D8B77A] to-[#D9C8EF]"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Twinning Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[300px] sm:max-w-sm">
              <div className="absolute -inset-2 rounded-[28px] border border-[#D8B77A]/30 rotate-2" />
              <div className="relative overflow-hidden rounded-[24px] border border-[#D8B77A]/50 bg-[#511E38]/40 p-2 shadow-[0_25px_70px_rgba(0,0,0,0.55)]">
                <div className="aspect-[3/4] overflow-hidden rounded-[18px]">
                  <img
                    src={SITE_CONFIG.secondaryHeroPhoto}
                    alt="Khadeeja and Iraj twinning in ivory and gold outfits"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: 'center 18%' }}
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
                  <span className="font-handwritten text-lg text-[#F3D8E3]">
                    Forever Twinning, Forever Us
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-[#D8B77A]">
                    2024 — ∞
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 9 Destinations Navigation Grid */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {UNIVERSE_DESTINATIONS.map((dest, idx) => {
            const visited = visitedSections.includes(dest.id);
            return (
              <motion.button
                key={dest.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo(dest.id)}
                className="group relative flex min-h-[108px] flex-col justify-between rounded-2xl border border-[#D8B77A]/20 bg-[#321740]/55 p-5 text-left transition hover:border-[#D8B77A]/65 hover:bg-[#411B49]/75"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#D8B77A]">
                    {dest.number}
                  </span>
                  <div className="flex items-center gap-2">
                    {visited && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D8B77A]/15 px-2 py-0.5 text-[10px] font-medium text-[#D8B77A]">
                        <CheckCircle2 className="h-3 w-3" /> Explored
                      </span>
                    )}
                    <ArrowUpRight className="h-4 w-4 text-[#F3D8E3]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8B77A]" />
                  </div>
                </div>
                <div>
                  <h3 className="mb-1 font-display text-lg sm:text-xl font-semibold text-[#FFF8F2]">
                    {dest.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#D9C8EF]/80">{dest.subtitle}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
