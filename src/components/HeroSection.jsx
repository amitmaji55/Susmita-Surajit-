import React, { useEffect, useMemo, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { splitBengaliGraphemes } from '../utils/bengali';
import { useInViewport } from '../hooks/useInViewport';

export default function HeroSection({ assets, startTyping, onScrollDown }) {
  const [sectionRef, inView] = useInViewport('40px 0px', true);

  const groomGraphemes = useMemo(
    () => splitBengaliGraphemes(WEDDING_DATA.groom.name),
    []
  );
  const brideGraphemes = useMemo(
    () => splitBengaliGraphemes(WEDDING_DATA.bride.name),
    []
  );

  const [typedGroomCount, setTypedGroomCount] = useState(0);
  const [typedBrideCount, setTypedBrideCount] = useState(0);

  useEffect(() => {
    if (!startTyping) return undefined;

    let groomIdx = 0;
    let brideIdx = 0;
    let brideTimer = null;

    const groomTimer = setInterval(() => {
      groomIdx += 1;
      setTypedGroomCount(groomIdx);
      if (groomIdx >= groomGraphemes.length) {
        clearInterval(groomTimer);
        brideTimer = setInterval(() => {
          brideIdx += 1;
          setTypedBrideCount(brideIdx);
          if (brideIdx >= brideGraphemes.length) {
            clearInterval(brideTimer);
          }
        }, 115);
      }
    }, 115);

    return () => {
      clearInterval(groomTimer);
      if (brideTimer) clearInterval(brideTimer);
    };
  }, [startTyping, groomGraphemes.length, brideGraphemes.length]);

  const typedGroom = startTyping
    ? groomGraphemes.slice(0, typedGroomCount).join('')
    : '';
  const typedBride = startTyping
    ? brideGraphemes.slice(0, typedBrideCount).join('')
    : '';

  return (
    <section
      ref={sectionRef}
      className={`hero-screen ${inView ? '' : 'is-paused'}`}
      aria-label="Wedding Invitation Cover"
    >
      {/* Night Rajbari Top Scene */}
      <div className="hero-rajbari-wrap">
        {assets.rajbariHero && (
          <img
            src={assets.rajbariHero}
            alt="Illuminated Night Rajbari"
            className="hero-rajbari-img"
          />
        )}

        {/* Twinkling Fairy Lights */}
        <div className="fairy-lights-row" aria-hidden="true">
          {Array.from({ length: 14 }, (_, idx) => (
            <span key={idx} className="fairy-bulb" />
          ))}
        </div>

        {/* Rising Fanush Lanterns */}
        <div className="fanush-sky" aria-hidden="true">
          {[
            { left: '14%', dur: '8.5s', delay: '0s', fx: '14px' },
            { left: '34%', dur: '10.2s', delay: '2.2s', fx: '-12px' },
            { left: '66%', dur: '9.4s', delay: '1.1s', fx: '16px' },
            { left: '84%', dur: '11s', delay: '3.5s', fx: '-18px' }
          ].map((f, i) => (
            <span
              key={i}
              className="fanush-lantern"
              style={{
                left: f.left,
                animationDelay: f.delay,
                '--fdur': f.dur,
                '--fx': f.fx
              }}
            />
          ))}
        </div>

        <div className="hero-rajbari-fade" />
      </div>

      {/* Arched Velvet Plaque */}
      <div className="hero-plaque-wrap">
        <div className="velvet-arch-plaque">
          {assets.ganeshMedallion && (
            <img
              src={assets.ganeshMedallion}
              alt="Shree Ganesh"
              className="ganesh-badge"
            />
          )}

          <div className="invocation-text">{WEDDING_DATA.invocation}</div>
          <div className="blessings-text">{WEDDING_DATA.blessingsLine}</div>

          <h1 className="couple-name" aria-label={WEDDING_DATA.groom.name}>
            {typedGroom || '\u00A0'}
          </h1>
          <p className="parents-line">{WEDDING_DATA.groom.parentsLine}</p>

          <div className="shankha-divider">
            {assets.shankhaLeft && <img src={assets.shankhaLeft} alt="" />}
            <span className="shankha-o">&amp;</span>
            {assets.shankhaRight && <img src={assets.shankhaRight} alt="" />}
          </div>

          <h2 className="couple-name" aria-label={WEDDING_DATA.bride.name}>
            {typedBride || '\u00A0'}
          </h2>
          <p className="parents-line">{WEDDING_DATA.bride.parentsLine}</p>

          <p className="invite-line">{WEDDING_DATA.inviteLine}</p>

          <div className="shubho-bibaho-tag">{WEDDING_DATA.shubhoBibaho}</div>
          <div className="hero-date-line">
            {WEDDING_DATA.weddingDate.shortDateTime} • {WEDDING_DATA.venue.name}
          </div>
        </div>

        <button
          type="button"
          className="scroll-down-btn"
          onClick={onScrollDown}
          aria-label="Scroll down"
        >
          <span>Scroll Down</span>
          <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>⌄</span>
        </button>
      </div>
    </section>
  );
}
