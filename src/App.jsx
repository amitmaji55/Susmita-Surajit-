import React, { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from './data/weddingData';
import { preloadAllAssets } from './utils/svgPreloader';
import OpeningGate from './components/OpeningGate';
import PetalShower from './components/PetalShower';
import HeroSection from './components/HeroSection';
import ShubhodrishtiSection from './components/ShubhodrishtiSection';
import SaveDateSection from './components/SaveDateSection';
import FestivitiesSection from './components/FestivitiesSection';
import StorySection from './components/StorySection';
import BoubhatSection from './components/BoubhatSection';
import LocationSection from './components/LocationSection';
import ClosingSection from './components/ClosingSection';
import MusicModal from './components/MusicModal';
import FlowerBloomLayer from './components/FlowerBloomLayer';

export default function App() {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [assets, setAssets] = useState({});
  const [availablePhotos, setAvailablePhotos] = useState({});
  const [gateDone, setGateDone] = useState(false);
  const [petalsActive, setPetalsActive] = useState(false);
  const [scrollBurst, setScrollBurst] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playTriggerCount, setPlayTriggerCount] = useState(0);
  const [embedError, setEmbedError] = useState(false);
  const [jhumarAngle, setJhumarAngle] = useState(0);

  const shubhoRef = useRef(null);
  const lastScrollY = useRef(0);
  const decayTimer = useRef(null);

  useEffect(() => {
    let cancelled = false;
    preloadAllAssets(WEDDING_DATA.storyPhotos, (pct) => {
      if (!cancelled) setProgress(pct);
    }).then((result) => {
      if (!cancelled) {
        setAssets(result.assets);
        setAvailablePhotos(result.availablePhotos);
        setReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Swing top hanging jhumars gently on scroll using GPU transform only
  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const delta = y - lastScrollY.current;
        lastScrollY.current = y;
        const clamped = Math.max(-7, Math.min(7, delta * 0.28));
        setJhumarAngle(clamped);

        clearTimeout(decayTimer.current);
        decayTimer.current = setTimeout(() => setJhumarAngle(0), 180);
        rafId = null;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(decayTimer.current);
    };
  }, []);

  const triggerOpeningMusic = useCallback(() => {
    setPlayTriggerCount((c) => c + 1);
  }, []);

  const triggerOpeningPetals = useCallback(() => {
    setPetalsActive(true);
    setTimeout(() => setPetalsActive(false), 5200);
  }, []);

  const triggerScrollBurst = useCallback(() => {
    setScrollBurst(false);
    requestAnimationFrame(() => {
      setScrollBurst(true);
      setTimeout(() => setScrollBurst(false), 3600);
    });
  }, []);

  const handleScrollDown = () => {
    shubhoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="invite-shell">
      <div className="velvet-grain" aria-hidden="true" />

      {/* Hanging Top Jhumars */}
      {assets.jhumar && (
        <div className="chrome-jhumars" aria-hidden="true">
          <div
            className="jhumar-wing"
            style={{ transform: `rotate(${jhumarAngle}deg)` }}
          >
            <img src={assets.jhumar} alt="" />
          </div>
          <div
            className="jhumar-wing"
            style={{ transform: `rotate(${-jhumarAngle}deg)` }}
          >
            <img src={assets.jhumar} alt="" />
          </div>
        </div>
      )}

      {/* Bottom Corners Gold Filigree & Rajanigandha */}
      {assets.filigreeCorner && (
        <div className="chrome-filigree" aria-hidden="true">
          <div className="filigree-corner">
            <img src={assets.filigreeCorner} alt="" />
          </div>
          <div className="filigree-corner right">
            <img src={assets.filigreeCorner} alt="" />
          </div>
        </div>
      )}

      {/* Opening Curtains + 3D Gate */}
      {!gateDone && (
        <OpeningGate
          ready={ready}
          progress={progress}
          assets={assets}
          onStartMusic={triggerOpeningMusic}
          onStartPetals={triggerOpeningPetals}
          onComplete={() => setGateDone(true)}
        />
      )}

      {/* Petals / Confetti Bursts */}
      <PetalShower active={petalsActive} count={32} />
      <PetalShower active={scrollBurst} count={26} burstMode />

      {/* Main Continuous Invitation */}
      <main className="main-flow">
        <HeroSection
          assets={assets}
          startTyping={gateDone}
          onScrollDown={handleScrollDown}
        />

        <div ref={shubhoRef}>
          <ShubhodrishtiSection assets={assets} />
        </div>

        <SaveDateSection assets={assets} onBurstPetals={triggerScrollBurst} />

        <FestivitiesSection assets={assets} />

        <StorySection assets={assets} availablePhotos={availablePhotos} />

        <BoubhatSection assets={assets} />

        <LocationSection assets={assets} />

        <ClosingSection assets={assets} />
      </main>

      {/* Floating Music Button */}
      <button
        type="button"
        className={`music-fab ${isPlaying ? 'is-playing' : ''}`}
        onClick={() => setMusicOpen(true)}
        aria-label="Listen to our wedding song"
      >
        <span className={`music-bars ${isPlaying ? '' : 'paused'}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{isPlaying ? 'Playing: Our Song' : 'Our Song'}</span>
      </button>

      {/* Persistent Song Player + Modal */}
      <MusicModal
        open={musicOpen}
        onClose={() => setMusicOpen(false)}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        playTriggerCount={playTriggerCount}
        embedError={embedError}
        setEmbedError={setEmbedError}
      />

      {/* Click-Anywhere Flower Bloom Effect */}
      <FlowerBloomLayer />
    </div>
  );
}
