import { ArrowUp, Instagram } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/instagram';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studio';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#141414] text-[#FAF9F6]">
      {/* Horizontal Instagram Preview Strip (6 curated square thumbnails) */}
      <div className="border-b border-[#2B2A28]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-12 lg:px-16">
          <div className="flex items-center gap-3">
            <Instagram className="h-4 w-4 text-[#C5A880]" strokeWidth={1.5} />
            <span className="text-[11px] tracking-[0.26em] uppercase text-[#FAF9F6]/85">
              Journal in Motion · {STUDIO_CONFIG.instagramHandle}
            </span>
          </div>
          <a
            href={STUDIO_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[10px] tracking-[0.26em] uppercase text-[#C5A880]"
          >
            Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${post.location} photograph on Instagram`}
              className="group relative aspect-square overflow-hidden bg-[#1D1D1C]"
            >
              <img
                src={post.image}
                alt={post.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#141414]/60 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <Instagram className="h-5 w-5 text-[#FAF9F6]" strokeWidth={1.4} />
                <span className="mt-2 text-[9px] tracking-[0.26em] uppercase text-[#DFCBB0]">
                  {post.location}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center border border-[#C5A880]/70 font-serif text-sm tracking-[0.14em] pl-[0.14em] text-[#FAF9F6]">
                {STUDIO_CONFIG.monogram}
              </span>
              <span className="font-serif text-2xl font-light tracking-[0.2em] uppercase">
                {STUDIO_CONFIG.name}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] font-light leading-[1.8] text-[#FAF9F6]/60">
              {STUDIO_CONFIG.tagline}. Documenting heirloom celebrations with
              quiet precision across {STUDIO_CONFIG.city} and destinations
              worldwide.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880]">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="editorial-link text-xs font-light tracking-[0.14em] text-[#FAF9F6]/70 transition-colors hover:text-[#FAF9F6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880]">
              Studio Contact
            </p>
            <div className="mt-5 space-y-2.5 text-[13px] font-light text-[#FAF9F6]/70">
              <p>{STUDIO_CONFIG.address}</p>
              <p>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </p>
              <p>{STUDIO_CONFIG.phone}</p>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col items-start md:items-end justify-between gap-6">
            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880] md:text-right">
                Social
              </p>
              <div className="mt-5 flex flex-col gap-3 md:items-end text-xs font-light tracking-[0.14em] text-[#FAF9F6]/70">
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={STUDIO_CONFIG.vimeoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Vimeo
                </a>
                <a
                  href={STUDIO_CONFIG.pinterestUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Pinterest
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('#top')}
              aria-label="Back to top"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F6]/20 text-[#FAF9F6]/80 transition-colors hover:border-[#C5A880] hover:text-[#C5A880] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.4} />
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#2B2A28] pt-8 text-[10px] tracking-[0.22em] uppercase text-[#FAF9F6]/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.name}. All rights
            reserved.
          </p>
          <p>
            {STUDIO_CONFIG.city} · {STUDIO_CONFIG.region}
          </p>
        </div>
      </div>
    </footer>
  );
}
