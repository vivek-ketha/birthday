import React, { useState } from 'react';
import { Heart, Sparkles, RotateCw } from 'lucide-react';
import { siteContent } from '../letterConfig';

export default function RomanticJourney() {
  const { journey } = siteContent;
  const [flippedMap, setFlippedMap] = useState({});

  const toggleCard = (idx) => {
    setFlippedMap((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section id="our-journey" className="journey-section">
      <div className="section-header">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {journey.sectionLabel}
        </span>
        <h2 className="section-title">{journey.heading}</h2>
        <p className="section-subtitle">{journey.subheading}</p>
      </div>

      {/* Enchanted Golden Thread Timeline */}
      <div className="timeline-track">
        <div className="timeline-gold-line" aria-hidden="true" />
        {journey.milestones.map((m, idx) => (
          <div
            key={idx}
            className={`timeline-item ${idx % 2 === 0 ? 'align-left' : 'align-right'}`}
          >
            <div className="timeline-node" aria-hidden="true">
              <Heart size={13} fill="currentColor" />
            </div>
            <div className="timeline-card">
              <span className="timeline-chapter">{m.chapter}</span>
              <h3 className="timeline-title">{m.title}</h3>
              <p className="timeline-text">{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Six Tactile 3D Love Flip-Cards */}
      <div className="flip-subsection">
        <h3 className="flip-heading">{journey.flipSectionTitle}</h3>
        <p className="flip-hint">{journey.flipSectionHint}</p>

        <div className="flip-cards-grid">
          {journey.flipCards.map((card, idx) => {
            const isFlipped = !!flippedMap[idx];
            return (
              <div
                key={idx}
                className={`flip-card-scene ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => toggleCard(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(idx);
                  }
                }}
                aria-label={`${card.frontTitle} — tap to flip`}
              >
                <div className="flip-card-inner">
                  {/* Front */}
                  <div className="flip-card-face flip-card-front">
                    <span className="flip-card-num">{card.frontLabel}</span>
                    <div className="flip-card-emblem">
                      <Heart size={20} fill="rgba(217, 123, 140, 0.22)" />
                    </div>
                    <h4 className="flip-card-title">{card.frontTitle}</h4>
                    <span className="flip-tap-cue">
                      <RotateCw size={12} />
                      Tap to reveal
                    </span>
                  </div>

                  {/* Back */}
                  <div className="flip-card-face flip-card-back">
                    <Heart size={15} className="flip-back-heart" fill="currentColor" />
                    <p className="flip-back-text">{card.backText}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
