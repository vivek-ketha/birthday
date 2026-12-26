import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { siteContent } from '../letterConfig';

export default function GiftEntranceCurtain({ onUnwrap }) {
  const [unwrapping, setUnwrapping] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleUnwrapClick = () => {
    if (unwrapping) return;
    setUnwrapping(true);
    if (onUnwrap) onUnwrap();

    // Soft rose-gold & pearl shimmer burst as ribbon unties
    confetti({
      particleCount: 80,
      spread: 95,
      origin: { y: 0.52 },
      colors: ['#E8A0A8', '#F8D5DC', '#C9A25D', '#F1DCAB', '#FFFFFF'],
      scalar: 0.95,
      ticks: 220,
    });

    window.setTimeout(() => {
      setDismissed(true);
    }, 1350);
  };

  const { entrance } = siteContent;

  return (
    <div
      className={`gift-curtain-overlay ${unwrapping ? 'is-unwrapping' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Birthday surprise entrance"
    >
      {/* Left & Right Satin Gift Doors */}
      <div className="curtain-panel curtain-left">
        <div className="satin-ribbon-horizontal" />
      </div>
      <div className="curtain-panel curtain-right">
        <div className="satin-ribbon-horizontal" />
      </div>

      {/* Vertical Gold Ribbon */}
      <div className="satin-ribbon-vertical" aria-hidden="true" />

      {/* Center Couture Gift Medallion & Bow */}
      <div className="gift-medallion-card">
        <div className="medallion-bow" aria-hidden="true">
          <span className="bow-loop bow-loop-left" />
          <span className="bow-loop bow-loop-right" />
          <span className="bow-knot">
            <Heart size={15} fill="currentColor" />
          </span>
        </div>

        <span className="eyebrow-pill entrance-badge">
          <Sparkles size={12} />
          {entrance.badge}
        </span>

        <h1 className="entrance-title">{entrance.title}</h1>
        <p className="entrance-subtitle">{entrance.subtitle}</p>

        <button
          type="button"
          className="btn-unwrap-gold"
          onClick={handleUnwrapClick}
        >
          <Sparkles size={16} />
          <span>{entrance.cta}</span>
        </button>

        <p className="entrance-from">With all my heart — {siteContent.sender}</p>
      </div>
    </div>
  );
}
