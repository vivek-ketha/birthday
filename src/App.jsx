import React, { useState, useRef, useEffect } from 'react';
import { Heart, Music, VolumeX, Sparkles, ArrowDown } from 'lucide-react';
import FloatingPetals from './components/FloatingPetals';
import LoveEnvelope from './components/LoveEnvelope';
import PhotoGallery from './components/PhotoGallery';
import BirthdayCandleWish from './components/BirthdayCandleWish';
import { getLoadedPhotos, getCustomAudioTrack } from './utils/loadPhotos';
import { musicBox } from './utils/romanticMusicBox';
import { siteContent } from './letterConfig';

function BunnyHeartCrest() {
  return (
    <svg
      className="bunny-crest-svg"
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="44"
        cy="46"
        r="34"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      {/* Subtle minimalist bunny ears above heart */}
      <path
        d="M37 31C34.5 20.5 35.8 13.5 39.2 13.5C42.1 13.5 43.3 20.2 43.2 29.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M51 31C53.5 20.5 52.2 13.5 48.8 13.5C45.9 13.5 44.7 20.2 44.8 29.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Heart centerpiece */}
      <path
        d="M44 65C44 65 26 53 26 39.8C26 34.1 30.5 29.8 36 29.8C39.5 29.8 42.4 31.6 44 34.2C45.6 31.6 48.5 29.8 52 29.8C57.5 29.8 62 34.1 62 39.8C62 53 44 65 44 65Z"
        fill="rgba(232, 160, 168, 0.22)"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const photos = getLoadedPhotos();
  const customAudioUrl = getCustomAudioTrack();
  const audioRef = useRef(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const coverPhoto =
    photos.find((p) => p.type === 'image' && p.isCover) ||
    photos.find((p) => p.type === 'image') ||
    null;

  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const toggleMusic = () => {
    if (customAudioUrl && audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => setIsMusicPlaying(true))
          .catch(() => {});
      }
    } else {
      const playing = musicBox.toggle();
      setIsMusicPlaying(playing);
    }
  };

  const startGentleMusicOnOpen = () => {
    if (isMusicPlaying) return;
    if (customAudioUrl && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => {});
    } else {
      musicBox.start();
      setIsMusicPlaying(true);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-shell">
      <FloatingPetals />

      {customAudioUrl && (
        <audio ref={audioRef} src={customAudioUrl} loop preload="auto" />
      )}

      {/* Floating Top Bar & Soft Melody Toggle */}
      <header className="top-nav">
        <a href="#top" className="brand-mark">
          <Heart size={14} fill="currentColor" />
          <span>Dear Bunny</span>
        </a>

        <button
          type="button"
          className={`music-pill ${isMusicPlaying ? 'is-playing' : ''}`}
          onClick={toggleMusic}
          aria-label={isMusicPlaying ? 'Pause background melody' : 'Play soft birthday melody'}
        >
          {isMusicPlaying ? <Music size={14} /> : <VolumeX size={14} />}
          <span>{isMusicPlaying ? 'Melody Playing' : 'Play Soft Melody'}</span>
        </button>
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className={`hero-section ${coverPhoto ? 'has-cover' : ''}`}>
          <div className="hero-content">
            <BunnyHeartCrest />

            <span className="eyebrow-pill">
              <Sparkles size={13} />
              {siteContent.hero.eyebrow}
            </span>

            <h1 className="hero-title">
              <span className="hero-title-serif">{siteContent.hero.titlePrefix}</span>
              <span className="hero-title-script">{siteContent.hero.titleHighlight}</span>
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
                onClick={() => scrollToSection('our-memories')}
              >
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
            <span>Scroll gently</span>
            <ArrowDown size={14} />
          </button>
        </section>

        {/* INTERACTIVE WAX-SEALED LOVE LETTER ENVELOPE */}
        <LoveEnvelope onFirstOpen={startGentleMusicOnOpen} />

        {/* THREE LITTLE NOTES OF ADORATION */}
        <section className="reasons-section">
          <div className="reasons-grid">
            {siteContent.reasons.map((item, idx) => (
              <div key={idx} className="reason-card">
                <span className="reason-number">0{idx + 1}</span>
                <h3 className="reason-title">{item.title}</h3>
                <p className="reason-note">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AUTO-LOADING PHOTO MEMORIES GALLERY */}
        <PhotoGallery photos={photos} />

        {/* INTERACTIVE BIRTHDAY CANDLE WISH */}
        <BirthdayCandleWish />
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
