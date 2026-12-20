import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studio';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { EDITORIAL_EASE } from '../hooks/useMotionConfig';

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  onNavigate: (href: string) => void;
}

export function Navbar({ menuOpen, setMenuOpen, onNavigate }: NavbarProps) {
  const { isScrolled } = useScrollPosition(60);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  const isSolid = isScrolled || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isSolid
            ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E5E0D8] py-4 text-[#1C1C1C]'
            : 'bg-transparent border-b border-transparent py-6 text-[#FAF9F6]'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16"
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center border text-xs font-serif tracking-[0.14em] pl-[0.14em] transition-colors duration-500 ${
                isSolid
                  ? 'border-[#C5A880] text-[#1C1C1C]'
                  : 'border-[#FAF9F6]/60 text-[#FAF9F6] group-hover:border-[#C5A880]'
              }`}
            >
              {STUDIO_CONFIG.monogram}
            </span>
            <span className="font-serif text-lg md:text-[21px] font-light tracking-[0.2em] uppercase">
              {STUDIO_CONFIG.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-11">
            {NAV_LINKS.map((link) => {
              const isInquire = link.label === 'Inquire';
              return (
                <li key={link.href}>
                  {isInquire ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`group inline-flex items-center gap-1.5 border px-5 py-2 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-400 ${
                        isSolid
                          ? 'border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6]'
                          : 'border-[#FAF9F6]/65 text-[#FAF9F6] hover:border-[#C5A880] hover:bg-[#C5A880]/15'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`editorial-link text-[11px] font-normal tracking-[0.22em] uppercase transition-opacity duration-300 hover:opacity-75 ${
                        isSolid ? 'text-[#1C1C1C]' : 'text-[#FAF9F6]'
                      }`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-50 flex h-10 w-10 flex-col items-end justify-center gap-1.5 md:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]"
          >
            <span
              className={`block h-[1px] transition-all duration-400 ${
                isSolid ? 'bg-[#1C1C1C]' : 'bg-[#FAF9F6]'
              } ${menuOpen ? 'w-6 translate-y-[3.5px] rotate-45' : 'w-6'}`}
            />
            <span
              className={`block h-[1px] transition-all duration-400 ${
                isSolid ? 'bg-[#1C1C1C]' : 'bg-[#FAF9F6]'
              } ${menuOpen ? 'w-6 -translate-y-[3.5px] -rotate-45' : 'w-4'}`}
            />
          </button>
        </nav>
      </header>

      {/* Full-Screen Animated Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{
              opacity: 1,
              clipPath: 'inset(0 0 0% 0)',
              transition: { duration: 0.65, ease: EDITORIAL_EASE },
            }}
            exit={{
              opacity: 0,
              clipPath: 'inset(0 0 100% 0)',
              transition: { duration: 0.45, ease: EDITORIAL_EASE },
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#FAF9F6] px-8 pb-12 pt-32 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{
                      y: '0%',
                      opacity: 1,
                      transition: {
                        duration: 0.65,
                        delay: 0.12 + idx * 0.06,
                        ease: EDITORIAL_EASE,
                      },
                    }}
                    className="flex items-baseline justify-between py-5 font-serif text-4xl font-light text-[#1C1C1C] transition-colors hover:text-[#C5A880]"
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-[10px] tracking-[0.26em] text-[#6E6A66]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: 0.42, ease: EDITORIAL_EASE },
              }}
              className="space-y-3 text-xs text-[#6E6A66]"
            >
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#C5A880]">
                {STUDIO_CONFIG.city} · {STUDIO_CONFIG.region}
              </p>
              <p>{STUDIO_CONFIG.email}</p>
              <p>{STUDIO_CONFIG.phone}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
