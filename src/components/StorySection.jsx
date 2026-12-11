import React, { useRef, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { useInViewport } from '../hooks/useInViewport';

export default function StorySection({ assets, availablePhotos }) {
  const [sectionRef, inView] = useInViewport('80px 0px');
  const stories = WEDDING_DATA.storyPhotos;
  const [idx, setIdx] = useState(0);
  const touchStartX = useRef(null);

  const prev = () => setIdx((i) => (i - 1 + stories.length) % stories.length);
  const next = () => setIdx((i) => (i + 1) % stories.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx > 36) prev();
    else if (dx < -36) next();
  };

  const current = stories[idx];
  const imgSrc = availablePhotos[current.id] || assets[current.fallbackKey];

  return (
    <section
      ref={sectionRef}
      className={`royal-section ${inView ? '' : 'is-paused'}`}
      aria-label="Our Story"
    >
      <h2 className={`section-heading soft-reveal ${inView ? 'visible' : ''}`}>
        Our Story
      </h2>
      <p className={`section-subheading soft-reveal ${inView ? 'visible' : ''}`}>
        Cherished moments framed inside golden Rajbari jharokha arches
      </p>

      <div
        className="jharokha-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="jharokha-frame">
          <div className="jharokha-inner">
            {imgSrc && (
              <img
                src={imgSrc}
                alt={current.title}
                className="jharokha-photo"
              />
            )}
            <div className="jharokha-caption">
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.12rem',
                  color: 'var(--gold-bright)',
                  margin: '0 0 4px'
                }}
              >
                {current.title}
              </h3>
              <p
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--ivory-soft)',
                  margin: 0,
                  lineHeight: 1.45
                }}
              >
                {current.caption}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="carousel-controls" style={{ marginTop: 14 }}>
        <button
          type="button"
          className="carousel-arrow"
          onClick={prev}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <div className="carousel-dots">
          {stories.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`carousel-dot ${i === idx ? 'active' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={item.title}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-arrow"
          onClick={next}
          aria-label="Next photo"
        >
          ›
        </button>
      </div>
    </section>
  );
}
