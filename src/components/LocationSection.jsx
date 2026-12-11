import React, { useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { useInViewport } from '../hooks/useInViewport';

export default function LocationSection({ assets }) {
  const [sectionRef, inView] = useInViewport('80px 0px');
  const [copied, setCopied] = useState(false);

  const openGoogleMaps = () => {
    window.open(WEDDING_DATA.venue.mapsUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyAddress = async () => {
    const text = WEDDING_DATA.venue.fullAddress;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`royal-section ${inView ? '' : 'is-paused'}`}
      aria-label="Venue & Directions"
    >
      <h2 className={`section-heading soft-reveal ${inView ? 'visible' : ''}`}>
        Venue &amp; Directions
      </h2>
      <p className={`section-subheading soft-reveal ${inView ? 'visible' : ''}`}>
        {WEDDING_DATA.venue.fullAddress} — Tap the parchment map for live directions
      </p>

      <div className="location-grid">
        <div
          className="map-card"
          onClick={openGoogleMaps}
          role="button"
          tabIndex={0}
          aria-label="Open La Jardin on Google Maps"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openGoogleMaps();
            }
          }}
        >
          {assets.parchmentMap && (
            <img
              src={assets.parchmentMap}
              alt="Illustrated map of La Jardin Alamganj Burdwan"
              className="map-img"
            />
          )}

          {/* Animated Route Path & Small Rajbari Pin */}
          <svg viewBox="0 0 520 360" className="map-route-overlay" aria-hidden="true">
            <path
              d="M96 82 Q175 180 265 142 Q350 105 426 112"
              fill="none"
              stroke="#8c1625"
              strokeWidth="4.5"
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
            <circle cx="96" cy="82" r="7" fill="#8c1625" stroke="#fbf0d5" strokeWidth="2" />
            <circle cx="265" cy="142" r="5" fill="#d97706" className="route-dot" />
          </svg>

          <div className="map-pin-badge">
            <svg viewBox="0 0 44 48" width="36" height="40">
              <path
                d="M22 2 C32 2 40 10 40 20 C40 31 22 46 22 46 C22 46 4 31 4 20 C4 10 12 2 22 2 Z"
                fill="#7c1224"
                stroke="#e2bf74"
                strokeWidth="2.5"
              />
              <path d="M13 24 L13 17 L22 11 L31 17 L31 24 Z" fill="#f8e4ab" />
              <rect x="19" y="18" width="6" height="6" fill="#5c0d1a" />
            </svg>
            <span className="map-pin-label">{WEDDING_DATA.venue.name}</span>
          </div>
        </div>

        <div className="location-info-card">
          <h3 className="location-venue-title">{WEDDING_DATA.venue.name}</h3>
          <p className="location-venue-sub">{WEDDING_DATA.venue.area}</p>
          <p className="location-venue-desc">
            Conveniently reachable from Burdwan Railway Station via G.T. Road towards Alamganj.
          </p>

          <div className="map-actions">
            <a
              href={WEDDING_DATA.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="royal-btn"
            >
              <span>📍</span>
              <span>Get Directions</span>
            </a>

            <button
              type="button"
              className="royal-btn"
              onClick={handleCopyAddress}
            >
              <span>{copied ? '✓' : '📋'}</span>
              <span>{copied ? 'Copied!' : 'Copy Address'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
