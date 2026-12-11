import React, { useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { getCountdownParts } from '../utils/bengali';
import { useInViewport } from '../hooks/useInViewport';

export default function SaveDateSection({ assets, onBurstPetals }) {
  const [sectionRef, inView] = useInViewport('80px 0px');
  const [unrolled, setUnrolled] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    getCountdownParts(WEDDING_DATA.weddingDate.countdownTargetIso)
  );
  const dragStartY = useRef(null);

  useEffect(() => {
    if (!inView) return undefined;
    setCountdown(getCountdownParts(WEDDING_DATA.weddingDate.countdownTargetIso));
    const id = setInterval(() => {
      setCountdown(getCountdownParts(WEDDING_DATA.weddingDate.countdownTargetIso));
    }, 1000);
    return () => clearInterval(id);
  }, [inView]);

  const openScroll = () => {
    if (!unrolled) {
      setUnrolled(true);
      if (onBurstPetals) onBurstPetals();
    } else {
      setUnrolled(false);
    }
  };

  const handlePointerDown = (e) => {
    dragStartY.current = e.clientY;
  };

  const handlePointerUp = (e) => {
    if (dragStartY.current === null) return;
    const delta = e.clientY - dragStartY.current;
    dragStartY.current = null;
    if (delta > 18 && !unrolled) {
      setUnrolled(true);
      if (onBurstPetals) onBurstPetals();
    } else if (Math.abs(delta) < 10) {
      openScroll();
    }
  };

  const handleAddToCalendar = () => {
    const { calendarStartUtc, calendarEndUtc } = WEDDING_DATA.weddingDate;
    const title = encodeURIComponent('Shubho Bibaho — Surajit & Susmita');
    const details = encodeURIComponent(
      `Wedding of ${WEDDING_DATA.groom.name} & ${WEDDING_DATA.bride.name}. ${WEDDING_DATA.weddingDate.shubhoLagna}`
    );
    const location = encodeURIComponent(WEDDING_DATA.venue.fullAddress);

    // Download .ics for native iOS/Android Calendar compatibility
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Surajit Susmita Wedding//EN',
      'BEGIN:VEVENT',
      `DTSTART:${calendarStartUtc}`,
      `DTEND:${calendarEndUtc}`,
      'SUMMARY:Shubho Bibaho — Surajit & Susmita',
      `DESCRIPTION:Wedding of ${WEDDING_DATA.groom.name} & ${WEDDING_DATA.bride.name} (${WEDDING_DATA.weddingDate.shubhoLagna})`,
      `LOCATION:${WEDDING_DATA.venue.fullAddress}`,
      `URL:${WEDDING_DATA.venue.mapsUrl}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    try {
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'surajit-susmita-wedding.ics';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${calendarStartUtc}/${calendarEndUtc}&details=${details}&location=${location}`;
      window.open(gcalUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`royal-section ${inView ? '' : 'is-paused'}`}
      aria-label="Save the Date"
    >
      <h2 className={`section-heading soft-reveal ${inView ? 'visible' : ''}`}>
        Save the Date
      </h2>
      <p className={`section-subheading soft-reveal ${inView ? 'visible' : ''}`}>
        Pull or tap the royal ivory scroll to unveil the auspicious wedding date
      </p>

      <div className="scroll-widget">
        <div className="gold-rod" />

        <div
          className={`scroll-paper-frame ${unrolled ? 'unrolled' : ''}`}
          onClick={openScroll}
          role="button"
          tabIndex={0}
          aria-expanded={unrolled}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openScroll();
            }
          }}
        >
          {assets.laalPaarStrip && (
            <img src={assets.laalPaarStrip} alt="" className="scroll-laal-paar" />
          )}

          <div className="scroll-inner">
            {assets.scrollGaneshHeader && (
              <img
                src={assets.scrollGaneshHeader}
                alt="Ganesh Vandana"
                style={{ width: '78%', maxWidth: 240, display: 'block', margin: '0 auto 4px' }}
              />
            )}

            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.88rem',
                color: '#7a1021',
                fontWeight: 600
              }}
            >
              {WEDDING_DATA.invocation}
            </div>

            <div
              style={{
                fontFamily: 'var(--font-name)',
                fontSize: '2.05rem',
                color: '#5c0d1a',
                margin: '4px 0 2px'
              }}
            >
              {WEDDING_DATA.weddingDate.displayDate}
            </div>

            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.96rem',
                color: '#821426',
                fontWeight: 600
              }}
            >
              {WEDDING_DATA.weddingDate.displayDay} • {WEDDING_DATA.weddingDate.shubhoLagna}
            </div>

            <div
              style={{
                marginTop: 8,
                paddingTop: 8,
                borderTop: '1px dashed rgba(130, 20, 38, 0.35)',
                fontSize: '0.84rem',
                color: '#4c0d17'
              }}
            >
              Venue: <strong>{WEDDING_DATA.venue.name}</strong> — {WEDDING_DATA.venue.area}
            </div>
          </div>

          {assets.laalPaarStrip && (
            <img src={assets.laalPaarStrip} alt="" className="scroll-laal-paar" />
          )}
        </div>

        <div
          className="scroll-pull-handle"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div className="scroll-roll-bar" />
          <div className="scroll-tassel">
            <span className="tassel-bead" />
            <span className="tassel-threads" />
          </div>

          {!unrolled && (
            <div className="finger-guide">
              <span aria-hidden="true">👇</span>
              <span>Pull or tap to unroll</span>
            </div>
          )}
        </div>

        {/* Single-Line Live Countdown */}
        <div className="countdown-strip" aria-label="Wedding Countdown">
          <div className="cd-unit">
            <span className="cd-num">{countdown.days}</span>
            <span className="cd-label">Days</span>
          </div>
          <span className="cd-sep">:</span>
          <div className="cd-unit">
            <span className="cd-num">{countdown.hours}</span>
            <span className="cd-label">Hours</span>
          </div>
          <span className="cd-sep">:</span>
          <div className="cd-unit">
            <span className="cd-num">{countdown.minutes}</span>
            <span className="cd-label">Mins</span>
          </div>
          <span className="cd-sep">:</span>
          <div className="cd-unit">
            <span className="cd-num">{countdown.seconds}</span>
            <span className="cd-label">Secs</span>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <button
            type="button"
            className="royal-btn"
            onClick={handleAddToCalendar}
          >
            <span>📅</span>
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>
    </section>
  );
}
