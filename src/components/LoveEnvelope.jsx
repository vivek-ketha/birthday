import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ChevronUp } from 'lucide-react';
import { siteContent } from '../letterConfig';

export default function LoveEnvelope({ onFirstOpen }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
      if (onFirstOpen) onFirstOpen();

      // Gentle rose-gold & blush petal shimmer
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.58 },
        colors: ['#E8A0A8', '#F6CED4', '#C9A25D', '#EAD2A2', '#FFF5F6'],
        scalar: 0.9,
        ticks: 190,
      });
    }
  };

  const { envelope, letter } = siteContent;

  return (
    <section id="birthday-letter" className="letter-section">
      <div className="section-header">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {envelope.sectionLabel}
        </span>
        <h2 className="section-title">{envelope.heading}</h2>
        <p className="section-hint">
          {isOpen ? envelope.hintOpen : envelope.hintClosed}
        </p>
      </div>

      <div className="envelope-stage">
        {/* Handcrafted Luxury Envelope */}
        <div
          className={`luxury-envelope ${isOpen ? 'is-open' : 'is-closed'}`}
          onClick={!isOpen ? handleOpenEnvelope : undefined}
          role={!isOpen ? 'button' : undefined}
          tabIndex={!isOpen ? 0 : -1}
          onKeyDown={(e) => {
            if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              handleOpenEnvelope();
            }
          }}
          aria-label={!isOpen ? 'Open your birthday love letter' : 'Opened envelope'}
        >
          <div className="envelope-back" />

          {/* Rising stationery preview sheet inside the pocket */}
          <div className="envelope-inner-card" aria-hidden="true">
            <span className="inner-card-script">{letter.greeting}</span>
            <div className="inner-card-divider" />
          </div>

          {/* Left, right, and bottom folded linen pockets */}
          <div className="envelope-pocket-left" />
          <div className="envelope-pocket-right" />
          <div className="envelope-pocket-bottom">
            <div className="envelope-recipient">
              <span className="recipient-label">For</span>
              <span className="recipient-name">My Dearest Bunny</span>
            </div>
          </div>

          {/* 3D Top Flap */}
          <div className="envelope-flap" />

          {/* Embossed Gold Wax Seal */}
          <button
            type="button"
            className={`wax-seal-btn ${isOpen ? 'seal-opened' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenEnvelope();
            }}
            aria-label="Break golden wax seal to open birthday letter"
          >
            <span className="wax-seal-ring">
              <span className="wax-seal-monogram">{envelope.waxMonogram}</span>
            </span>
          </button>
        </div>

        {/* Full Unfurled Love Letter Sheet (never clipped on any screen size) */}
        {isOpen && (
          <article className="stationery-letter" aria-live="polite">
            <div className="stationery-border">
              <div className="stationery-top-ornament">
                <span className="ornament-line" />
                <Heart size={15} className="ornament-heart" fill="currentColor" />
                <span className="ornament-line" />
              </div>

              <p className="letter-date">{letter.dateLine}</p>
              <h3 className="letter-salutation">{letter.greeting}</h3>

              <div className="letter-body">
                {letter.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="letter-paragraph"
                    style={{ animationDelay: `${0.16 + idx * 0.14}s` }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="letter-signoff">
                <p className="letter-closing">{letter.closing}</p>
                <p className="letter-signature">{letter.signature} ♥</p>
              </div>

              {letter.postscript && (
                <p className="letter-ps">{letter.postscript}</p>
              )}

              <div className="letter-actions">
                <button
                  type="button"
                  className="fold-letter-btn"
                  onClick={() => setIsOpen(false)}
                >
                  <ChevronUp size={15} />
                  Fold letter back into envelope
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
