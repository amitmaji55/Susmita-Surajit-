import React, { useEffect, useState } from 'react';

export default function OpeningGate({
  ready,
  progress,
  assets,
  onStartMusic,
  onStartPetals,
  onComplete
}) {
  const [phase, setPhase] = useState('closed'); // closed -> parted -> doors -> zoom -> done

  useEffect(() => {
    if (phase === 'parted') {
      const t1 = setTimeout(() => setPhase('doors'), 650);
      return () => clearTimeout(t1);
    }
    if (phase === 'doors') {
      if (onStartPetals) onStartPetals();
      const t2 = setTimeout(() => setPhase('zoom'), 780);
      return () => clearTimeout(t2);
    }
    if (phase === 'zoom') {
      const t3 = setTimeout(() => {
        setPhase('done');
        if (onComplete) onComplete();
      }, 950);
      return () => clearTimeout(t3);
    }
    return undefined;
  }, [phase, onComplete, onStartPetals]);

  if (phase === 'done') return null;

  const handleOpen = () => {
    if (!ready || phase !== 'closed') return;
    if (onStartMusic) onStartMusic();
    setPhase('parted');
  };

  const curtainsParted = phase !== 'closed';
  const doorsOpen = phase === 'doors' || phase === 'zoom';
  const zooming = phase === 'zoom';

  return (
    <div
      className={`opening-overlay ${zooming ? 'exiting' : ''}`}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      aria-label="Tap to part the curtains"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleOpen();
      }}
    >
      {/* Rajbari Gate Stage behind the curtains */}
      <div className={`gate-stage ${zooming ? 'zooming' : ''}`}>
        {assets.gateArch && (
          <img
            src={assets.gateArch}
            alt="Royal Rajbari Entrance"
            className="gate-backdrop-img"
          />
        )}
        <div className={`gate-light-pour ${doorsOpen ? 'lit' : ''}`} />
        <div className={`gate-doors-frame ${doorsOpen ? 'open' : ''}`}>
          <div className="gate-door left">
            {assets.doorLeft && <img src={assets.doorLeft} alt="" />}
          </div>
          <div className="gate-door right">
            {assets.doorRight && <img src={assets.doorRight} alt="" />}
          </div>
        </div>
      </div>

      {/* Velvet Curtains with Gold Fringe */}
      <div className={`curtain-panel left ${curtainsParted ? 'parted' : ''}`} />
      <div className={`curtain-panel right ${curtainsParted ? 'parted' : ''}`} />

      {/* Alpona Loader / Tap Prompt */}
      {phase === 'closed' && (
        <div className="curtain-prompt">
          <div className="alpona-spinner">
            {assets.alponaLoader ? (
              <img
                src={assets.alponaLoader}
                alt="Alpona Loader"
                style={{ width: '100%', height: '100%' }}
              />
            ) : (
              <svg viewBox="0 0 120 120" width="100%" height="100%">
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#e2bf74"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                />
              </svg>
            )}
          </div>

          {!ready ? (
            <div
              style={{
                marginTop: 16,
                color: '#f8e4ab',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem'
              }}
            >
              Preparing your royal invitation... {progress}%
            </div>
          ) : (
            <div className="tap-cta-pill">Tap to part the curtains</div>
          )}
        </div>
      )}
    </div>
  );
}
