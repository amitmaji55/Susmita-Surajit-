import React, { useEffect, useRef } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

let ytApiPromise = null;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      resolve(window.YT);
    };

    const existing = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }

    // Safety fallback if network blocks YouTube API
    setTimeout(() => resolve(window.YT || null), 5000);
  });

  return ytApiPromise;
}

/**
 * Persistent YouTube + optional local MP3 song player.
 * Lives outside the modal so the wedding song keeps playing while scrolling,
 * and opens inside the modal visually when the user clicks "আমাদের গান".
 */
export default function MusicModal({
  open,
  onClose,
  isPlaying,
  setIsPlaying,
  playTriggerCount,
  embedError,
  setEmbedError
}) {
  const playerRef = useRef(null);
  const playerHostRef = useRef(null);
  const localAudioRef = useRef(null);
  const hasLocalMp3 = useRef(false);

  // Check if user dropped /public/audio/song.mp3
  useEffect(() => {
    const audio = new Audio(WEDDING_DATA.song.localMp3);
    audio.loop = true;
    audio.preload = 'metadata';
    const onCanPlay = () => {
      hasLocalMp3.current = true;
      localAudioRef.current = audio;
    };
    const onErr = () => {
      hasLocalMp3.current = false;
    };
    audio.addEventListener('canplaythrough', onCanPlay, { once: true });
    audio.addEventListener('error', onErr, { once: true });
    return () => {
      audio.pause();
      audio.removeEventListener('canplaythrough', onCanPlay);
      audio.removeEventListener('error', onErr);
    };
  }, []);

  // Initialize persistent YouTube Player once
  useEffect(() => {
    let mounted = true;
    loadYouTubeIframeApi().then((YT) => {
      if (!mounted || !YT || !YT.Player || !playerHostRef.current || playerRef.current) {
        return;
      }
      playerRef.current = new YT.Player(playerHostRef.current, {
        videoId: WEDDING_DATA.song.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          rel: 0,
          loop: 1,
          playlist: WEDDING_DATA.song.youtubeId,
          playsinline: 1,
          modestbranding: 1
        },
        events: {
          onStateChange: (event) => {
            if (!mounted) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === 1) setIsPlaying(true);
            else if (event.data === 2 || event.data === 0) setIsPlaying(false);
          },
          onError: () => {
            if (mounted) {
              setEmbedError(true);
              setIsPlaying(false);
            }
          }
        }
      });
    });

    return () => {
      mounted = false;
    };
  }, [setEmbedError, setIsPlaying]);

  // Respond to curtain tap / FAB auto-start trigger
  useEffect(() => {
    if (playTriggerCount === 0) return;

    if (hasLocalMp3.current && localAudioRef.current) {
      localAudioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      return;
    }

    const player = playerRef.current;
    if (player && typeof player.playVideo === 'function') {
      try {
        player.unMute?.();
        player.setVolume?.(85);
        player.playVideo();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [playTriggerCount, setIsPlaying]);

  const togglePlayback = () => {
    if (hasLocalMp3.current && localAudioRef.current) {
      if (isPlaying) {
        localAudioRef.current.pause();
        setIsPlaying(false);
      } else {
        localAudioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      return;
    }

    const player = playerRef.current;
    if (!player) return;
    try {
      if (isPlaying) {
        player.pauseVideo?.();
        setIsPlaying(false);
      } else {
        player.unMute?.();
        player.playVideo?.();
        setIsPlaying(true);
      }
    } catch {
      // Ignore if YT player isn't ready yet
    }
  };

  return (
    <div
      className={`music-modal-backdrop ${open ? 'is-open' : 'is-hidden'}`}
      onClick={onClose}
      role="dialog"
      aria-modal={open}
      aria-hidden={!open}
      aria-label="Our Wedding Song"
    >
      <div className="music-modal-card" onClick={(e) => e.stopPropagation()}>
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.28rem',
            color: 'var(--gold-bright)',
            margin: '0 0 4px'
          }}
        >
          {WEDDING_DATA.song.title}
        </h3>
        <p style={{ fontSize: '0.84rem', color: 'var(--ivory-soft)', margin: 0 }}>
          {WEDDING_DATA.song.subtitle}
        </p>

        <div className="yt-frame-wrap">
          <div ref={playerHostRef} style={{ width: '100%', height: '100%' }} />
        </div>

        {embedError && (
          <p style={{ fontSize: '0.78rem', color: '#ffd08a', margin: '0 0 10px' }}>
            If embedded playback is blocked by your browser, tap &ldquo;Open on YouTube&rdquo; below.
          </p>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="royal-btn" onClick={togglePlayback}>
            <span>{isPlaying ? '⏸' : '▶'}</span>
            <span>{isPlaying ? 'Pause Song' : 'Play Song'}</span>
          </button>

          <a
            href={WEDDING_DATA.song.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="royal-btn"
          >
            <span>🎵</span>
            <span>Open on YouTube</span>
          </a>

          <button type="button" className="royal-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
