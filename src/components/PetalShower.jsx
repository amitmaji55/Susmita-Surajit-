import React, { useMemo } from 'react';

const PETAL_COLORS = [
  '#ff9800', // Marigold orange
  '#ffd54f', // Marigold yellow
  '#fffdf4', // Rajanigandha ivory
  '#d8345f', // Rose crimson
  '#f48fb1'  // Soft rose
];

export default function PetalShower({ active = false, count = 26, burstMode = false }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 37) % 94) + 3;
      const delay = burstMode ? (idx % 6) * 0.08 : (idx % 10) * 0.28;
      const dur = burstMode ? 2.4 + (idx % 4) * 0.45 : 3.6 + (idx % 5) * 0.55;
      const size = 9 + (idx % 4) * 3;
      const drift = (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 11);
      const rot = (idx % 2 === 0 ? 1 : -1) * (220 + (idx % 4) * 65);
      const color = PETAL_COLORS[idx % PETAL_COLORS.length];

      return { id: idx, left, delay, dur, size, drift, rot, color };
    });
  }, [count, burstMode]);

  if (!active) return null;

  return (
    <div className="petals-layer" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-chip"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.35)}px`,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            '--dur': `${p.dur}s`,
            '--drift': `${p.drift}px`,
            '--rot': `${p.rot}deg`
          }}
        />
      ))}
    </div>
  );
}
