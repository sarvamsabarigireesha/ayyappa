import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[#F2EFE9] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-6">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            custom={0}
            className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
          >
            <span>05</span>
            <span className="h-px w-8 bg-[#C5A880]/70" />
            <span id="testimonials-heading">Client Love</span>
          </motion.p>

          <span className="text-[11px] tracking-[0.28em] text-[#6E6A66]">
            {String(activeIndex + 1).padStart(2, '0')} —{' '}
            {String(total).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Couple Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px] overflow-hidden bg-[#E5E0D8] aspect-[4/5]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={`${current.couple} portrait`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.85, ease: EDITORIAL_EASE },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.4, ease: EDITORIAL_EASE },
                  }}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Quote Content */}
          <div className="lg:col-span-7">
            <span className="font-serif text-7xl leading-none text-[#C5A880]/60 select-none">
              “
            </span>

            <div className="min-h-[200px] md:min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: EDITORIAL_EASE },
                  }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    transition: { duration: 0.35, ease: EDITORIAL_EASE },
                  }}
                >
                  <blockquote className="-mt-4 font-serif text-[clamp(1.65rem,2.9vw,2.55rem)] italic font-light leading-[1.35] text-[#1C1C1C]">
                    {current.quote}
                  </blockquote>

                  <div className="mt-10 flex items-center gap-4">
                    <span className="h-px w-10 bg-[#C5A880]" />
                    <div>
                      <p className="text-[12px] font-medium tracking-[0.22em] uppercase text-[#1C1C1C]">
                        {current.couple}
                      </p>
                      <p className="mt-1 text-[11px] tracking-[0.18em] uppercase text-[#6E6A66]">
                        {current.venue} · {current.location} · {current.year}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimalist Controls */}
            <div className="mt-12 flex items-center gap-4 border-t border-[#E5E0D8] pt-8">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={goPrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1C1C]/25 text-[#1C1C1C] transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={goNext}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1C1C]/25 text-[#1C1C1C] transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
              </button>

              <div className="ml-4 flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View quote from ${item.couple}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-[2px] transition-all duration-500 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-10 bg-[#C5A880]'
                        : 'w-4 bg-[#D2CBC0] hover:bg-[#1C1C1C]/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
