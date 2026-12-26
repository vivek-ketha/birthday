import React, { useState, useRef, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Mic, Wind } from 'lucide-react';
import { siteContent } from '../letterConfig';
import { musicBox } from '../utils/romanticMusicBox';

export default function LuxuryBirthdayCake() {
  const { wish } = siteContent;
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [wishComplete, setWishComplete] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [breathLevel, setBreathLevel] = useState(0);
  const [micNote, setMicNote] = useState('');

  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const blowFramesRef = useRef(0);

  const stopMicrophone = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setListeningMic(false);
    setBreathLevel(0);
  }, []);

  useEffect(() => {
    return () => stopMicrophone();
  }, [stopMicrophone]);

  const launchGrandFinaleConfetti = () => {
    const duration = 2600;
    const end = Date.now() + duration;
    const colors = ['#E8A0A8', '#C9A25D', '#F8D4DC', '#EAD09D', '#FFFFFF'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.74 },
        colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.74 },
        colors,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const extinguishCandles = useCallback(() => {
    stopMicrophone();
    setMicNote('');

    // Staggered candle blow-out for organic realism
    setCandlesLit([false, true, true]);
    window.setTimeout(() => setCandlesLit([false, false, true]), 140);
    window.setTimeout(() => {
      setCandlesLit([false, false, false]);
      setWishComplete(true);
      launchGrandFinaleConfetti();
      if (musicBox.ctx && musicBox.ctx.state === 'running') {
        musicBox.playSparkleChord();
      }
    }, 290);
  }, [stopMicrophone]);

  const relightCandles = () => {
    setWishComplete(false);
    setCandlesLit([true, true, true]);
    setMicNote('');
  };

  const startMicBlowDetection = async () => {
    if (listeningMic) {
      stopMicrophone();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicNote('Tap the candles directly on this browser to blow them out ✨');
      return;
    }

    try {
      setMicNote('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      setListeningMic(true);
      blowFramesRef.current = 0;

      const detect = () => {
        analyser.getByteFrequencyData(freqData);
        // Breath wind energy concentrates strongly in the lower-mid bins (bins 1..28)
        let sum = 0;
        const bins = 28;
        for (let i = 1; i <= bins; i += 1) {
          sum += freqData[i];
        }
        const avg = sum / bins;
        const normalized = Math.min(1, avg / 95);
        setBreathLevel(normalized);

        if (avg > 62) {
          blowFramesRef.current += 1;
        } else {
          blowFramesRef.current = Math.max(0, blowFramesRef.current - 1);
        }

        if (blowFramesRef.current >= 11) {
          extinguishCandles();
          return;
        }

        rafRef.current = requestAnimationFrame(detect);
      };

      rafRef.current = requestAnimationFrame(detect);
    } catch {
      setMicNote('Mic access wasn’t enabled — tap the candles below to blow them out! ✨');
      stopMicrophone();
    }
  };

  return (
    <section className="wish-section">
      <div className="wish-card couture-cake-card">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {wish.sectionLabel}
        </span>
        <h2 className="section-title">{wish.heading}</h2>
        <p className="wish-prompt">{wish.prompt}</p>

        {/* Artisan 3-Tier Blush & Gold Floral Birthday Cake */}
        <div
          className={`couture-cake-stage ${
            breathLevel > 0.25 ? 'is-windy' : ''
          }`}
          onClick={!wishComplete ? extinguishCandles : relightCandles}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (!wishComplete) extinguishCandles();
              else relightCandles();
            }
          }}
          aria-label={wishComplete ? wish.relightButton : wish.tapButton}
        >
          {/* Ambient golden candlelight glow */}
          <div
            className={`cake-ambient-halo ${wishComplete ? 'halo-off' : ''}`}
            aria-hidden="true"
          />

          {/* Three Golden Candles */}
          <div className="cake-candles-row" aria-hidden="true">
            {candlesLit.map((isLit, idx) => (
              <div key={idx} className={`tier-candle candle-${idx}`}>
                {isLit ? (
                  <div
                    className="candle-flame-wrap"
                    style={
                      breathLevel > 0.1
                        ? {
                            transform: `rotate(${12 + breathLevel * 28}deg) scaleY(${
                              1 - breathLevel * 0.25
                            })`,
                          }
                        : undefined
                    }
                  >
                    <div className="candle-flame-outer" />
                    <div className="candle-flame-inner" />
                  </div>
                ) : (
                  <div className="candle-smoke-wrap">
                    <span className="smoke-wisp wisp-1" />
                    <span className="smoke-wisp wisp-2" />
                  </div>
                )}
                <div className="candle-wick" />
                <div className="tier-candle-stick">
                  <div className="candle-gold-stripe" />
                </div>
              </div>
            ))}
          </div>

          {/* Top Tier (Pearl Ivory + Script Topper + Blush Roses) */}
          <div className="cake-tier tier-top">
            <div className="tier-frosting-drip" />
            <span className="cake-monogram-script">Bunny ♥</span>
            <div className="tier-pearl-border" />
          </div>

          {/* Middle Tier (Soft Rose Blush + Gold Swags) */}
          <div className="cake-tier tier-middle">
            <div className="tier-frosting-drip" />
            <div className="tier-rosettes">
              <span className="rosette-dot" />
              <span className="rosette-dot" />
              <span className="rosette-dot" />
              <span className="rosette-dot" />
            </div>
            <div className="tier-pearl-border" />
          </div>

          {/* Bottom Tier (Warm Champagne Cream + Gold Leaf Trim) */}
          <div className="cake-tier tier-bottom">
            <div className="tier-frosting-drip" />
            <div className="tier-gold-ribbon" />
            <div className="tier-pearl-border" />
          </div>

          {/* Golden Pedestal Cake Stand */}
          <div className="cake-pedestal-plate" />
          <div className="cake-pedestal-foot" />
        </div>

        {/* Live Breath Meter when Microphone is Active */}
        {listeningMic && !wishComplete && (
          <div className="breath-meter-wrap" aria-live="polite">
            <span className="breath-label">
              <Wind size={14} /> {wish.micListening}
            </span>
            <div className="breath-bar-track">
              <div
                className="breath-bar-fill"
                style={{ width: `${Math.max(8, Math.round(breathLevel * 100))}%` }}
              />
            </div>
          </div>
        )}

        {micNote && <p className="mic-helper-note">{micNote}</p>}

        {/* Dual Action Controls */}
        {!wishComplete ? (
          <div className="cake-actions-row">
            <button
              type="button"
              className={`btn-primary-rose ${listeningMic ? 'is-listening' : ''}`}
              onClick={startMicBlowDetection}
            >
              <Mic size={16} />
              {listeningMic ? 'Blow Gently Now…' : wish.micButton}
            </button>

            <button
              type="button"
              className="btn-gold-outline"
              onClick={extinguishCandles}
            >
              <Sparkles size={15} />
              {wish.tapButton}
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn-gold-outline"
            onClick={relightCandles}
          >
            <Sparkles size={16} />
            {wish.relightButton}
          </button>
        )}

        {wishComplete && (
          <div className="wish-blessing" aria-live="polite">
            <div className="blessing-heart">
              <Heart size={20} fill="currentColor" />
            </div>
            <h3 className="blessing-title">{wish.revealedTitle}</h3>
            <p className="blessing-text">{wish.revealedMessage}</p>
            <p className="blessing-sign">
              — Forever & always yours, {siteContent.sender} ♥
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
