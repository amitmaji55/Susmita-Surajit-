import React from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { useInViewport } from '../hooks/useInViewport';

export default function BoubhatSection({ assets }) {
  const [sectionRef, inView] = useInViewport('80px 0px');
  const b = WEDDING_DATA.boubhatHighlight;

  return (
    <section
      ref={sectionRef}
      className={`royal-section ${inView ? '' : 'is-paused'}`}
      aria-label="Boubhat & Reception"
    >
      <div className="jalsaghar-card">
        {assets.jalsagharBackdrop && (
          <img
            src={assets.jalsagharBackdrop}
            alt="Jalsaghar"
            className="jalsaghar-bg"
          />
        )}

        {/* Swinging Chandelier */}
        {assets.jhumar && (
          <img
            src={assets.jhumar}
            alt=""
            className="jalsaghar-chandelier"
          />
        )}

        {/* Golden Sparkles */}
        {[
          { top: '18%', left: '16%', delay: '0s' },
          { top: '26%', left: '80%', delay: '0.7s' },
          { top: '42%', left: '24%', delay: '1.3s' },
          { top: '38%', left: '72%', delay: '0.4s' }
        ].map((sp, i) => (
          <span
            key={i}
            className="jalsaghar-sparkle"
            style={{ top: sp.top, left: sp.left, animationDelay: sp.delay }}
            aria-hidden="true"
          />
        ))}

        {/* Blooming Rajanigandha Corners inside Jalsaghar */}
        {assets.filigreeCorner && (
          <>
            <img
              src={assets.filigreeCorner}
              alt=""
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: 86,
                opacity: 0.9,
                zIndex: 2,
                pointerEvents: 'none'
              }}
            />
            <img
              src={assets.filigreeCorner}
              alt=""
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 86,
                opacity: 0.9,
                transform: 'scaleX(-1)',
                zIndex: 2,
                pointerEvents: 'none'
              }}
            />
          </>
        )}

        <div className="jalsaghar-content">
          <h2 className={`section-heading soft-reveal ${inView ? 'visible' : ''}`}>
            {b.title}
          </h2>
          <p
            style={{
              fontSize: '0.84rem',
              color: 'var(--gold)',
              margin: '0 0 10px'
            }}
          >
            {b.subtitle}
          </p>
          <p style={{ margin: '4px 0', fontSize: '0.92rem', color: 'var(--ivory)' }}>
            <strong>{b.dayDate}</strong> • {b.time}
          </p>
          <p style={{ margin: '4px 0', fontSize: '0.84rem', color: 'var(--ivory-soft)' }}>
            Venue: {b.place}
          </p>
          <p style={{ margin: '10px 0 0', fontSize: '0.8rem', color: 'var(--ivory-soft)', lineHeight: 1.5 }}>
            {b.note}
          </p>
        </div>
      </div>
    </section>
  );
}
