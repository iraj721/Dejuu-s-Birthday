import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import CinematicOpening from './components/CinematicOpening';
import UniverseNavbar from './components/UniverseNavbar';
import UniverseHub from './components/UniverseHub';
import OurBeginning from './components/OurBeginning';
import MemoryMuseum from './components/MemoryMuseum';
import KhadeejaMuseum from './components/KhadeejaMuseum';
import InvestigationDept from './components/InvestigationDept';
import OurFuture from './components/OurFuture';
import HeartLetter from './components/HeartLetter';
import HundredReasons from './components/HundredReasons';
import WishJar from './components/WishJar';
import BirthdayCertificate from './components/BirthdayCertificate';
import GiftAndFinale from './components/GiftAndFinale';
import NotFound from './components/NotFound';
import { SITE_CONFIG, UNIVERSE_DESTINATIONS } from './data/content';
import { storage } from './utils/storage';
import { soundEngine } from './utils/sound';

function BirthdayUniverseExperience() {
  const [loading, setLoading] = useState(true);
  // Password portal skipped — opens straight into the Cinematic Birthday Opening
  const [stage, setStage] = useState('opening');
  const [soundOn, setSoundOn] = useState(false);

  const [visitedSections, setVisitedSections] = useState(() => storage.getVisitedSections());
  const [activeSection, setActiveSection] = useState('beginning');
  const [openedReasons, setOpenedReasons] = useState(() => storage.getOpenedReasons());
  const [revealedWishes, setRevealedWishes] = useState(() => storage.getRevealedWishes());
  const [openedFiles, setOpenedFiles] = useState(() => storage.getOpenedFiles());
  const [giftOpened, setGiftOpened] = useState(() => storage.getGiftOpened());
  const [customPhotos, setCustomPhotos] = useState(() => storage.getCustomPhotos());

  // Brief elegant preloader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Track visited sections while scrolling through the main universe
  useEffect(() => {
    if (stage !== 'universe') return;

    const sectionIds = UNIVERSE_DESTINATIONS.map((d) => d.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            setVisitedSections((prev) => {
              if (prev.includes(id)) return prev;
              const updated = [...prev, id];
              storage.setVisitedSections(updated);
              return updated;
            });
          }
        });
      },
      { threshold: 0.18 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [stage]);

  // Overall progress calculation across sections + interactive keepsakes
  const overallPercent = useMemo(() => {
    const sectionScore = (visitedSections.length / UNIVERSE_DESTINATIONS.length) * 65;
    const reasonScore = (Math.min(openedReasons.length, 100) / 100) * 15;
    const wishScore = (Math.min(revealedWishes.length, 12) / 12) * 15;
    const giftScore = giftOpened ? 5 : 0;
    return Math.min(100, Math.round(sectionScore + reasonScore + wishScore + giftScore));
  }, [visitedSections.length, openedReasons.length, revealedWishes.length, giftOpened]);

  const handleEnterUniverse = () => {
    soundEngine.playChime();
    setStage('universe');
    window.scrollTo({ top: 0 });
  };

  const handleReplayOpening = () => {
    setStage('opening');
    window.scrollTo({ top: 0 });
  };

  const handleToggleSound = () => {
    const nextState = soundEngine.toggle(SITE_CONFIG.optionalAudioPath);
    setSoundOn(nextState);
  };

  const handleOpenReason = (id) => {
    soundEngine.playChime();
    setOpenedReasons((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      storage.setOpenedReasons(updated);
      return updated;
    });
  };

  const handleOpenAllBatch = (ids) => {
    soundEngine.playChime();
    setOpenedReasons((prev) => {
      const set = new Set([...prev, ...ids]);
      const updated = Array.from(set);
      storage.setOpenedReasons(updated);
      return updated;
    });
  };

  const handleRevealWish = (id) => {
    soundEngine.playChime();
    setRevealedWishes((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      storage.setRevealedWishes(updated);
      return updated;
    });
  };

  const handleToggleFile = (id) => {
    soundEngine.playChime();
    setOpenedFiles((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      storage.setOpenedFiles(updated);
      return updated;
    });
  };

  const handleOpenGift = () => {
    if (!giftOpened) {
      setGiftOpened(true);
      storage.setGiftOpened(true);
    }
  };

  const handleSaveCustomPhoto = (memoryId, dataUrl) => {
    setCustomPhotos((prev) => {
      const updated = { ...prev, [memoryId]: dataUrl };
      storage.setCustomPhotos(updated);
      return updated;
    });
  };

  const handleResetCustomPhoto = (memoryId) => {
    setCustomPhotos((prev) => {
      const updated = { ...prev };
      delete updated[memoryId];
      storage.setCustomPhotos(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#24132F] text-[#FFF8F2]">
      <CustomCursor />
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

      {stage === 'opening' && <CinematicOpening onEnterUniverse={handleEnterUniverse} />}

      {stage === 'universe' && (
        <>
          <UniverseNavbar
            visitedSections={visitedSections}
            overallPercent={overallPercent}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            onReplayOpening={handleReplayOpening}
            activeSection={activeSection}
          />
          <main>
            <UniverseHub
              visitedSections={visitedSections}
              overallPercent={overallPercent}
              openedReasonsCount={openedReasons.length}
              revealedWishesCount={revealedWishes.length}
            />
            <OurBeginning />
            <MemoryMuseum
              customPhotos={customPhotos}
              onSaveCustomPhoto={handleSaveCustomPhoto}
              onResetCustomPhoto={handleResetCustomPhoto}
            />
            <KhadeejaMuseum />
            <InvestigationDept openedFiles={openedFiles} onToggleFile={handleToggleFile} />
            <OurFuture />
            <HeartLetter />
            <HundredReasons
              openedReasons={openedReasons}
              onOpenReason={handleOpenReason}
              onOpenAllBatch={handleOpenAllBatch}
            />
            <WishJar revealedWishes={revealedWishes} onRevealWish={handleRevealWish} />
            <BirthdayCertificate />
            <GiftAndFinale giftOpened={giftOpened} onOpenGift={handleOpenGift} />
          </main>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<BirthdayUniverseExperience />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
