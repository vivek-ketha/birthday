import React, { useMemo, useState } from 'react';
import { Sparkles, Heart, Stars } from 'lucide-react';
import { siteContent } from '../letterConfig';
import { musicBox } from '../utils/romanticMusicBox';

export default function StarryConstellation() {
  const { constellation } = siteContent;
  const stars = constellation.stars;

  const [litIndices, setLitIndices] = useState([0]);
  const [activeNoteIndex, setActiveNoteIndex] = useState(0);

  const bgStars = useMemo(() => {
    return Array.from({ length: 68 }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 11) % 98}%`,
      top: `${(i * 53 + 7) % 96}%`,
      size: 1.4 + (i % 3) * 0.9,
      delay: `${(i * 0.45) % 5}s`,
      duration: `${2.6 + (i % 4) * 1.1}s`,
    }));
  }, []);

  const allLit = litIndices.length === stars.length;

  const handleTapStar = (idx) => {
    setActiveNoteIndex(idx);
    if (!litIndices.includes(idx)) {
      setLitIndices((prev) => [...prev, idx]);
    }
    // Gentle celestial high bell tone if audio context already unlocked
    const chimeNotes = [783.99, 880, 987.77, 1046.5, 1174.66, 1318.5, 1396.91, 1567.98];
    if (musicBox.ctx && musicBox.ctx.state === 'running') {
      musicBox.playTone(chimeNotes[idx % chimeNotes.length], 1.7, 0.032, true);
    }
  };

  const handleLightAll = () => {
    stars.forEach((_, idx) => {
      window.setTimeout(() => {
        setLitIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
        setActiveNoteIndex(idx);
      }, idx * 170);
    });
    if (musicBox.ctx && musicBox.ctx.state === 'running') {
      musicBox.playSparkleChord();
    }
  };

  // Build connected heart edges between consecutive guide stars once both endpoints are lit
  const edges = [];
  for (let i = 0; i < stars.length; i += 1) {
    const next = (i + 1) % stars.length;
    if (litIndices.includes(i) && litIndices.includes(next)) {
      edges.push({ from: stars[i], to: stars[next], key: `${i}-${next}` });
    }
  }

  const polygonPoints = stars.map((s) => `${s.x},${s.y}`).join(' ');

  return (
    <section className="constellation-section">
      <div className="constellation-sky-shell">
        {/* Twinkling Ambient Starfield */}
        <div className="twinkle-field" aria-hidden="true">
          {bgStars.map((s) => (
            <span
              key={s.id}
              className="twinkle-dot"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </div>

        <div className="section-header constellation-header">
          <span className="eyebrow-pill night-pill">
            <Stars size={13} />
            {constellation.sectionLabel}
          </span>
          <h2 className="section-title night-title">{constellation.heading}</h2>
          <p className="section-subtitle night-subtitle">
            {constellation.subheading}
          </p>
        </div>

        {/* Interactive Celestial Heart Map */}
        <div className="celestial-stage">
          <svg
            className="constellation-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="constellationGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8D4DC" />
                <stop offset="50%" stopColor="#F2D79E" />
                <stop offset="100%" stopColor="#E698A8" />
              </linearGradient>
              <radialGradient id="heartNebula" cx="50%" cy="48%" r="50%">
                <stop offset="0%" stopColor="rgba(235, 154, 172, 0.28)" />
                <stop offset="100%" stopColor="rgba(235, 154, 172, 0)" />
              </radialGradient>
            </defs>

            {allLit && (
              <polygon
                points={polygonPoints}
                fill="url(#heartNebula)"
                className="constellation-heart-fill"
              />
            )}

            {/* Subtle dotted guide path so she sees the constellation waiting */}
            <polygon
              points={polygonPoints}
              fill="none"
              stroke="rgba(245, 218, 176, 0.16)"
              strokeWidth="0.45"
              strokeDasharray="1.4 1.8"
            />

            {/* Active Lit Constellation Lines */}
            {edges.map((edge) => (
              <line
                key={edge.key}
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                stroke="url(#constellationGold)"
                strokeWidth="0.85"
                strokeLinecap="round"
                className="constellation-line"
              />
            ))}
          </svg>

          {/* Clickable Glowing Guide Stars */}
          {stars.map((star, idx) => {
            const isLit = litIndices.includes(idx);
            const isCurrent = activeNoteIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                className={`guide-star-btn ${isLit ? 'is-lit' : 'is-unlit'} ${
                  isCurrent ? 'is-selected' : ''
                }`}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                onClick={() => handleTapStar(idx)}
                aria-label={`Star ${idx + 1} of ${stars.length}`}
              >
                <span className="guide-star-halo" />
                <span className="guide-star-core" />
                <span className="guide-star-num">{idx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Celestial Whisper Readout */}
        <div className="star-whisper-card" aria-live="polite">
          <div className="star-progress">
            <span>
              {litIndices.length} of {stars.length} Stars Lit
            </span>
            {!allLit && (
              <button
                type="button"
                className="light-all-stars-btn"
                onClick={handleLightAll}
              >
                <Sparkles size={13} />
                Light Up All Stars
              </button>
            )}
          </div>

          {allLit ? (
            <div className="constellation-complete-box">
              <h3 className="complete-script">
                <Heart size={16} fill="currentColor" /> {constellation.completeHeading}
              </h3>
              <p className="star-whisper-quote">“{stars[activeNoteIndex].note}”</p>
              <p className="complete-sub">{constellation.completeNote}</p>
            </div>
          ) : (
            <p className="star-whisper-quote">“{stars[activeNoteIndex].note}”</p>
          )}
        </div>
      </div>
    </section>
  );
}
