import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, ArrowDown, CheckCircle2 } from 'lucide-react';
import StarfieldCanvas from './StarfieldCanvas';
import { FINALE_DATA, GIFT_SURPRISE, SACRED_PROMISES, SITE_CONFIG } from '../data/content';
import { soundEngine } from '../utils/sound';

function HeartConstellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const w = (canvas.width = 320);
    const h = (canvas.height = 240);
    const count = 72;

    const particles = Array.from({ length: count }, (_, i) => {
      const t = (i / count) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const targetX = w / 2 + hx * 5.8;
      const targetY = h / 2 + hy * 5.8 + 8;

      return {
        x: reduced ? targetX : Math.random() * w,
        y: reduced ? targetY : Math.random() * h,
        tx: targetX,
        ty: targetY,
        r: Math.random() * 1.8 + 1.1,
        phase: Math.random() * Math.PI * 2,
      };
    });

    let rafId;
    let tick = 0;

    const draw = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(216, 183, 122, 0.22)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      particles.forEach((p, idx) => {
        if (!reduced) {
          p.x += (p.tx - p.x) * 0.04;
          p.y += (p.ty - p.y) * 0.04;
        }
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.stroke();

      particles.forEach((p, idx) => {
        const pulse = reduced ? 0.85 : 0.65 + 0.35 * Math.sin(tick * 2 + p.phase);
        ctx.globalAlpha = pulse;
        ctx.fillStyle = idx % 3 === 0 ? '#D8B77A' : idx % 3 === 1 ? '#F3D8E3' : '#FFF8F2';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={240}
      aria-label="Stars gathered into a glowing heart constellation"
      className="mx-auto block h-48 w-64 sm:h-60 sm:w-80"
    />
  );
}

export default function GiftAndFinale({ giftOpened, onOpenGift }) {
  const [showFinale, setShowFinale] = useState(giftOpened);
  const [promisesSealed, setPromisesSealed] = useState(false);

  const handleOpenBox = () => {
    onOpenGift();
    soundEngine.playUnlockChord();
    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D8B77A', '#F3D8E3', '#C77F9B', '#D9C8EF', '#FFF8F2'],
    });
  };

  const handleSealPromises = () => {
    setPromisesSealed(true);
    soundEngine.playChime();
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#D8B77A', '#F3D8E3', '#FFF8F2'],
    });
  };

  const handleRevealFinale = () => {
    setShowFinale(true);
    setTimeout(() => {
      const el = document.getElementById('emotional-finale');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  return (
    <div id="one-last-thing">
      {/* FIVE FRIENDSHIP PROMISES SEAL */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#32163A] to-[#24132F] px-4 py-16 sm:px-6 sm:py-20 text-[#FFF8F2]">
        <div className="grain-overlay pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-3xl rounded-3xl border border-[#D8B77A]/35 bg-[#2A1335]/85 p-6 sm:p-10 shadow-2xl">
          <p className="mb-2 text-center text-[11px] font-semibold tracking-[0.26em] text-[#D8B77A] uppercase">
            Before You Unwrap Your Gift
          </p>
          <h3 className="mb-6 text-center font-display text-2xl sm:text-4xl font-bold text-[#FFF8F2]">
            Five Promises To My Dejuu
          </h3>

          <ul className="space-y-3.5">
            {SACRED_PROMISES.map((promise, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-[#FFF8F2]/10 bg-[#24132F]/70 px-4 py-3.5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D8B77A]/15 font-display text-xs font-bold text-[#D8B77A]">
                  {idx + 1}
                </span>
                <p className="font-editorial text-lg sm:text-xl italic leading-snug text-[#FFF8F2]/95">
                  {promise}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleSealPromises}
              className={`inline-flex min-h-[46px] items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold tracking-[0.18em] transition ${
                promisesSealed
                  ? 'border-[#D8B77A] bg-[#D8B77A] text-[#24132F]'
                  : 'border-[#D8B77A]/60 bg-[#511E38]/75 text-[#FFF8F2] hover:bg-[#511E38]'
              }`}
            >
              {promisesSealed ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>PROMISES SEALED FOREVER</span>
                </>
              ) : (
                <>
                  <Heart className="h-4 w-4 text-[#D8B77A]" />
                  <span>SEAL THESE PROMISES WITH ME</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* EXPERIENCE 13 — INTERACTIVE SURPRISE GIFT */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#3A173B] to-[#1D0F27] px-4 py-20 sm:px-6 sm:py-24 text-[#FFF8F2]">
        <StarfieldCanvas density={60} />
        <div className="grain-overlay pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/40 bg-[#511E38]/40 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D8B77A] uppercase">
            <Gift className="h-3.5 w-3.5" /> 09 • One Last Thing
          </span>
          <h2 className="mb-10 font-editorial text-2xl sm:text-4xl italic text-[#F3D8E3]">
            {GIFT_SURPRISE.intro}
          </h2>

          {/* Glowing Luxury Gift Box */}
          <div className="mx-auto flex flex-col items-center">
            <motion.button
              type="button"
              onClick={handleOpenBox}
              whileHover={!giftOpened ? { scale: 1.05 } : undefined}
              whileTap={!giftOpened ? { scale: 0.96 } : undefined}
              aria-label="Open your birthday surprise gift box"
              className="group relative flex h-52 w-52 flex-col items-center justify-end focus:outline-none"
            >
              <div className="pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(216,183,122,0.32)_0%,transparent_70%)] blur-xl" />

              <AnimatePresence>
                {giftOpened && (
                  <motion.div
                    initial={{ y: 35, scale: 0.4, opacity: 0 }}
                    animate={{ y: -22, scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                    className="relative z-30 mb-1 flex h-20 w-20 items-center justify-center rounded-full border border-[#D8B77A] bg-gradient-to-br from-[#C77F9B] via-[#511E38] to-[#24132F] shadow-[0_0_35px_rgba(243,216,227,0.55)]"
                  >
                    <Heart className="h-9 w-9 fill-[#F3D8E3] text-[#F3D8E3]" />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                animate={
                  giftOpened
                    ? { y: -36, rotate: -14, opacity: 0.85 }
                    : { y: [0, -4, 0] }
                }
                transition={
                  giftOpened
                    ? { duration: 0.65, ease: 'easeOut' }
                    : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-20 flex h-10 w-44 items-center justify-center rounded-xl border border-[#D8B77A]/70 bg-gradient-to-r from-[#511E38] via-[#6B2749] to-[#511E38] shadow-lg"
              >
                <div className="absolute -top-4 flex items-center gap-0.5">
                  <span className="h-4 w-5 rounded-full border-2 border-[#D8B77A] bg-[#D8B77A]/25 -rotate-12" />
                  <span className="h-3 w-3 rounded-full bg-[#D8B77A]" />
                  <span className="h-4 w-5 rounded-full border-2 border-[#D8B77A] bg-[#D8B77A]/25 rotate-12" />
                </div>
                <div className="h-full w-6 bg-[#D8B77A]/80" />
              </motion.div>

              <div className="relative z-10 flex h-28 w-40 items-center justify-center overflow-hidden rounded-b-2xl border border-[#D8B77A]/60 bg-gradient-to-b from-[#3E1843] to-[#24132F] shadow-2xl">
                <div className="h-full w-6 bg-gradient-to-b from-[#D8B77A] to-[#B79153]" />
                {!giftOpened && (
                  <span className="absolute bottom-3 rounded-full bg-[#24132F]/85 px-3 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-[#D8B77A] uppercase">
                    Tap To Unwrap
                  </span>
                )}
              </div>
            </motion.button>

            <AnimatePresence>
              {giftOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mt-8 space-y-6"
                >
                  <div className="rounded-2xl border border-[#D8B77A]/45 bg-[#2A1335]/80 px-5 py-6 sm:px-6 sm:py-7 shadow-xl">
                    <Sparkles className="mx-auto mb-3 h-5 w-5 text-[#D8B77A]" />
                    <p className="font-display text-lg sm:text-2xl font-bold tracking-wide text-[#FFF8F2]">
                      {GIFT_SURPRISE.revealMessage}
                    </p>
                  </div>

                  {!showFinale && (
                    <button
                      type="button"
                      onClick={handleRevealFinale}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[#D8B77A] to-[#F3D8E3] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.2em] text-[#24132F] shadow-xl transition hover:brightness-105"
                    >
                      <span>{GIFT_SURPRISE.buttonText}</span>
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* EXPERIENCE 14 — THE FINAL EMOTIONAL FINALE */}
      {showFinale && (
        <section
          id="emotional-finale"
          className="relative overflow-hidden bg-gradient-to-b from-[#1D0F27] via-[#150A1E] to-[#0E0614] px-4 py-24 sm:px-6 sm:py-28 text-[#FFF8F2]"
        >
          <StarfieldCanvas density={110} />
          <div className="grain-overlay pointer-events-none absolute inset-0" />

          {/* Glowing Moon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-10 h-20 w-20 sm:right-20 sm:top-16 sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-[#FFF8F2] via-[#F3D8E3] to-[#D8B77A] opacity-85 shadow-[0_0_80px_rgba(243,216,227,0.45)]"
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 grid gap-4 sm:mb-12 sm:grid-cols-2 sm:gap-6"
            >
              <div className="rounded-2xl border border-[#D8B77A]/30 bg-[#24132F]/60 p-5 sm:p-6 backdrop-blur-md">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#D8B77A]">
                  {FINALE_DATA.dateOne}
                </p>
                <p className="mt-1 font-editorial text-lg sm:text-xl italic text-[#F3D8E3]">
                  {FINALE_DATA.dateOneLabel}
                </p>
              </div>
              <div className="rounded-2xl border border-[#D8B77A]/30 bg-[#24132F]/60 p-5 sm:p-6 backdrop-blur-md">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#D8B77A]">
                  {FINALE_DATA.dateTwo}
                </p>
                <p className="mt-1 font-editorial text-lg sm:text-xl italic text-[#F3D8E3]">
                  {FINALE_DATA.dateTwoLabel}
                </p>
              </div>
            </motion.div>

            <div className="space-y-5 font-editorial text-xl sm:text-3xl italic leading-relaxed text-[#FFF8F2]/90 sm:space-y-6">
              {FINALE_DATA.lines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: i * 0.1 }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="gold-shimmer my-9 font-display text-3xl sm:text-5xl font-bold tracking-wide sm:my-10"
            >
              {FINALE_DATA.emphasisLine}
            </motion.p>

            {/* Iconic LGU Heart Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-9 max-w-[270px] sm:max-w-xs overflow-hidden rounded-2xl border border-[#D8B77A]/50 bg-[#24132F] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:mb-10"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-xl">
                <img
                  src={SITE_CONFIG.finalePhoto}
                  alt="Khadeeja and Iraj making a heart in front of Lahore Garrison University"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: 'center 35%' }}
                />
              </div>
              <p className="py-2.5 font-handwritten text-xl text-[#F3D8E3]">
                Where our story started — and every chapter still ahead
              </p>
            </motion.div>

            {/* Stars Gathering Into A Heart Constellation */}
            <HeartConstellationCanvas />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 space-y-2"
            >
              <h3 className="font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
                {FINALE_DATA.finalTitle}
              </h3>
              <p className="font-editorial text-2xl italic text-[#F3D8E3]">
                {FINALE_DATA.finalSub}
              </p>
              <p className="pt-4 text-xs tracking-[0.26em] text-[#A88AAE] uppercase">
                Made with all my love by {SITE_CONFIG.creatorName} • {SITE_CONFIG.celebrationDate}
              </p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
