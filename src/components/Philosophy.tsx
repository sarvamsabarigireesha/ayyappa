import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { STUDIO_CONFIG } from '../data/studio';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

export function Philosophy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const primaryY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [36, -36]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-28, 48]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative bg-[#FAF9F6] py-24 md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Poetic Editorial Statement */}
          <div className="lg:col-span-5">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0}
              className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
            >
              <span>01</span>
              <span className="h-px w-8 bg-[#C5A880]/70" />
              <span>Our Philosophy</span>
            </motion.p>

            <motion.h2
              id="philosophy-heading"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.1}
              className="mt-7 font-serif text-[clamp(2.25rem,3.9vw,3.6rem)] font-light leading-[1.14] text-[#1C1C1C]"
            >
              We photograph the <em className="italic">poetry</em> between
              the grand gestures.
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
              style={{ transformOrigin: 'left center' }}
              className="my-8 h-px w-16 bg-[#C5A880]"
            />

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.22}
              className="text-[15px] font-light leading-[1.85] text-[#6E6A66]"
            >
              Rooted in fine-art editorial composition and quiet documentary
              intuition, {STUDIO_CONFIG.name} approaches every celebration as an
              unrepeatable heirloom. We look for morning stillness, stolen glances
              under stone colonnades, and the gentle cadence of natural light.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.32}
              className="mt-5 text-[15px] font-light leading-[1.85] text-[#6E6A66]"
            >
              To preserve our devotion to craft, we accept a deliberately limited
              calendar of fourteen weddings each year—working intimately with
              couples and planners across Italy, France, and worldwide.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.4}
              className="mt-10 flex items-center gap-6 border-t border-[#E5E0D8] pt-7"
            >
              <div>
                <p className="font-serif text-xl italic text-[#1C1C1C]">
                  Elena Marchetti &amp; Julien Moreau
                </p>
                <p className="mt-1 text-[10px] tracking-[0.26em] uppercase text-[#6E6A66]">
                  Creative Directors · {STUDIO_CONFIG.city}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Overlapping Parallax Portraits */}
          <div className="relative lg:col-span-7 lg:pl-12">
            <div className="relative mx-auto max-w-[660px] pb-16 sm:pb-24">
              {/* Primary Tall Portrait */}
              <motion.div
                style={{ y: primaryY }}
                className="ml-auto w-[84%] sm:w-[76%] overflow-hidden bg-[#F2EFE9]"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 1.06 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
                  className="aspect-[4/5] w-full overflow-hidden"
                >
                  <img
                    src={STUDIO_CONFIG.philosophyImages.primary}
                    alt="Editorial bride and groom portrait beneath a sheer cathedral veil by the sea"
                    className="h-full w-full object-cover object-top transition-transform duration-1000 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>

              {/* Secondary Overlapping Detail Portrait */}
              <motion.div
                style={{ y: secondaryY }}
                className="absolute bottom-0 left-0 w-[46%] sm:w-[44%] border-[6px] border-[#FAF9F6] bg-[#F2EFE9] shadow-[0_24px_60px_-28px_rgba(28,28,28,0.28)]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 1.0, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="aspect-[3/4] w-full overflow-hidden"
                >
                  <img
                    src={STUDIO_CONFIG.philosophyImages.secondary}
                    alt="Heirloom gold wedding bands resting on natural alabaster linen"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>

              {/* Subtle Editorial Vertical Caption */}
              <span className="hidden sm:block absolute right-0 top-12 origin-right -rotate-90 text-[9px] tracking-[0.34em] uppercase text-[#6E6A66]">
                Medium Format &amp; 35mm Analog
              </span>
            </div>
          </div>
        </div>

        {/* As Featured In Editorial Press Bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpVariants}
          custom={0.15}
          className="mt-20 border-y border-[#E5E0D8] py-8 md:mt-28 md:py-10"
        >
          <p className="mb-6 text-center text-[10px] tracking-[0.32em] uppercase text-[#6E6A66]">
            As Seen &amp; Featured In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 md:gap-x-16">
            {STUDIO_CONFIG.pressFeatures.map((pub) => (
              <span
                key={pub}
                className="font-serif text-lg md:text-xl font-light tracking-[0.18em] text-[#1C1C1C]/75 transition-colors hover:text-[#1C1C1C]"
              >
                {pub}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
