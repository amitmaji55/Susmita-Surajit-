import React, { useEffect, useRef, useState } from 'react';

const FLOWER_THEMES = [
  {
    name: 'marigold',
    outer: '#ff9800',
    inner: '#ffd54f',
    core: '#8d2b00',
    sparkle: '#ffe699'
  },
  {
    name: 'rose',
    outer: '#b81432',
    inner: '#ec4f6b',
    core: '#ffd885',
    sparkle: '#ffb3c4'
  },
  {
    name: 'lotus',
    outer: '#fff8ec',
    inner: '#f6a5b8',
    core: '#e2bf74',
    sparkle: '#fff1c1'
  },
  {
    name: 'jasmine',
    outer: '#fffdf7',
    inner: '#f4e3b5',
    core: '#c98f2b',
    sparkle: '#e2bf74'
  }
];

function BloomSvg({ theme }) {
  return (
    <svg viewBox="0 0 80 80" width="66" height="66" aria-hidden="true">
      {/* Subtle emerald leaves */}
      <path d="M40 40 Q16 26 10 40 Q18 52 40 40 Z" fill="#2e7d32" opacity="0.88" />
      <path d="M40 40 Q64 26 70 40 Q62 52 40 40 Z" fill="#388e3c" opacity="0.88" />

      {/* Outer 8 petals */}
      {Array.from({ length: 8 }, (_, idx) => (
        <ellipse
          key={`o-${idx}`}
          cx="40"
          cy="19"
          rx="8.5"
          ry="16"
          fill={theme.outer}
          stroke="#e2bf74"
          strokeWidth="0.9"
          transform={`rotate(${idx * 45} 40 40)`}
        />
      ))}

      {/* Inner 6 petals */}
      {Array.from({ length: 6 }, (_, idx) => (
        <ellipse
          key={`i-${idx}`}
          cx="40"
          cy="25"
          rx="6.2"
          ry="11"
          fill={theme.inner}
          transform={`rotate(${idx * 60 + 15} 40 40)`}
        />
      ))}

      {/* Royal gold flower center */}
      <circle cx="40" cy="40" r="7.5" fill={theme.core} stroke="#fff3c4" strokeWidth="1.4" />
      <circle cx="40" cy="40" r="2.8" fill="#fff7da" />
    </svg>
  );
}

/**
 * Click/tap anywhere on the screen to bloom an animated royal flower + petals.
 */
export default function FlowerBloomLayer() {
  const [blooms, setBlooms] = useState([]);
  const nextIdRef = useRef(1);

  useEffect(() => {
    const timers = new Set();

    const handlePointerDown = (e) => {
      const id = nextIdRef.current++;
      const theme = FLOWER_THEMES[id % FLOWER_THEMES.length];
      const baseAngle = (id * 37) % 360;

      const bloom = {
        id,
        x: e.clientX,
        y: e.clientY,
        theme,
        baseAngle
      };

      setBlooms((prev) => [...prev.slice(-13), bloom]);

      const t = setTimeout(() => {
        setBlooms((prev) => prev.filter((b) => b.id !== id));
        timers.delete(t);
      }, 1350);
      timers.add(t);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  if (blooms.length === 0) return null;

  return (
    <div className="flower-bloom-layer" aria-hidden="true">
      {blooms.map((b) => (
        <div
          key={b.id}
          className="flower-bloom-node"
          style={{ left: `${b.x}px`, top: `${b.y}px` }}
        >
          <div
            className="flower-bloom-head"
            style={{ '--bloom-rot': `${b.baseAngle}deg` }}
          >
            <BloomSvg theme={b.theme} />
          </div>

          {/* 6 floating petals & golden sparkles bursting outward */}
          {Array.from({ length: 6 }, (_, idx) => {
            const angle = (idx * 60 + (b.id % 3) * 18) * (Math.PI / 180);
            const dist = 36 + (idx % 2) * 16;
            const tx = Math.round(Math.cos(angle) * dist);
            const ty = Math.round(Math.sin(angle) * dist);
            return (
              <span
                key={idx}
                className="flower-burst-petal"
                style={{
                  backgroundColor: idx % 2 === 0 ? b.theme.outer : b.theme.sparkle,
                  '--tx': `${tx}px`,
                  '--ty': `${ty}px`
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
