import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#24132F] px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(216,183,122,0.14)_0%,rgba(81,30,56,0.22)_42%,transparent_75%)]" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D8B77A]/40 bg-[#511E38]/40 shadow-[0_0_35px_rgba(216,183,122,0.22)]"
        >
          <Sparkles className="h-6 w-6 text-[#D8B77A]" />
        </motion.div>
        <p className="font-editorial text-sm tracking-[0.3em] text-[#D8B77A] uppercase">
          Opening A Private Universe
        </p>
        <h1 className="font-display text-3xl sm:text-4xl italic text-[#FFF8F2]">
          For Khadeeja
        </h1>
        <div className="mt-2 h-[1px] w-36 overflow-hidden bg-[#FFF8F2]/15">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D8B77A] to-transparent"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
