import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import StarfieldCanvas from './StarfieldCanvas';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#24132F] px-6 text-center text-[#FFF8F2]">
      <StarfieldCanvas density={90} />
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-md space-y-5 rounded-3xl border border-[#D8B77A]/30 bg-[#31183F]/75 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D8B77A]/50 bg-[#511E38]/60 text-[#D8B77A]">
          <Sparkles className="h-6 w-6" />
        </div>
        <p className="text-xs font-semibold tracking-[0.28em] text-[#D8B77A] uppercase">
          404 • Lost Constellation
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FFF8F2]">
          Wrong Turn, Detective
        </h1>
        <p className="font-editorial text-xl italic text-[#F3D8E3]/85">
          This corner of the galaxy doesn’t exist yet — head back to Khadeeja’s universe.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D8B77A] to-[#F3D8E3] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#24132F] transition hover:brightness-105"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>RETURN TO UNIVERSE</span>
        </Link>
      </div>
    </main>
  );
}
