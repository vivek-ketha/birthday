import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  Heart,
  Music,
  VolumeX,
  Sparkles,
  ArrowDown,
  SkipForward,
} from 'lucide-react';
import GiftEntranceCurtain from './components/GiftEntranceCurtain';
import TouchSparkleTrail from './components/TouchSparkleTrail';
import FloatingPetals from './components/FloatingPetals';
import LoveEnvelope from './components/LoveEnvelope';
import RomanticJourney from './components/RomanticJourney';
import PhotoGallery from './components/PhotoGallery';
import ScratchGoldCoupons from './components/ScratchGoldCoupons';
import StarryConstellation from './components/StarryConstellation';
import LuxuryBirthdayCake from './components/LuxuryBirthdayCake';
import { getLoadedPhotos, getCustomAudioTrack } from './utils/loadPhotos';
import { musicBox } from './utils/romanticMusicBox';
import { siteContent } from './letterConfig';

const STUDIO_PIANO_TRACKS = [
  {
    id: 'clair-de-lune',
    label: 'Moonlit Piano',
    src: '/music/clair-de-lune.mp3',
    startOffset: 2.6,
    targetVolume: 0.55,
  },
  {
    id: 'gymnopedie',
    label: 'Enchanted Garden',
    src: '/music/gymnopedie.mp3',
    startOffset: 0,
    targetVolume: 0.52,
  },
  {
    id: 'nocturne',
    label: 'Romantic Nocturne',
    src: '/music/nocturne.mp3',
    startOffset: 0.2,
    targetVolume: 0.48,
  },
];

