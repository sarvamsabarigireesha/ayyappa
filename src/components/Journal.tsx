import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../data/journal';
import type { JournalEntry } from '../types';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

interface JournalProps {
  onModalToggle?: (open: boolean) => void;
}

export function Journal({ onModalToggle }: JournalProps) {
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    onModalToggle?.(Boolean(activeEntry));
  }, [activeEntry, onModalToggle]);

  useEffect(() => {
    if (!activeEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEntry(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEntry]);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="bg-[#FAF9F6] py-24 md:py-36 border-t border-[#E5E0D8]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0}
              className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
            >
              <span>06</span>
              <span className="h-px w-8 bg-[#C5A880]/70" />
              <span>The Journal</span>
            </motion.p>

            <motion.h2
              id="journal-heading"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.1}
              className="mt-6 font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-light leading-[1.1] text-[#1C1C1C]"
            >
              Notes on Light &amp; <em className="italic">Craft</em>
            </motion.h2>
          </div>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            custom={0.2}
            className="max-w-sm text-[14px] font-light leading-relaxed text-[#6E6A66]"
          >
            Reflections from our studio desk in Lake Como—essays on timelines,
            analog cinema, and preserving celebrations in print.
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: EDITORIAL_EASE }}
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveEntry(entry)}
                className="flex h-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF9F6]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2EFE9]">
                  <img
                    src={entry.coverImage}
                    alt={entry.title}
                    className="h-full w-full object-cover transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    loading="lazy"
                  />
                </div>

                <div className="mt-6 flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#C5A880]">
                  <span>{entry.category}</span>
                  <span className="h-px w-4 bg-[#E5E0D8]" />
                  <span className="text-[#6E6A66]">{entry.readTime}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl md:text-[26px] font-light leading-[1.25] text-[#1C1C1C] transition-colors group-hover:text-[#A68A62]">
                  {entry.title}
                </h3>

                <p className="mt-3 text-[13.5px] font-light leading-[1.75] text-[#6E6A66]">
                  {entry.excerpt}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[10px] font-medium tracking-[0.24em] uppercase text-[#1C1C1C] editorial-link self-start">
                  Read Essay
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A880]" />
                </span>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeEntry && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeEntry.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35, ease: EDITORIAL_EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            onClick={() => setActiveEntry(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#141414]/65 p-4 md:p-8 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EDITORIAL_EASE } }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.25 } }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#FAF9F6] border border-[#E5E0D8] p-7 md:p-12 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close essay"
                onClick={() => setActiveEntry(null)}
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E0D8] text-[#1C1C1C] transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880]">
                {activeEntry.category} · {activeEntry.date} · {activeEntry.readTime}
              </p>

              <h3 className="mt-4 pr-10 font-serif text-3xl md:text-5xl font-light leading-[1.15] text-[#1C1C1C]">
                {activeEntry.title}
              </h3>

              <div className="my-8 aspect-[16/10] w-full overflow-hidden bg-[#F2EFE9]">
                <img
                  src={activeEntry.coverImage}
                  alt={activeEntry.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-5 text-[15.5px] font-light leading-[1.9] text-[#1C1C1C]/85">
                {activeEntry.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
