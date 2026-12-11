import React, { useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { useInViewport } from '../hooks/useInViewport';

function EventIcon({ type }) {
  switch (type) {
    case 'mehendi':
      return (
        <svg viewBox="0 0 28 28" width="22" height="22">
          <path d="M14 3 C20 9 20 19 14 25 C8 19 8 9 14 3 Z" fill="#4caf50" stroke="#f8e4ab" strokeWidth="1.3" />
          <circle cx="14" cy="14" r="2.4" fill="#f8e4ab" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 28 28" width="22" height="22">
          <path d="M10 20 V7 L22 5 V18" fill="none" stroke="#f8e4ab" strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="21" r="3" fill="#e2bf74" />
          <circle cx="20" cy="19" r="3" fill="#e2bf74" />
        </svg>
      );
    case 'halud':
      return (
        <svg viewBox="0 0 28 28" width="22" height="22">
          <ellipse cx="14" cy="18" rx="9" ry="4.5" fill="#e2bf74" />
          <ellipse cx="14" cy="16.5" rx="6.5" ry="2.5" fill="#ffb300" />
          <circle cx="14" cy="9" r="3.5" fill="#ffca28" />
        </svg>
      );
    case 'biye':
      return (
        <svg viewBox="0 0 28 28" width="22" height="22">
          <path d="M14 5 Q20 13 15 21 H13 Q8 13 14 5 Z" fill="#ff9800" />
          <path d="M14 10 Q17 15 14 21 Q11 15 14 10 Z" fill="#ffe082" />
          <rect x="8" y="21" width="12" height="3" rx="1" fill="#e2bf74" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" width="22" height="22">
          <circle cx="14" cy="14" r="8" fill="none" stroke="#f8e4ab" strokeWidth="1.8" />
          <circle cx="14" cy="14" r="3.5" fill="#e87a90" />
        </svg>
      );
  }
}

export default function FestivitiesSection({ assets }) {
  const [sectionRef, inView] = useInViewport('80px 0px');
  const events = WEDDING_DATA.functions;
  const total = events.length;
  const [activeIdx, setActiveIdx] = useState(3);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 390
  );
  const touchStartX = useRef(null);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx > 38) prev();
    else if (dx < -38) next();
  };

  const getRelativeOffset = (index) => {
    let diff = index - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const cardSpread = viewportWidth >= 1024 ? 290 : viewportWidth >= 680 ? 215 : 124;

  return (
    <section
      ref={sectionRef}
      className={`royal-section ${inView ? '' : 'is-paused'}`}
      aria-label="Wedding Festivities"
    >
      <h2 className={`section-heading soft-reveal ${inView ? 'visible' : ''}`}>
        Wedding Festivities
      </h2>
      <p className={`section-subheading soft-reveal ${inView ? 'visible' : ''}`}>
        Swipe or tap the arrows to explore each royal celebration
      </p>

      <div
        className="carousel-3d-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {events.map((ev, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 1;

          const translateX = offset * cardSpread;
          const scale = isCenter ? 1 : 0.84;
          const rotateY = offset * -14;
          const opacity = isCenter ? 1 : isVisible ? 0.52 : 0;
          const zIndex = isCenter ? 5 : isVisible ? 3 : 1;

          return (
            <article
              key={ev.id}
              className="festivity-card-3d"
              onClick={() => {
                if (offset === -1) prev();
                else if (offset === 1) next();
              }}
              style={{
                transform: `translate3d(${translateX}px, 0, ${isCenter ? 0 : -60}px) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                zIndex,
                pointerEvents: isVisible ? 'auto' : 'none'
              }}
            >
              {assets[ev.sceneKey] && (
                <img
                  src={assets[ev.sceneKey]}
                  alt={ev.name}
                  className="festivity-scene-img"
                />
              )}

              <div className="festivity-icon-badge" aria-hidden="true">
                <EventIcon type={ev.iconType} />
              </div>

              <div className="festivity-body">
                <h3 className="festivity-title">{ev.name}</h3>
                <p className="festivity-meta">
                  <strong>{ev.dayDate}</strong>
                </p>
                <p className="festivity-meta">Time: {ev.time}</p>
                <p className="festivity-meta">Venue: {ev.place}</p>

                <div className="dress-swatch-pill">
                  {ev.swatchColors.map((hex) => (
                    <span
                      key={hex}
                      className="swatch-dot"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <span>Attire: {ev.dressCode}</span>
                </div>
              </div>

              {assets.laalPaarStrip && (
                <img
                  src={assets.laalPaarStrip}
                  alt=""
                  style={{ width: '100%', height: 18, objectFit: 'cover', display: 'block' }}
                />
              )}
            </article>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-arrow"
          onClick={prev}
          aria-label="Previous event"
        >
          ‹
        </button>
        <div className="carousel-dots">
          {events.map((ev, i) => (
            <button
              key={ev.id}
              type="button"
              className={`carousel-dot ${i === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(i)}
              aria-label={ev.name}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-arrow"
          onClick={next}
          aria-label="Next event"
        >
          ›
        </button>
      </div>
    </section>
  );
}
