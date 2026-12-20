import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { WEDDING_FILMS } from '../data/films';
import type { WeddingFilm } from '../types';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

interface FilmsProps {
  onSelectFilm: (film: WeddingFilm) => void;
}

export function Films({ onSelectFilm }: FilmsProps) {
  const [leadFilm, ...secondaryFilms] = WEDDING_FILMS;

  return (
    <section
      id="films"
      aria-labelledby="films-heading"
      className="relative bg-[#141414] cinema-grain py-24 text-[#FAF9F6] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0}
              className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
            >
              <span>03</span>
              <span className="h-px w-8 bg-[#C5A880]/70" />
              <span>Cinema Showcase</span>
            </motion.p>

            <motion.h2
              id="films-heading"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.1}
              className="mt-6 font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-light leading-[1.1] text-[#FAF9F6]"
            >
              Signature Wedding <em className="italic text-[#DFCBB0]">Films</em>
            </motion.h2>
          </div>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            custom={0.2}
            className="max-w-sm text-[14px] font-light leading-relaxed text-[#FAF9F6]/65"
          >
            Shot on 4K cinema glass and hand-selected Super 8mm film strips—scored
            with ambient audio, vows, and live instrumentation.
          </motion.p>
        </div>

        {/* Lead Widescreen Feature Film */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
          className="mt-14 md:mt-16"
        >
          <button
            type="button"
            onClick={() => onSelectFilm(leadFilm)}
            className="group relative block w-full overflow-hidden bg-[#1D1D1C] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]"
          >
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
              <img
                src={leadFilm.poster}
                alt={`${leadFilm.couple} wedding film — ${leadFilm.title}`}
                className="h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/88 via-[#141414]/30 to-[#141414]/20 transition-opacity duration-500 group-hover:opacity-95" />

              {/* Top metadata */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 md:p-9">
                <span className="border border-[#FAF9F6]/30 bg-[#141414]/40 px-3.5 py-1.5 text-[9px] tracking-[0.28em] uppercase text-[#FAF9F6] backdrop-blur-sm">
                  Featured Film · {leadFilm.format}
                </span>
                <span className="text-[11px] tracking-[0.24em] text-[#FAF9F6]/80">
                  {leadFilm.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-full border border-[#FAF9F6]/65 bg-[#141414]/35 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:border-[#C5A880] group-hover:bg-[#C5A880]/20">
                  <Play className="ml-1 h-6 w-6 md:h-7 md:w-7 text-[#FAF9F6] transition-colors group-hover:text-[#DFCBB0]" strokeWidth={1.3} />
                </div>
              </div>

              {/* Bottom Title & Synopsis */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 md:flex-row md:items-end md:justify-between md:p-10">
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880]">
                    {leadFilm.couple} · {leadFilm.location}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl md:text-5xl font-light text-[#FAF9F6]">
                    {leadFilm.title}
                  </h3>
                </div>
                <p className="max-w-sm text-xs md:text-[13px] font-light leading-relaxed text-[#FAF9F6]/75">
                  {leadFilm.synopsis}
                </p>
              </div>
            </div>
          </button>
        </motion.article>

        {/* Secondary Widescreen Film Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
          {secondaryFilms.map((film, idx) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.85, delay: idx * 0.12, ease: EDITORIAL_EASE }}
            >
              <button
                type="button"
                onClick={() => onSelectFilm(film)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1D1D1C]">
                  <img
                    src={film.poster}
                    alt={`${film.couple} — ${film.title}`}
                    className="h-full w-full object-cover object-center transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#141414]/35 transition-colors duration-500 group-hover:bg-[#141414]/50" />

                  <div className="absolute right-5 top-5 text-[10px] tracking-[0.26em] text-[#FAF9F6]/85">
                    {film.duration}
                  </div>

                  {/* Custom Hover Play Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FAF9F6]/60 bg-[#141414]/35 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:border-[#C5A880] group-hover:bg-[#C5A880]/20">
                      <Play className="ml-0.5 h-5 w-5 text-[#FAF9F6]" strokeWidth={1.3} />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#2B2A28] pb-5">
                  <div>
                    <p className="text-[10px] tracking-[0.26em] uppercase text-[#C5A880]">
                      {film.couple}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl md:text-3xl font-light text-[#FAF9F6] transition-colors group-hover:text-[#DFCBB0]">
                      {film.title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#FAF9F6]/60">
                      {film.location}
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#FAF9F6]/45">
                      {film.format}
                    </p>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
