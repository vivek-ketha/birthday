import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Heart,
  Play,
  Pause,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Camera,
  Maximize2,
} from 'lucide-react';
import { siteContent } from '../letterConfig';

const PLACEHOLDER_CARDS = [
  {
    id: 'placeholder-1',
    title: 'Our Sweetest Smiles',
    caption: 'My favorite smile in the whole world',
    accent: '#F5D0D6',
  },
  {
    id: 'placeholder-2',
    title: 'Unforgettable Adventures',
    caption: 'Every moment with you turns to gold',
    accent: '#F2DEC1',
  },
  {
    id: 'placeholder-3',
    title: 'Forever My Bunny ♥',
    caption: 'Here’s to a lifetime of birthdays together',
    accent: '#EED4DC',
  },
];

export default function PhotoGallery({ photos }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isSlideshow, setIsSlideshow] = useState(false);
  const touchStartX = useRef(null);

  const hasPhotos = photos && photos.length > 0;
  const { gallery } = siteContent;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    setIsSlideshow(false);
  }, []);

  const showNext = useCallback(() => {
    if (!hasPhotos) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  }, [hasPhotos, photos.length]);

  const showPrev = useCallback(() => {
    if (!hasPhotos) return;
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  }, [hasPhotos, photos.length]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  // Automatic romantic slideshow timer
  useEffect(() => {
    if (!isSlideshow || activeIndex === null || photos.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
    }, 3800);
    return () => window.clearInterval(id);
  }, [isSlideshow, activeIndex, photos.length]);

  const startSlideshow = () => {
    if (!hasPhotos) return;
    setActiveIndex(0);
    setIsSlideshow(true);
  };

  const activePhoto =
    hasPhotos && activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="our-memories" className="gallery-section">
      <div className="section-header">
        <span className="eyebrow-pill">
          <Heart size={13} fill="currentColor" />
          {gallery.sectionLabel}
        </span>
        <h2 className="section-title">{gallery.heading}</h2>
        <p className="section-subtitle">{gallery.subheading}</p>

        {hasPhotos && photos.length > 1 && (
          <div className="gallery-toolbar">
            <button
              type="button"
              className="btn-gold-outline"
              onClick={startSlideshow}
            >
              <Play size={15} fill="currentColor" />
              Play Memories Slideshow ({photos.length})
            </button>
          </div>
        )}
      </div>

      {hasPhotos ? (
        <div
          className={`polaroid-grid ${
            photos.length === 1
              ? 'grid-single'
              : photos.length === 2
                ? 'grid-duo'
                : ''
          }`}
        >
          {photos.map((photo, idx) => {
            const tiltClass = `tilt-${idx % 4}`;
            return (
              <figure
                key={photo.id}
                className={`polaroid-card ${tiltClass}`}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsSlideshow(false);
                }}
              >
                <span className="polaroid-tape" aria-hidden="true" />
                <div className="polaroid-media-wrap">
                  {photo.type === 'video' ? (
                    <video
                      src={photo.src}
                      className="polaroid-media"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="polaroid-media"
                      loading={idx < 4 ? 'eager' : 'lazy'}
                    />
                  )}
                  <span className="polaroid-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </div>
                <figcaption className="polaroid-caption">
                  <span className="caption-script">{photo.caption}</span>
                  <Heart size={12} className="caption-heart" fill="currentColor" />
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        <div className="empty-gallery-showcase">
          <div className="polaroid-grid">
            {PLACEHOLDER_CARDS.map((card, idx) => (
              <figure
                key={card.id}
                className={`polaroid-card placeholder-polaroid tilt-${idx % 4}`}
              >
                <span className="polaroid-tape" aria-hidden="true" />
                <div
                  className="placeholder-illustration"
                  style={{ '--card-tint': card.accent }}
                >
                  <div className="placeholder-emblem">
                    <Heart size={28} strokeWidth={1.4} fill="rgba(216,125,143,0.22)" />
                  </div>
                  <p className="placeholder-card-title">{card.title}</p>
                </div>
                <figcaption className="polaroid-caption">
                  <span className="caption-script">{card.caption}</span>
                  <Sparkles size={12} className="caption-heart" />
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="photos-setup-banner">
            <div className="setup-icon">
              <Camera size={20} />
            </div>
            <div className="setup-text">
              <strong>Ready for your photos!</strong>
              <p>
                Drop any photos (or short video clips) into the{' '}
                <code>photos/</code> folder inside your project — every picture will
                automatically appear right here in romantic Polaroid frames.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Romantic Lightbox */}
      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Memory viewer"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const deltaX =
              (e.changedTouches[0]?.clientX ?? touchStartX.current) -
              touchStartX.current;
            if (Math.abs(deltaX) > 45) {
              if (deltaX < 0) showNext();
              else showPrev();
            }
            touchStartX.current = null;
          }}
        >
          <div
            className="lightbox-topbar"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="lightbox-counter">
              {activeIndex + 1} / {photos.length}
            </span>

            <div className="lightbox-controls">
              {photos.length > 1 && (
                <button
                  type="button"
                  className="lightbox-pill-btn"
                  onClick={() => setIsSlideshow((s) => !s)}
                >
                  {isSlideshow ? <Pause size={14} /> : <Play size={14} />}
                  {isSlideshow ? 'Pause' : 'Slideshow'}
                </button>
              )}
              <button
                type="button"
                className="lightbox-icon-btn"
                onClick={closeLightbox}
                aria-label="Close viewer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          <div
            className="lightbox-stage"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.type === 'video' ? (
              <video
                key={activePhoto.src}
                src={activePhoto.src}
                className="lightbox-media"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="lightbox-media"
              />
            )}
            <p className="lightbox-caption">{activePhoto.caption}</p>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
