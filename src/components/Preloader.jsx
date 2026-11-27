import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STATUS_STEPS = [
  'CHARGING COREFIT ENERGY...',
  'CALIBRATING 3D IRON FLOOR...',
  'SYNCING GENTS & LADIES WINGS...',
  'READY TO IGNITE',
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1650;

    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 240);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const stepIndex = Math.min(
    STATUS_STEPS.length - 1,
    Math.floor((progress / 100) * STATUS_STEPS.length)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center overflow-hidden bg-[#040406] px-6"
        >
          {/* Animated Energy Radial Pulse */}
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-96 w-96 rounded-full bg-[#f97316]/25 blur-[130px]"
          />

          {/* Orbiting Lightning & Barbell Forge Ring */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Outer Radar Ring */}
              <motion.svg
                viewBox="0 0 200 200"
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="rgba(249,115,22,0.28)"
                  strokeWidth="2"
                  strokeDasharray="14 10"
                />
              </motion.svg>

              {/* Progress Arc */}
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="100"
                  cy="100"
                  r="78"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="4"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="78"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={490}
                  strokeDashoffset={490 - (490 * progress) / 100}
                  style={{ filter: 'drop-shadow(0 0 10px #f97316)' }}
                />
              </svg>

              {/* Center Emblem + Voltage Flash */}
              <motion.div
                animate={{ scale: [0.96, 1.03, 0.96] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex flex-col items-center"
              >
                <img
                  src="/corefit-logo.png"
                  alt="CoreFit Loading"
                  className="h-20 w-auto rounded-xl object-contain drop-shadow-[0_0_20px_rgba(249,115,22,0.55)] sm:h-24"
                />
              </motion.div>
            </div>

            {/* Kinetic Voltage Counter */}
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl tracking-wider text-white sm:text-6xl">
                {progress}
              </span>
              <span className="font-mono text-lg font-bold text-[#f97316]">%</span>
            </div>

            <motion.p
              key={STATUS_STEPS[stepIndex]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-400"
            >
              {STATUS_STEPS[stepIndex]}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
