import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Home, Sparkles } from 'lucide-react';
import { FUTURE_DREAMS, DREAM_HOUSE_ROOMS } from '../data/content';

export default function OurFuture() {
  const [activeRoom, setActiveRoom] = useState(DREAM_HOUSE_ROOMS[0]);

  const roomCoords = {
    'living-room': { x: 86, y: 185, w: 125, h: 72, label: 'Living Room' },
    workspace: { x: 222, y: 185, w: 110, h: 72, label: 'Workspace' },
    kitchen: { x: 86, y: 268, w: 110, h: 66, label: 'Kitchen' },
    balcony: { x: 344, y: 185, w: 72, h: 72, label: 'Balcony' },
    office: { x: 208, y: 268, w: 124, h: 66, label: 'Future Office' },
  };

  return (
    <section
      id="future"
      className="relative overflow-hidden bg-gradient-to-b from-[#2A153C] via-[#3A2354] to-[#24132F] px-4 py-24 text-[#FFF8F2] sm:px-6"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-[#D9C8EF]/15 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-20 h-80 w-80 rounded-full bg-[#D8B77A]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D9C8EF]/40 bg-[#D9C8EF]/10 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D9C8EF] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#D8B77A]" /> 05 • Our Future
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
            THE FUTURE WE KEEP DREAMING ABOUT
          </h2>
          <p className="mx-auto max-w-2xl font-editorial text-xl sm:text-2xl italic text-[#D9C8EF]">
            Some dreams are more beautiful when you have someone to dream them with.
          </p>
        </motion.div>

        {/* 6 Future Dreams */}
        <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_DREAMS.map((dream, idx) => (
            <motion.div
              key={dream.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-2xl border border-[#D9C8EF]/20 bg-[#24132F]/65 p-6 backdrop-blur-md transition hover:border-[#D8B77A]/55"
            >
              <span className="mb-2 inline-block text-[11px] font-semibold tracking-[0.24em] text-[#D8B77A]">
                {dream.number}
              </span>
              <h3 className="mb-2.5 font-display text-xl font-semibold text-[#FFF8F2]">
                {dream.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#F3D8E3]/85">{dream.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Architectural Dream House */}
        <div className="rounded-3xl border border-[#D8B77A]/35 bg-[#1D0F28]/85 p-5 sm:p-8 lg:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.25em] text-[#D8B77A] uppercase">
                <Home className="h-3.5 w-3.5" /> Interactive Blueprint
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFF8F2]">
                Our Dream House — Tap Any Room
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {DREAM_HOUSE_ROOMS.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveRoom(room)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    activeRoom.id === room.id
                      ? 'border-[#D8B77A] bg-[#D8B77A] text-[#24132F]'
                      : 'border-[#D9C8EF]/25 bg-[#2D1842]/70 text-[#D9C8EF] hover:border-[#D8B77A]/55'
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Architectural Night-Sky Villa SVG */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#D8B77A]/25 bg-gradient-to-b from-[#1A0D25] via-[#2A163D] to-[#24132F] p-3">
                <svg viewBox="0 0 460 360" className="h-auto w-full select-none">
                  <defs>
                    <linearGradient id="skyGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1A0C26" />
                      <stop offset="100%" stopColor="#351C4A" />
                    </linearGradient>
                    <linearGradient id="warmLight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFE6B3" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#D8B77A" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>

                  <rect width="460" height="360" rx="14" fill="url(#skyGlow)" />

                  {/* Crescent Moon & Stars */}
                  <circle cx="395" cy="56" r="20" fill="#F3D8E3" opacity="0.9" />
                  <circle cx="403" cy="51" r="17" fill="#1F0F2E" />
                  {[
                    [52, 46],
                    [110, 32],
                    [180, 58],
                    [260, 28],
                    [315, 62],
                    [78, 86],
                    [345, 36],
                  ].map(([sx, sy], i) => (
                    <circle
                      key={i}
                      cx={sx}
                      cy={sy}
                      r={i % 2 === 0 ? 1.7 : 1.1}
                      fill="#FFF8F2"
                      opacity="0.75"
                    />
                  ))}

                  {/* Ground */}
                  <path d="M24 340 H436" stroke="#D8B77A" strokeOpacity="0.45" strokeWidth="1.5" />

                  {/* Roof */}
                  <polygon
                    points="56,172 225,84 358,172"
                    fill="#341944"
                    stroke="#D8B77A"
                    strokeWidth="1.8"
                  />
                  {/* Attic star window */}
                  <circle
                    cx="215"
                    cy="135"
                    r="13"
                    fill="#D8B77A"
                    fillOpacity="0.35"
                    stroke="#D8B77A"
                    strokeWidth="1.4"
                  />

                  {/* Main Villa Frame */}
                  <rect
                    x="72"
                    y="172"
                    width="274"
                    height="168"
                    fill="#271336"
                    stroke="#D8B77A"
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                  />

                  {/* Balcony Wing */}
                  <rect
                    x="346"
                    y="238"
                    width="74"
                    height="102"
                    fill="#21102E"
                    stroke="#D8B77A"
                    strokeOpacity="0.5"
                    strokeWidth="1.4"
                  />
                  <line x1="346" y1="238" x2="420" y2="238" stroke="#D8B77A" strokeWidth="2" />
                  {/* Balcony railing */}
                  {[354, 368, 382, 396, 410].map((rx) => (
                    <line
                      key={rx}
                      x1={rx}
                      y1="238"
                      x2={rx}
                      y2="256"
                      stroke="#D8B77A"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* Clickable Rooms */}
                  {DREAM_HOUSE_ROOMS.map((room) => {
                    const box = roomCoords[room.id];
                    const selected = activeRoom.id === room.id;
                    return (
                      <g
                        key={room.id}
                        onClick={() => setActiveRoom(room)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${room.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') setActiveRoom(room);
                        }}
                      >
                        <rect
                          x={box.x}
                          y={box.y}
                          width={box.w}
                          height={box.h}
                          rx="6"
                          fill={selected ? 'url(#warmLight)' : '#351B47'}
                          fillOpacity={selected ? 0.92 : 0.72}
                          stroke={selected ? '#FFF8F2' : '#D8B77A'}
                          strokeOpacity={selected ? 0.95 : 0.45}
                          strokeWidth={selected ? 2.2 : 1.2}
                        />
                        <text
                          x={box.x + box.w / 2}
                          y={box.y + box.h / 2 + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill={selected ? '#24132F' : '#F3D8E3'}
                        >
                          {box.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Active Room Story Card */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-[#D8B77A]/35 bg-[#2A153A]/90 p-6"
                >
                  <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#D8B77A] uppercase">
                    <Sparkles className="h-3.5 w-3.5" /> Room Highlight
                  </div>
                  <h4 className="mb-1 font-display text-2xl font-bold text-[#FFF8F2]">
                    {activeRoom.name}
                  </h4>
                  <p className="mb-4 text-xs tracking-wider text-[#D9C8EF] uppercase">
                    {activeRoom.subtitle}
                  </p>
                  <p className="font-editorial text-xl italic leading-relaxed text-[#FFF8F2]/95">
                    “{activeRoom.message}”
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Special Future Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 rounded-2xl border border-[#D8B77A]/40 bg-gradient-to-r from-[#511E38]/70 via-[#381A4B]/80 to-[#511E38]/70 px-5 py-7 text-center shadow-xl sm:px-6 sm:py-8"
        >
          <p className="mx-auto max-w-3xl font-editorial text-xl sm:text-3xl italic leading-relaxed text-[#FFF8F2]">
            “Dejuu, I don’t just want to remember our university days with you. I want to make
            memories with you in every version of our future.”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
