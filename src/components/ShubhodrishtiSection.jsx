import React, { useEffect, useRef, useState } from 'react';
import { useInViewport } from '../hooks/useInViewport';

export default function ShubhodrishtiSection({ assets }) {
  const [sectionRef, inView] = useInViewport('-10% 0px');
  const [revealed, setRevealed] = useState(false);
  const autoOpenedOnce = useRef(false);

  useEffect(() => {
    if (inView && !autoOpenedOnce.current) {
      autoOpenedOnce.current = true;
      const timer = setTimeout(() => setRevealed(true), 520);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [inView]);

  const toggleLeaves = () => {
    setRevealed((prev) => !prev);
  };

  return (
    <section
      ref={sectionRef}
      className={`royal-section ${inView ? '' : 'is-paused'}`}
      aria-label="Shubhodrishti"
    >
      <h2 className={`section-heading soft-reveal ${inView ? 'visible' : ''}`}>
        Shubhodrishti
      </h2>
      <p className={`section-subheading soft-reveal ${inView ? 'visible' : ''}`}>
        In the sacred Thakur Dalan, as the betel leaves part to reveal the bride&apos;s first auspicious glance
      </p>

      <div
        className="dalan-stage"
        onClick={toggleLeaves}
        role="button"
        tabIndex={0}
        aria-pressed={revealed}
        aria-label="Tap to reveal or hide Shubhodrishti"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleLeaves();
          }
        }}
      >
        {assets.thakurDalan && (
          <img
            src={assets.thakurDalan}
            alt="Thakur Dalan"
            className="dalan-bg"
          />
        )}

        {/* Hanging Jhumars inside Thakur Dalan */}
        {assets.jhumar && (
          <div className="dalan-jhumars" aria-hidden="true">
            <img src={assets.jhumar} alt="" className="dalan-jhumar" />
            <img
              src={assets.jhumar}
              alt=""
              className="dalan-jhumar"
              style={{ animationDelay: '0.8s' }}
            />
          </div>
        )}

        {/* Cartoon Groom & Bride */}
        <div className="dalan-couple-row">
          {/* GROOM: Topor, Dhoti-Panjabi, Rajanigandha Mala */}
          <div className="character-wrap groom">
            <svg viewBox="0 0 180 250" width="100%" height="auto">
              {/* Sholar Topor */}
              <path d="M90 12 L106 58 L74 58 Z" fill="#fffdf6" stroke="#e2bf74" strokeWidth="2" />
              <ellipse cx="90" cy="60" rx="34" ry="10" fill="#fbf4e4" stroke="#e2bf74" strokeWidth="2" />
              <path d="M58 60 Q90 48 122 60" fill="none" stroke="#b5172c" strokeWidth="2" />
              <circle cx="90" cy="12" r="4" fill="#e2bf74" />

              {/* Hair & Ears */}
              <path d="M62 68 Q90 54 118 68 L116 86 Q90 74 64 86 Z" fill="#1e1417" />
              <circle cx="62" cy="95" r="6" fill="#d99f77" />
              <circle cx="118" cy="95" r="6" fill="#d99f77" />

              {/* Groom Face */}
              <ellipse cx="90" cy="96" rx="26" ry="29" fill="#e5af89" />
              {/* Eyebrows */}
              <path d="M72 86 Q79 82 84 86" fill="none" stroke="#1e1417" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M96 86 Q101 82 108 86" fill="none" stroke="#1e1417" strokeWidth="2.4" strokeLinecap="round" />
              {/* Blinking Eyes */}
              <g className="eye-blink">
                <ellipse cx="78" cy="93" rx="4" ry="3.2" fill="#1e1417" />
                <circle cx="79.2" cy="92" r="1.1" fill="#ffffff" />
                <ellipse cx="102" cy="93" rx="4" ry="3.2" fill="#1e1417" />
                <circle cx="103.2" cy="92" r="1.1" fill="#ffffff" />
              </g>
              {/* Chandan bindi & gentle smile */}
              <circle cx="90" cy="79" r="2.2" fill="#fff7e2" />
              <path d="M88 100 Q90 103 92 100" fill="none" stroke="#b97b56" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M81 109 Q90 116 99 109" fill="none" stroke="#852c2b" strokeWidth="2.4" strokeLinecap="round" />

              {/* Silk Panjabi & Dhoti */}
              <rect x="82" y="122" width="16" height="14" fill="#d99f77" />
              <path d="M46 136 Q90 124 134 136 L142 206 L38 206 Z" fill="#fbf1dc" stroke="#e2bf74" strokeWidth="2" />
              {/* Gold Placket & Uttariya */}
              <line x1="90" y1="134" x2="90" y2="178" stroke="#d4a23c" strokeWidth="3" />
              <path d="M56 135 Q74 176 62 216" fill="none" stroke="#9e1326" strokeWidth="11" strokeLinecap="round" opacity="0.88" />
              <path d="M56 135 Q74 176 62 216" fill="none" stroke="#e2bf74" strokeWidth="2" strokeLinecap="round" />
              {/* Dhoti folds */}
              <path d="M46 204 L134 204 L130 245 L50 245 Z" fill="#fffaf0" stroke="#e2bf74" strokeWidth="1.5" />
              <path d="M90 204 L84 244 M98 204 L104 244" stroke="#d6b479" strokeWidth="1.5" />

              {/* Rajanigandha Mala */}
              <path d="M68 134 Q90 198 112 134" fill="none" stroke="#fffdf7" strokeWidth="9" strokeLinecap="round" />
              <path d="M68 134 Q90 198 112 134" fill="none" stroke="#e2bf74" strokeWidth="2" strokeDasharray="3 6" />
              <circle cx="90" cy="166" r="5.5" fill="#d8345f" />
            </svg>
          </div>

          {/* BRIDE: Red Banarasi, Mukut, Chandan Dots, Nath, Shakha-Pola & Paan Leaves */}
          <div className="character-wrap bride">
            <svg viewBox="0 0 180 250" width="100%" height="auto">
              {/* Red Banarasi Ghomta Veil */}
              <path d="M48 76 Q90 36 132 76 L144 198 L36 198 Z" fill="#9e1326" stroke="#e2bf74" strokeWidth="2.5" />
              {/* Bride Mukut */}
              <path d="M60 66 Q90 22 120 66 Z" fill="#fffdf6" stroke="#e2bf74" strokeWidth="2" />
              <circle cx="90" cy="30" r="4.5" fill="#e2bf74" />
              <circle cx="72" cy="48" r="2.6" fill="#c82337" />
              <circle cx="108" cy="48" r="2.6" fill="#c82337" />

              {/* Hair & Sindoor */}
              <path d="M63 72 Q90 56 117 72 L117 88 Q90 76 63 88 Z" fill="#181013" />
              <line x1="90" y1="62" x2="90" y2="70" stroke="#e51c23" strokeWidth="3.5" strokeLinecap="round" />

              {/* Bride Face */}
              <ellipse cx="90" cy="98" rx="25" ry="27" fill="#ecc09e" />
              {/* Gold Tikli / Maangtika */}
              <line x1="90" y1="66" x2="90" y2="76" stroke="#f7e3a8" strokeWidth="2" />
              <circle cx="90" cy="77" r="3.4" fill="#f7e3a8" stroke="#9e1326" strokeWidth="1" />

              {/* Bengali Chandan Dots above brows & cheeks */}
              {[72, 78, 84, 96, 102, 108].map((cx, i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={81 + (i === 2 || i === 3 ? 2 : 0)}
                  r="1.5"
                  fill={i % 2 === 0 ? '#fffdf8' : '#d62839'}
                />
              ))}
              <circle cx="90" cy="84" r="3.2" fill="#d62839" />

              {/* Kajal Eyes with Blink */}
              <g className="eye-blink">
                <ellipse cx="78" cy="95" rx="4.5" ry="3.3" fill="#191114" />
                <path d="M72 94 Q78 90 84 94" fill="none" stroke="#191114" strokeWidth="1.5" />
                <circle cx="79.2" cy="94" r="1.1" fill="#ffffff" />
                <ellipse cx="102" cy="95" rx="4.5" ry="3.3" fill="#191114" />
                <path d="M96 94 Q102 90 108 94" fill="none" stroke="#191114" strokeWidth="1.5" />
                <circle cx="103.2" cy="94" r="1.1" fill="#ffffff" />
              </g>

              {/* Nose Ring (Nath) & Smile */}
              <circle cx="84" cy="104" r="4.6" fill="none" stroke="#f7e3a8" strokeWidth="1.6" />
              <path d="M82 112 Q90 118 98 112" fill="none" stroke="#b11c30" strokeWidth="2.4" strokeLinecap="round" />

              {/* Gold Necklace & Red Banarasi Saree */}
              <path d="M74 128 Q90 142 106 128" fill="none" stroke="#f7e3a8" strokeWidth="3.2" />
              <path d="M44 136 Q90 124 136 136 L142 245 L38 245 Z" fill="#a81226" stroke="#e2bf74" strokeWidth="2" />
              {/* Gold Zari Aanchal */}
              <path d="M46 144 L132 232" stroke="#e2bf74" strokeWidth="9" opacity="0.72" />
              <path d="M46 144 L132 232" stroke="#f8e4ab" strokeWidth="2" strokeDasharray="4 4" />

              {/* Rajanigandha Mala */}
              <path d="M68 134 Q90 190 112 134" fill="none" stroke="#fffdf7" strokeWidth="8" strokeLinecap="round" />
              <circle cx="90" cy="162" r="5" fill="#d8345f" />

              {/* Hands with Shakha-Pola bangles */}
              <circle cx="64" cy="168" r="7" fill="#ecc09e" />
              <circle cx="116" cy="168" r="7" fill="#ecc09e" />
              <rect x="57" y="172" width="14" height="4" rx="2" fill="#ffffff" />
              <rect x="57" y="176" width="14" height="4" rx="2" fill="#d62839" />
              <rect x="109" y="172" width="14" height="4" rx="2" fill="#ffffff" />
              <rect x="109" y="176" width="14" height="4" rx="2" fill="#d62839" />
            </svg>

            {/* Paan Leaves covering / revealing Bride's Face */}
            <div className={`paan-leaves-overlay ${revealed ? 'revealed' : ''}`}>
              <svg viewBox="0 0 60 80" className="paan-leaf left">
                <path
                  d="M30 4 C54 20 56 54 30 76 C4 54 6 20 30 4 Z"
                  fill="#2d7a36"
                  stroke="#e2bf74"
                  strokeWidth="1.5"
                />
                <path
                  d="M30 8 L30 74 M30 26 L44 36 M30 42 L46 52 M30 26 L16 36 M30 42 L14 52"
                  stroke="#69b86c"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
              <svg viewBox="0 0 60 80" className="paan-leaf right">
                <path
                  d="M30 4 C54 20 56 54 30 76 C4 54 6 20 30 4 Z"
                  fill="#266a2e"
                  stroke="#e2bf74"
                  strokeWidth="1.5"
                />
                <path
                  d="M30 8 L30 74 M30 26 L44 36 M30 42 L46 52 M30 26 L16 36 M30 42 L14 52"
                  stroke="#69b86c"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="dalan-hint-pill">
          {revealed ? 'Tap to cover with paan leaves' : 'Tap to reveal Shubhodrishti'}
        </div>
      </div>
    </section>
  );
}
