import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, WEDDING_STORIES } from '../data/portfolio';
import type { WeddingCategory, WeddingStory } from '../types';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

interface PortfolioProps {
  onSelectStory: (story: WeddingStory) => void;
}

const EDITORIAL_SPANS = [
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-12',
];

const EDITORIAL_ASPECTS = [
  'aspect-[4/5]',
  'aspect-[16/10] lg:aspect-[16/11]',
  'aspect-[4/5]',
  'aspect-[4/5]',
  'aspect-[4/5]',
  'aspect-[16/10] lg:aspect-[21/9]',
];

export function Portfolio({ onSelectStory }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<WeddingCategory>('All');

  const filteredStories = useMemo(() => {
    if (activeCategory === 'All') return WEDDING_STORIES;
    return WEDDING_STORIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-[#F2EFE9] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0}
              className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
            >
              <span>02</span>
              <span className="h-px w-8 bg-[#C5A880]/70" />
              <span>Featured Weddings</span>
            </motion.p>

            <motion.h2
              id="portfolio-heading"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.1}
              className="mt-6 font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-light leading-[1.1] text-[#1C1C1C]"
            >
              Curated <em className="italic">Stories</em>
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
            An evolving archive of celebrations across lakeside villas, quiet
            French estates, and historic palaces. Select any story to step inside
            its gallery.
          </motion.p>
        </div>

        {/* Category Filter Tabs with Framer Motion layoutId underline */}
        <div
          role="tablist"
          aria-label="Filter wedding stories by category"
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-[#E5E0D8] pb-4 md:mt-16 md:gap-x-11"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-4 -mb-[17px] text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:text-[#1C1C1C] ${
                  isActive
                    ? 'text-[#1C1C1C] font-medium'
                    : 'text-[#6E6A66] hover:text-[#1C1C1C]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterUnderline"
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C5A880]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredStories.map((story, idx) => {
              const isAll = activeCategory === 'All';
              const colSpan = isAll
                ? EDITORIAL_SPANS[idx % EDITORIAL_SPANS.length]
                : filteredStories.length === 1
                ? 'lg:col-span-8 lg:col-start-3'
                : 'lg:col-span-6';
              const aspectClass = isAll
                ? EDITORIAL_ASPECTS[idx % EDITORIAL_ASPECTS.length]
                : 'aspect-[4/3]';

              return (
                <motion.article
                  key={story.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.7,
                      delay: idx * 0.05,
                      ease: EDITORIAL_EASE,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.97,
                    transition: { duration: 0.3, ease: EDITORIAL_EASE },
                  }}
                  className={`${colSpan} group`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F2EFE9]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#E5E0D8] ${aspectClass}`}
                    >
                      <img
                        src={story.coverImage}
                        alt={`${story.couple} wedding in ${story.location}`}
                        className="h-full w-full object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        loading="lazy"
                      />

                      {/* Subtle deepening vignette on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-[#141414]/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                      {/* Category pill */}
                      <span className="absolute left-5 top-5 text-[9px] tracking-[0.28em] uppercase text-[#FAF9F6]/90">
                        {story.category}
                      </span>

                      {/* Slide-up couple name & location overlay */}
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                        <div className="translate-y-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                          <h3 className="font-serif text-3xl md:text-[34px] font-light leading-tight text-[#FAF9F6]">
                            {story.couple}
                          </h3>
                          <p className="mt-1.5 text-[11px] tracking-[0.22em] uppercase text-[#FAF9F6]/80">
                            {story.venue} · {story.location}
                          </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 translate-y-3 items-center justify-center rounded-full border border-[#FAF9F6]/50 text-[#FAF9F6] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:border-[#C5A880] group-hover:bg-[#C5A880]/20 group-hover:opacity-100">
                          <ArrowUpRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>

                    {/* Minimal printed caption below frame */}
                    <div className="mt-4 flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 text-[11px] text-[#6E6A66]">
                      <span className="tracking-[0.2em] uppercase">
                        {story.date}
                      </span>
                      <span className="tracking-[0.2em] uppercase transition-colors group-hover:text-[#1C1C1C]">
                        View Gallery ({story.gallery.length})
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
