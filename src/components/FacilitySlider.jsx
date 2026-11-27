import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Interactive, responsive image slider for Hero & Facility Showcase.
 */
export default function FacilitySlider({
  slides = [],
  autoPlayMs = 4500,
  heightClass = 'h-72 sm:h-96',
  compact = false,
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayMs);
    return () => clearInterval(id);
  }, [slides.length, autoPlayMs]);

  if (!slides.length) return null;

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const current = slides[index];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d12] shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
      <div className={`relative w-full overflow-hidden ${heightClass}`}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current.image}
            src={current.image}
            alt={current.title}
            initial={{ opacity: 0.35, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Gradient vignette for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-transparent" />

        {/* Top badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#f97316]/45 bg-black/70 px-3 py-1 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#f97316]" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white">
            {current.badge}
          </span>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="cursor-target absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-md transition hover:border-[#f97316] hover:bg-[#f97316] hover:text-black"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="cursor-target absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-md transition hover:border-[#f97316] hover:bg-[#f97316] hover:text-black"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Bottom Caption */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <h4 className={`font-display tracking-wide text-white ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>
            {current.title}
          </h4>
          <p className="mt-1 line-clamp-2 text-xs text-zinc-300 sm:text-sm">
            {current.subtitle}
          </p>

          {/* Dots */}
          <div className="mt-3 flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-7 bg-[#f97316]' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
