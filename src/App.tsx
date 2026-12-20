import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Portfolio } from './components/Portfolio';
import { LightboxModal } from './components/LightboxModal';
import { Films } from './components/Films';
import { FilmModal } from './components/FilmModal';
import { Experience } from './components/Experience';
import { Journal } from './components/Journal';
import { Testimonials } from './components/Testimonials';
import { InquiryForm } from './components/InquiryForm';
import { Footer } from './components/Footer';
import { useLenis } from './hooks/useLenis';
import type { WeddingFilm, WeddingStory } from './types';

export function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<WeddingStory | null>(null);
  const [activeFilm, setActiveFilm] = useState<WeddingFilm | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('The Signature Weekend');

  const overlayActive =
    preloaderVisible || menuOpen || Boolean(activeStory) || Boolean(activeFilm) || journalOpen;

  const { scrollTo } = useLenis({ disabled: overlayActive });

  const handleNavigate = useCallback(
    (href: string) => {
      if (href === '#top') {
        scrollTo(0, 0);
      } else {
        scrollTo(href, -68);
      }
    },
    [scrollTo]
  );

  const handleSelectPackage = useCallback(
    (packageName: string) => {
      setSelectedPackage(packageName);
      scrollTo('#inquire', -68);
    },
    [scrollTo]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1C]">
        <Preloader
          visible={preloaderVisible}
          onComplete={() => setPreloaderVisible(false)}
        />

        <Navbar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onNavigate={handleNavigate}
        />

        <main>
          <Hero
            ready={!preloaderVisible}
            onExplore={() => handleNavigate('#portfolio')}
            onInquire={() => handleNavigate('#inquire')}
          />

          <Philosophy />

          <Portfolio onSelectStory={setActiveStory} />

          <Films onSelectFilm={setActiveFilm} />

          <Experience onSelectPackage={handleSelectPackage} />

          <Testimonials />

          <Journal onModalToggle={setJournalOpen} />

          <InquiryForm selectedPackage={selectedPackage} />
        </main>

        <Footer onNavigate={handleNavigate} />

        {/* Interactive Modals */}
        <LightboxModal
          story={activeStory}
          onClose={() => setActiveStory(null)}
        />

        <FilmModal film={activeFilm} onClose={() => setActiveFilm(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
