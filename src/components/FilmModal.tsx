import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { WeddingFilm } from '../types';
import { EDITORIAL_EASE } from '../hooks/useMotionConfig';

interface FilmModalProps {
  film: WeddingFilm | null;
  onClose: () => void;
}

const CHAPTER_DURATION_MS = 5000;

export function FilmModal({ film, onClose }: FilmModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (film) {
      setChapterIndex(0);
      setIsPlaying(true);
      setProgress(0);
    }
  }, [film?.id]);

  useEffect(() => {
    if (!film) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [film, onClose]);

  useEffect(() => {
    if (!film || !isPlaying) return;
    const totalChapters = film.chapters.length;
    const stepMs = 80;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / CHAPTER_DURATION_MS) * 100;
        if (next >= 100) {
          setChapterIndex((c) => (c + 1) % totalChapters);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [film, isPlaying]);

  const activeChapter = film?.chapters[chapterIndex];
  const overallProgress = film
    ? ((chapterIndex + progress / 100) / film.chapters.length) * 100
    : 0;

  return (
    <AnimatePresence>
      {film && activeChapter && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${film.title} film preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.4, ease: EDITORIAL_EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: EDITORIAL_EASE } }}
          data-lenis-prevent
          className="fixed inset-0 z-[85] flex flex-col justify-center bg-[#0C0C0B]/96 p-4 md:p-10 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.5, ease: EDITORIAL_EASE },
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              transition: { duration: 0.25, ease: EDITORIAL_EASE },
            }}
            className="mx-auto w-full max-w-5xl border border-[#FAF9F6]/12 bg-[#141414] text-[#FAF9F6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#FAF9F6]/10 px-6 py-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880]">
                  Cinema Preview · {film.couple}
                </p>
                <h3 className="mt-0.5 font-serif text-2xl font-light text-[#FAF9F6]">
                  {film.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close film preview"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF9F6]/20 text-[#FAF9F6] transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Widescreen Animated Cinema Reel Stage */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.9 } }}
                  exit={{ opacity: 0, transition: { duration: 0.6 } }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeChapter.image}
                    alt={activeChapter.title}
                    className={`h-full w-full object-cover ${
                      isPlaying ? 'animate-ken-burns' : ''
                    }`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Letterbox dark scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/35" />

              {/* Top-left subtle cinema indicator */}
              <div className="absolute left-6 top-5 flex items-center gap-2.5 text-[10px] tracking-[0.28em] uppercase text-[#FAF9F6]/80">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isPlaying ? 'bg-[#C5A880] animate-pulse' : 'bg-[#FAF9F6]/40'
                  }`}
                />
                <span>
                  Reel · {activeChapter.time} — {activeChapter.title}
                </span>
              </div>

              {/* Overlaid subtitle poetry */}
              <div className="absolute inset-x-0 bottom-8 px-6 text-center md:px-16">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeChapter.subtitle}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.65, ease: EDITORIAL_EASE },
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                      transition: { duration: 0.3 },
                    }}
                    className="font-serif text-xl md:text-3xl italic font-light text-[#FAF9F6]"
                  >
                    {activeChapter.subtitle}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Progress Scrubber */}
            <div className="h-[2px] w-full bg-[#FAF9F6]/12">
              <div
                style={{ width: `${overallProgress}%` }}
                className="h-full bg-[#C5A880] transition-[width] duration-100 ease-linear"
              />
            </div>

            {/* Controls & Chapter Strip */}
            <div className="flex flex-col gap-5 px-6 py-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                  onClick={() => setIsPlaying((p) => !p)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF9F6]/30 text-[#FAF9F6] transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  aria-label={isMuted ? 'Unmute ambiance' : 'Mute ambiance'}
                  onClick={() => setIsMuted((m) => !m)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF9F6]/15 text-[#FAF9F6]/75 transition-colors hover:border-[#C5A880] hover:text-[#FAF9F6] cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>

                <div className="ml-1 text-[10px] tracking-[0.2em] text-[#FAF9F6]/60">
                  <p className="uppercase text-[#FAF9F6]/85">{film.format}</p>
                  <p className="mt-0.5 truncate max-w-[210px]">{film.music}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {film.chapters.map((chapter, idx) => (
                  <button
                    key={chapter.title}
                    type="button"
                    onClick={() => {
                      setChapterIndex(idx);
                      setProgress(0);
                    }}
                    className={`border px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      idx === chapterIndex
                        ? 'border-[#C5A880] bg-[#C5A880]/15 text-[#DFCBB0]'
                        : 'border-[#FAF9F6]/15 text-[#FAF9F6]/55 hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]'
                    }`}
                  >
                    {chapter.time} · {chapter.title}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