function BunnyHeartCrest() {
  return (
    <svg
      className="bunny-crest-svg"
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="48"
        cy="50"
        r="38"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.1"
        strokeDasharray="3 3"
      />
      <circle
        cx="48"
        cy="50"
        r="32"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="0.9"
      />
      <path
        d="M40.5 34C37.8 22.8 39.2 15.2 42.8 15.2C45.9 15.2 47.2 22.5 47.1 32.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M55.5 34C58.2 22.8 56.8 15.2 53.2 15.2C50.1 15.2 48.8 22.5 48.9 32.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M48 70C48 70 28.5 57.2 28.5 43.2C28.5 37.1 33.3 32.5 39.2 32.5C43 32.5 46.2 34.5 48 37.3C49.8 34.5 53 32.5 56.8 32.5C62.7 32.5 67.5 37.1 67.5 43.2C67.5 57.2 48 70 48 70Z"
        fill="rgba(232, 160, 168, 0.24)"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const photos = getLoadedPhotos();
  const customAudioUrl = getCustomAudioTrack();

  const playlist = useMemo(() => {
    if (customAudioUrl) {
      return [
        {
          id: 'custom-song',
          label: 'Our Song',
          src: customAudioUrl,
          startOffset: 0,
          targetVolume: 0.55,
        },
        ...STUDIO_PIANO_TRACKS,
      ];
    }
    return STUDIO_PIANO_TRACKS;
  }, [customAudioUrl]);

  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const currentTrack = playlist[trackIndex] || playlist[0];

  const coverPhoto =
    photos.find((p) => p.type === 'image' && p.isCover) ||
    photos.find((p) => p.type === 'image') ||
    null;

  const clearFadeTimer = () => {
    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearFadeTimer();
      musicBox.stop();
    };
  }, []);

  const playCurrentTrackSmoothly = useCallback(
    (track, resetToOffset = false) => {
      const audio = audioRef.current;
      if (!audio) return;

      // Unlock Web Audio context quietly for interactive star/candle chimes
      musicBox.ensureContext();

      clearFadeTimer();
      if (resetToOffset || audio.currentTime < (track.startOffset || 0)) {
        try {
          audio.currentTime = track.startOffset || 0;
        } catch {
          // Ignore if metadata hasn't finished seeking yet
        }
      }

      const goalVol = track.targetVolume ?? 0.52;
      audio.volume = 0.04;

      audio
        .play()
        .then(() => {
          setIsMusicPlaying(true);
          fadeTimerRef.current = window.setInterval(() => {
            if (!audioRef.current) {
              clearFadeTimer();
              return;
            }
            const nextVol = Math.min(goalVol, audioRef.current.volume + 0.045);
            audioRef.current.volume = nextVol;
            if (nextVol >= goalVol) {
              clearFadeTimer();
            }
          }, 90);
        })
        .catch(() => {});
    },
    []
  );

  const startMusicSoftly = () => {
    if (isMusicPlaying) return;
    playCurrentTrackSmoothly(currentTrack, false);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      clearFadeTimer();
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      playCurrentTrackSmoothly(currentTrack, false);
    }
  };

  const switchNextTrack = () => {
    const nextIdx = (trackIndex + 1) % playlist.length;
    setTrackIndex(nextIdx);
    const nextTrack = playlist[nextIdx];
    // Wait one tick for React to update <audio src={...}> then start smoothly
    window.setTimeout(() => {
      playCurrentTrackSmoothly(nextTrack, true);
    }, 40);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-shell">
      {/* Gift-Box Satin Ribbon Entrance Curtain */}
      <GiftEntranceCurtain onUnwrap={startMusicSoftly} />

      {/* Interactive Touch & Cursor Heart-Stardust Trail */}
      <TouchSparkleTrail />

      {/* Ambient Floating Rose Petals & Gold Sparkles */}
      <FloatingPetals />

      <audio
        ref={audioRef}
        src={currentTrack.src}
        loop
        preload="auto"
        onLoadedMetadata={() => {
          if (
            audioRef.current &&
            currentTrack.startOffset &&
            audioRef.current.currentTime < currentTrack.startOffset
          ) {
            audioRef.current.currentTime = currentTrack.startOffset;
          }
        }}
      />

      {/* Floating Glass Header & Studio Piano Player */}
      <header className="top-nav">
        <a href="#top" className="brand-mark">
          <Heart size={14} fill="currentColor" />
          <span>Dear Bunny</span>
        </a>

        <div className="music-controls-group">
          <button
            type="button"
            className={`music-pill ${isMusicPlaying ? 'is-playing' : ''}`}
            onClick={toggleMusic}
            aria-label={
              isMusicPlaying ? 'Pause piano music' : 'Play romantic piano music'
            }
          >
            {isMusicPlaying ? <Music size={14} /> : <VolumeX size={14} />}
            <span>
              {isMusicPlaying ? currentTrack.label : `Play ${currentTrack.label}`}
            </span>
          </button>

          {playlist.length > 1 && (
            <button
              type="button"
              className="music-next-btn"
              onClick={switchNextTrack}
              title="Switch romantic piano melody"
              aria-label="Switch romantic piano melody"
            >
              <SkipForward size={14} />
            </button>
          )}
        </div>
      </header>

      <main id="top">
        {/* COUTURE HERO SECTION */}
        <section className={`hero-section ${coverPhoto ? 'has-cover' : ''}`}>
          <div className="hero-aura-glow" aria-hidden="true" />

          <div className="hero-content">
            <BunnyHeartCrest />

            <span className="eyebrow-pill">
              <Sparkles size={13} />
              {siteContent.hero.eyebrow}
            </span>

            <h1 className="hero-title">
              <span className="hero-title-serif">{siteContent.hero.titlePrefix}</span>
              <span className="hero-title-script shimmer-gold-script">
                {siteContent.hero.titleHighlight}
              </span>
            </h1>

            <p className="hero-subtitle">{siteContent.hero.subtitle}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary-rose"
                onClick={() => scrollToSection('birthday-letter')}
              >
                <Heart size={16} fill="currentColor" />
                {siteContent.hero.primaryCta}
              </button>

              <button
                type="button"
                className="btn-gold-outline"
                onClick={() => scrollToSection('our-journey')}
              >
                <Sparkles size={15} />
                {siteContent.hero.secondaryCta}
              </button>
            </div>
          </div>

          {coverPhoto && (
            <div className="hero-portrait-col">
              <div
                className="heirloom-arch-frame"
                onClick={() => scrollToSection('our-memories')}
              >
                <div className="arch-gold-ring" />
                <img
                  src={coverPhoto.src}
                  alt="My Dearest Bunny"
                  className="arch-portrait-img"
                />
                <div className="arch-floating-tag">
                  <Heart size={12} fill="currentColor" />
                  <span>My Forever Favorite</span>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            className="scroll-whisper"
            onClick={() => scrollToSection('birthday-letter')}
            aria-label="Scroll to birthday letter"
          >
            <span>Begin your birthday journey</span>
            <ArrowDown size={14} />
          </button>
        </section>

        {/* CHAPTER I: 3D WAX-SEALED LOVE LETTER ENVELOPE */}
        <LoveEnvelope onFirstOpen={startMusicSoftly} />

        {/* CHAPTER II: ROMANTIC TIMELINE & 6 3D FLIP CARDS */}
        <RomanticJourney />

        {/* CHAPTER III: AUTO-LOADING POLAROID & HEIRLOOM GALLERY */}
        <PhotoGallery photos={photos} />

        {/* CHAPTER IV: REAL FINGER-SCRATCHABLE 24K GOLD FOIL LOVE VOUCHERS */}
        <ScratchGoldCoupons />

        {/* CHAPTER V: VELVET TWILIGHT STARRY HEART CONSTELLATION */}
        <StarryConstellation />

        {/* FINALE: 3-TIER FLORAL BIRTHDAY CAKE WITH REAL MIC BLOW-OUT */}
        <LuxuryBirthdayCake />
      </main>

      <footer className="romantic-footer">
        <div className="footer-ornament">
          <span className="ornament-line" />
          <Heart size={14} fill="currentColor" />
          <span className="ornament-line" />
        </div>
        <p className="footer-script">Happy Birthday, My Dearest Bunny</p>
        <p className="footer-meta">
          Handcrafted with all my love by {siteContent.sender} •{' '}
          <span>{siteContent.domainLabel}</span>
        </p>
      </footer>
    </div>
  );
}
