import React from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { useInViewport } from '../hooks/useInViewport';

export default function ClosingSection({ assets }) {
  const [sectionRef, inView] = useInViewport('80px 0px');

  return (
    <footer
      ref={sectionRef}
      className={`closing-section ${inView ? '' : 'is-paused'}`}
      aria-label="Closing Invitation"
    >
      <div className="closing-palace-box">
        {assets.closingRajbari && (
          <img
            src={assets.closingRajbari}
            alt="Illuminated Night Rajbari"
            className="closing-palace-img"
          />
        )}

        {/* Animated Fireworks */}
        <span
          className="firework-burst"
          style={{ top: '14%', left: '16%' }}
          aria-hidden="true"
        />
        <span
          className="firework-burst fw2"
          style={{ top: '10%', right: '18%' }}
          aria-hidden="true"
        />
        <span
          className="firework-burst fw3"
          style={{ top: '26%', left: '44%' }}
          aria-hidden="true"
        />
      </div>

      {assets.ganeshMedallion && (
        <img
          src={assets.ganeshMedallion}
          alt="Shree Ganesh"
          style={{ width: 54, height: 54, margin: '0 auto 10px', display: 'block' }}
        />
      )}

      <p
        className={`soft-reveal ${inView ? 'visible' : ''}`}
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.16rem',
          color: 'var(--gold-bright)',
          margin: '0 auto 8px',
          maxWidth: 420,
          lineHeight: 1.5
        }}
      >
        {WEDDING_DATA.closing.wishLine}
      </p>

      <h3
        style={{
          fontFamily: 'var(--font-name)',
          fontSize: '2.1rem',
          color: 'var(--ivory)',
          margin: '4px 0 4px',
          fontWeight: 400
        }}
      >
        {WEDDING_DATA.closing.familiesLine}
      </h3>

      <p
        style={{
          fontSize: '0.86rem',
          color: 'var(--gold)',
          margin: '0 0 14px'
        }}
      >
        {WEDDING_DATA.closing.subNote}
      </p>

      {assets.toporMukut && (
        <img
          src={assets.toporMukut}
          alt="Topor and Mukut"
          style={{ width: 170, height: 'auto', display: 'block', margin: '0 auto' }}
        />
      )}
    </footer>
  );
}
