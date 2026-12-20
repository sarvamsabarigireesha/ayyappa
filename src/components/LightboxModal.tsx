import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { WeddingStory } from '../types';
import { EDITORIAL_EASE } from '../hooks/useMotionConfig';

interface LightboxModalProps {
  story: WeddingStory | null;
  onClose: () => void;
}

export function LightboxModal({ story, onClose }: LightboxModalProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [story?.id]);

  const total = story?.gallery.length ?? 0;

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total === 0) return;
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!story) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [story, onClose, goPrev, goNext]);

  const currentFrame = story?.gallery[index];

  return (
    <AnimatePresence>
      {story && currentFrame && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${story.couple} wedding gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.4, ease: EDITORIAL_EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: EDITORIAL_EASE } }}
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex flex-col bg-[#121211]/97 text-[#FAF9F6] backdrop-blur-sm overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#FAF9F6]/10 px-6 py-5 md:px-12">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A880]">
                {story.category} · {story.date}
              </p>
              <h3 className="mt-1 font-serif text-2xl md:text-3xl font-light text-[#FAF9F6]">
                {story.couple}{' '}
                <span className="italic text-[#FAF9F6]/65 text-xl md:text-2xl">
                  — {story.venue}, {story.location}
                </span>
              </h3>
            </div>

            <div className="flex items-center gap-6">
              <span className="hidden sm:inline text-[11px] tracking-[0.28em] text-[#FAF9F6]/65">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F6]/25 text-[#FAF9F6] transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex flex-1 min-h-[380px] items-center justify-center px-4 py-8 md:px-16">
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={goPrev}
              className="absolute left-3 md:left-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F6]/20 bg-[#141414]/60 text-[#FAF9F6] backdrop-blur-sm transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative flex w-full max-w-5xl flex-col items-center">
              <div className="relative w-full overflow-hidden bg-[#1C1C1B] aspect-[16/10] max-h-[60vh]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentFrame.url}
                    src={currentFrame.url}
                    alt={currentFrame.alt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      transition: { duration: 0.55, ease: EDITORIAL_EASE },
                    }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.25, ease: EDITORIAL_EASE },
                    }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-5 flex w-full flex-col gap-2 text-center md:flex-row md:items-center md:justify-between md:text-left">
                <p className="font-serif text-lg italic text-[#FAF9F6]/85">
                  {currentFrame.caption || story.excerpt}
                </p>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#FAF9F6]/50 shrink-0">
                  Planner: {story.credits.planner} · Florals:{' '}
                  {story.credits.florals}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Next photograph"
              onClick={goNext}
              className="absolute right-3 md:right-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F6]/20 bg-[#141414]/60 text-[#FAF9F6] backdrop-blur-sm transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Thumbnail Filmstrip & Editorial Excerpt */}
          <div className="shrink-0 border-t border-[#FAF9F6]/10 px-6 py-5 md:px-12">
            <div className="mx-auto flex max-w-5xl flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-md text-xs font-light leading-relaxed text-[#FAF9F6]/65">
                {story.excerpt}
              </p>

              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {story.gallery.map((frame, i) => (
                  <button
                    key={frame.url}
                    type="button"
                    aria-label={`View photo ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden border transition-all duration-300 cursor-pointer ${
                      i === index
                        ? 'border-[#C5A880] opacity-100'
                        : 'border-transparent opacity-45 hover:opacity-80'
                    }`}
                  >
                    <img
                      src={frame.url}
                      alt={frame.alt}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
