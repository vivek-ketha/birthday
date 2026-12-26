import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';
import { siteContent } from '../letterConfig';

export default function BirthdayCandleWish() {
  const [wishMade, setWishMade] = useState(false);
  const { wish } = siteContent;

  const triggerCelebration = () => {
    const duration = 2200;
    const end = Date.now() + duration;
    const colors = ['#E8A0A8', '#C9A25D', '#F8D4DC', '#EAD09D', '#FFFFFF'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.72 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.72 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const handleToggleCandle = () => {
    if (!wishMade) {
      setWishMade(true);
      triggerCelebration();
    } else {
      setWishMade(false);
    }
  };

  return (
    <section className="wish-section">
      <div className="wish-card">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {wish.sectionLabel}
        </span>
        <h2 className="section-title">{wish.heading}</h2>
        <p className="wish-prompt">{wish.prompt}</p>

        {/* Interactive Golden Birthday Candle */}
        <div
          className={`candle-stage ${wishMade ? 'is-blown' : 'is-lit'}`}
          onClick={handleToggleCandle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggleCandle();
            }
          }}
          aria-label={wishMade ? wish.buttonAfter : wish.buttonBefore}
        >
          <div className="candle-halo" aria-hidden="true" />

          {/* Living Flame or Gentle Smoke Wisps */}
          {!wishMade ? (
            <div className="candle-flame-wrap" aria-hidden="true">
              <div className="candle-flame-outer" />
              <div className="candle-flame-inner" />
            </div>
          ) : (
            <div className="candle-smoke-wrap" aria-hidden="true">
              <span className="smoke-wisp wisp-1" />
              <span className="smoke-wisp wisp-2" />
            </div>
          )}

          <div className="candle-wick" />
          <div className="candle-body">
            <div className="candle-gold-stripe" />
          </div>
          <div className="candle-holder" />
        </div>

        <button
          type="button"
          className={wishMade ? 'btn-gold-outline' : 'btn-primary-rose'}
          onClick={handleToggleCandle}
        >
          <Sparkles size={16} />
          {wishMade ? wish.buttonAfter : wish.buttonBefore}
        </button>

        {wishMade && (
          <div className="wish-blessing" aria-live="polite">
            <div className="blessing-heart">
              <Heart size={18} fill="currentColor" />
            </div>
            <h3 className="blessing-title">{wish.revealedTitle}</h3>
            <p className="blessing-text">{wish.revealedMessage}</p>
            <p className="blessing-sign">— Forever yours, {siteContent.sender} ♥</p>
          </div>
        )}
      </div>
    </section>
  );
}
