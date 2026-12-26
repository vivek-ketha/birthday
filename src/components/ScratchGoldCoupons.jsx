import React, { useEffect, useRef, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Gift, Heart } from 'lucide-react';
import { siteContent } from '../letterConfig';

function ScratchVoucherCard({ item }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCounterRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || revealed) return;

    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rich 24K Champagne-Rose Gold Foil Gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#DFC082');
    grad.addColorStop(0.28, '#F5E3B8');
    grad.addColorStop(0.52, '#C89B50');
    grad.addColorStop(0.76, '#EFD7A3');
    grad.addColorStop(1, '#B8893E');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle metallic foil shimmer flecks
    for (let i = 0; i < 120; i += 1) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      const r = 0.6 + Math.random() * 1.6;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(255, 251, 238, 0.42)' : 'rgba(148, 102, 34, 0.22)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner gold border frame
    ctx.strokeStyle = 'rgba(255, 250, 235, 0.68)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, rect.width - 24, rect.height - 24);

    // Engraved foil text
    ctx.fillStyle = '#5A3D14';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.foilLabel.toUpperCase(), rect.width / 2, rect.height / 2 - 6);

    ctx.font = 'italic 19px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#6B491A';
    ctx.fillText('Rub gold foil with your finger ♥', rect.width / 2, rect.height / 2 + 22);
  }, [item.foilLabel, revealed]);

  useEffect(() => {
    paintGoldFoil();
    window.addEventListener('resize', paintGoldFoil);
    return () => window.removeEventListener('resize', paintGoldFoil);
  }, [paintGoldFoil]);

  const completeReveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    confetti({
      particleCount: 35,
      spread: 58,
      origin: { y: 0.68 },
      colors: ['#E8A0A8', '#C9A25D', '#F3DCAB', '#FFF4F6'],
      scalar: 0.85,
    });
  }, [revealed]);

  const checkScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    // Stride sampling for ultra-fast mobile performance
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if (data[i] < 110) cleared += 1;
    }
    if (total > 0 && cleared / total > 0.42) {
      completeReveal();
    }
  }, [completeReveal, revealed]);

  const scratchAt = useCallback(
    (clientX, clientY) => {
      const canvas = canvasRef.current;
      if (!canvas || revealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 42;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
      } else {
        ctx.arc(x, y, 21, 0, Math.PI * 2);
      }
      ctx.stroke();
      ctx.fill();

      lastPointRef.current = { x, y };
      strokeCounterRef.current += 1;
      if (strokeCounterRef.current % 7 === 0) {
        checkScratchedRatio();
      }
    },
    [checkScratchedRatio, revealed]
  );

  // Non-passive touchmove on the foil canvas so scratching doesn't scroll the page mid-rub
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return undefined;

    const onTouchStart = (e) => {
      const t = e.touches[0];
      if (!t) return;
      isDrawingRef.current = true;
      lastPointRef.current = null;
      scratchAt(t.clientX, t.clientY);
    };

    const onTouchMove = (e) => {
      if (!isDrawingRef.current) return;
      e.preventDefault();
      const t = e.touches[0];
      if (t) scratchAt(t.clientX, t.clientY);
    };

    const onTouchEnd = () => {
      isDrawingRef.current = false;
      lastPointRef.current = null;
      checkScratchedRatio();
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [scratchAt, checkScratchedRatio, revealed]);

  return (
    <div className="voucher-outer">
      <div ref={wrapRef} className={`voucher-card ${revealed ? 'is-revealed' : ''}`}>
        <div className="voucher-inner-prize">
          <span className="voucher-badge">
            <Gift size={12} />
            {item.badge}
          </span>
          <h3 className="voucher-title">{item.title}</h3>
          <p className="voucher-detail">{item.detail}</p>
          <span className="voucher-sign">
            <Heart size={12} fill="currentColor" /> Signed with love, {siteContent.sender}
          </span>
        </div>

        <canvas
          ref={canvasRef}
          className={`voucher-foil-canvas ${revealed ? 'foil-dissolved' : ''}`}
          onMouseDown={(e) => {
            isDrawingRef.current = true;
            lastPointRef.current = null;
            scratchAt(e.clientX, e.clientY);
          }}
          onMouseMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onMouseUp={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
            checkScratchedRatio();
          }}
          onMouseLeave={() => {
            if (isDrawingRef.current) {
              isDrawingRef.current = false;
              lastPointRef.current = null;
              checkScratchedRatio();
            }
          }}
        />
      </div>

      {!revealed && (
        <button
          type="button"
          className="voucher-quick-reveal"
          onClick={completeReveal}
        >
          Or tap here to unwrap instantly ✨
        </button>
      )}
    </div>
  );
}

export default function ScratchGoldCoupons() {
  const { coupons } = siteContent;

  return (
    <section className="coupons-section">
      <div className="section-header">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {coupons.sectionLabel}
        </span>
        <h2 className="section-title">{coupons.heading}</h2>
        <p className="section-subtitle">{coupons.subheading}</p>
      </div>

      <div className="vouchers-grid">
        {coupons.items.map((item) => (
          <ScratchVoucherCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
