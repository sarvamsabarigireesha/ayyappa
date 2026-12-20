import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { EXPERIENCE_PACKAGES } from '../data/experience';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

interface ExperienceProps {
  onSelectPackage: (packageName: string) => void;
}

export function Experience({ onSelectPackage }: ExperienceProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#FAF9F6] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            custom={0}
            className="inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
          >
            <span className="h-px w-8 bg-[#C5A880]/70" />
            <span>04 · The Experience</span>
            <span className="h-px w-8 bg-[#C5A880]/70" />
          </motion.p>

          <motion.h2
            id="experience-heading"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            custom={0.1}
            className="mt-6 font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-light leading-[1.12] text-[#1C1C1C]"
          >
            Collections &amp; <em className="italic">Investment</em>
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            custom={0.2}
            className="mt-5 text-[14px] md:text-[15px] font-light leading-relaxed text-[#6E6A66]"
          >
            Each commission is thoughtfully bespoke—structured around calm
            direction, heirloom craftsmanship, and enduring visual storytelling.
          </motion.p>
        </div>

        {/* 3-Tier Luxury Brochure Layout */}
        <div className="mt-16 grid grid-cols-1 border border-[#E5E0D8] lg:grid-cols-3">
          {EXPERIENCE_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: EDITORIAL_EASE }}
              className={`relative flex flex-col justify-between p-8 md:p-11 lg:p-12 ${
                idx < 2 ? 'border-b lg:border-b-0 lg:border-r border-[#E5E0D8]' : ''
              } ${pkg.recommended ? 'bg-[#F2EFE9]' : 'bg-[#FAF9F6]'}`}
            >
              {pkg.recommended && (
                <div className="absolute inset-x-0 top-0 h-[2px] bg-[#C5A880]" />
              )}

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-light text-[#C5A880]">
                    {pkg.numeral}
                  </span>
                  {pkg.recommended ? (
                    <span className="text-[9px] font-medium tracking-[0.28em] uppercase text-[#C5A880]">
                      Most Commissioned
                    </span>
                  ) : (
                    <span className="text-[9px] tracking-[0.26em] uppercase text-[#6E6A66]">
                      {pkg.duration}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 font-serif text-3xl md:text-[34px] font-light leading-tight text-[#1C1C1C]">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-xs font-light italic font-serif text-lg text-[#6E6A66]">
                  {pkg.tagline}
                </p>

                <div className="my-7 flex items-baseline justify-between border-y border-[#E5E0D8] py-5">
                  <span className="font-serif text-2xl md:text-[28px] font-normal text-[#1C1C1C]">
                    {pkg.investment}
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#6E6A66]">
                    {pkg.duration}
                  </span>
                </div>

                <p className="text-[13.5px] font-light leading-[1.8] text-[#6E6A66]">
                  {pkg.description}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {pkg.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[13px] font-light leading-relaxed text-[#1C1C1C]/90"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A880]"
                        strokeWidth={1.7}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E5E0D8]">
                <p className="mb-6 text-[11px] font-light italic leading-relaxed text-[#6E6A66]">
                  {pkg.note}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`group flex w-full items-center justify-between border px-6 py-4 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-400 cursor-pointer ${
                    pkg.recommended
                      ? 'border-[#1C1C1C] bg-[#1C1C1C] text-[#FAF9F6] hover:border-[#C5A880] hover:bg-[#C5A880] hover:text-[#1C1C1C]'
                      : 'border-[#1C1C1C]/35 text-[#1C1C1C] hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6]'
                  }`}
                >
                  <span>Inquire for Availability</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
