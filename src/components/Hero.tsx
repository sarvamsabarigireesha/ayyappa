import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studio';
import { EDITORIAL_EASE, maskRevealVariants } from '../hooks/useMotionConfig';

interface HeroProps {
  ready: boolean;
  onExplore: () => void;
  onInquire: () => void;
}

export function Hero({ ready, onExplore, onInquire }: HeroProps) {
  const animState = ready ? 'visible' : 'hidden';

  return (
    <section
      id="top"
      aria-label="Hero showcase"
      className="relative flex h-[100svh] min-h-[680px] w-full items-center justify-center overflow-hidden bg-[#141414]"
    >
      {/* Full-bleed background photograph with continuous slow Ken Burns zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={STUDIO_CONFIG.heroImage}
          alt="Romantic bride and groom embracing in warm golden sunlight"
          className="h-full w-full object-cover object-[center_32%] animate-ken-burns"
          fetchPriority="high"
        />
        {/* Dual editorial scrims for immaculate typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/55 via-[#141414]/25 to-[#141414]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/40 via-transparent to-[#141414]/25" />
      </div>

      {/* Central Editorial Headline Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            ready
              ? { opacity: 1, y: 0, transition: { duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE } }
              : { opacity: 0, y: 12 }
          }
          className="mb-7 flex items-center gap-4 text-[10px] md:text-[11px] font-normal tracking-[0.34em] uppercase text-[#FAF9F6]/85"
        >
          <span className="h-px w-8 bg-[#C5A880]" />
          <span>{STUDIO_CONFIG.city}</span>
          <span className="h-px w-8 bg-[#C5A880]" />
        </motion.div>

        <h1 className="font-serif text-[clamp(2.85rem,7.2vw,6.4rem)] font-light leading-[1.03] tracking-[-0.015em] text-[#FAF9F6]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              custom={0.18}
              initial="hidden"
              animate={animState}
              variants={maskRevealVariants}
            >
              Timeless Stories of Love,
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="block italic font-light text-[#F4ECE0]"
              custom={0.34}
              initial="hidden"
              animate={animState}
              variants={maskRevealVariants}
            >
              Captured in Light
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={
            ready
              ? { opacity: 1, y: 0, transition: { duration: 0.85, delay: 0.56, ease: EDITORIAL_EASE } }
              : { opacity: 0, y: 16 }
          }
          className="mt-7 max-w-lg text-[13px] md:text-[14px] font-light leading-relaxed tracking-[0.04em] text-[#FAF9F6]/85"
        >
          {STUDIO_CONFIG.tagline} — crafting heirloom still imagery and poetic
          cinema for celebrations across Europe, India, and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={
            ready
              ? { opacity: 1, y: 0, transition: { duration: 0.85, delay: 0.72, ease: EDITORIAL_EASE } }
              : { opacity: 0, y: 16 }
          }
          className="mt-10 flex flex-wrap items-center justify-center gap-8"
        >
          <button
            type="button"
            onClick={onExplore}
            className="editorial-link text-[11px] font-medium tracking-[0.26em] uppercase text-[#FAF9F6] cursor-pointer"
          >
            <span>Explore Portfolio</span>
            <ArrowDownRight className="h-3.5 w-3.5 text-[#C5A880]" />
          </button>

          <button
            type="button"
            onClick={onInquire}
            className="border border-[#FAF9F6]/50 px-6 py-3 text-[11px] font-normal tracking-[0.24em] uppercase text-[#FAF9F6] transition-all duration-400 hover:border-[#C5A880] hover:bg-[#C5A880]/20 cursor-pointer"
          >
            Inquire for Dates
          </button>
        </motion.div>
      </div>

      {/* Bottom editorial metadata bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-8 md:px-12 lg:px-16">
        <p className="hidden sm:block text-[10px] tracking-[0.28em] uppercase text-[#FAF9F6]/70">
          Est. {STUDIO_CONFIG.founded} · {STUDIO_CONFIG.region}
        </p>

        {/* Scroll Indicator */}
        <div className="mx-auto sm:mx-0 flex flex-col items-center gap-2.5">
          <span className="text-[9px] tracking-[0.32em] uppercase text-[#FAF9F6]/75">
            Scroll
          </span>
          <div className="relative h-12 w-px overflow-hidden bg-[#FAF9F6]/25">
            <span className="absolute inset-0 w-full bg-[#C5A880] animate-scroll-line" />
          </div>
        </div>

        <p className="hidden sm:block text-[10px] tracking-[0.28em] uppercase text-[#FAF9F6]/70">
          {STUDIO_CONFIG.seasonAvailability}
        </p>
      </div>
    </section>
  );
}
