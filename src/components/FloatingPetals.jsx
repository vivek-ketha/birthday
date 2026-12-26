import React, { useMemo } from 'react';

export default function FloatingPetals() {
  const particles = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => {
      const isHeart = i % 4 === 0;
      const isSparkle = i % 5 === 1;
      return {
        id: i,
        kind: isHeart ? 'heart' : isSparkle ? 'sparkle' : 'petal',
        left: `${(i * 19 + 7) % 96}%`,
        delay: `${(i * 1.35) % 16}s`,
        duration: `${16 + (i % 9) * 2.4}s`,
        size: isSparkle ? 8 + (i % 4) * 2 : 13 + (i % 5) * 3,
        drift: i % 2 === 0 ? '26px' : '-26px',
        opacity: 0.28 + (i % 4) * 0.11,
      };
    });
  }, []);

  return (
    <div className="ambient-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`ambient-item ambient-${p.kind}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--drift': p.drift,
            '--max-opacity': p.opacity,
          }}
        >
          {p.kind === 'heart' && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.kind === 'sparkle' && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
          )}
          {p.kind === 'petal' && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C7.5 5.5 5 10.2 5 14.5C5 18.6 8.1 22 12 22C15.9 22 19 18.6 19 14.5C19 10.2 16.5 5.5 12 2Z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
