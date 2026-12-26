import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

/**
 * Optional user-initiated background music control.
 * - Starts paused (never autoplays).
 * - If `src` is provided, plays that licensed audio file in a loop.
 * - Otherwise uses a soft, gentle Web Audio API harmonic drone placeholder
 *   so there are no broken network requests or console errors.
 */
function MusicPlayer({ src, label = "Royal Wedding Music" }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef(null);
  const synthRef = useRef(null);

  const stopSynth = () => {
    const active = synthRef.current;
    if (!active) return;
    try {
      active.master.gain.cancelScheduledValues(active.ctx.currentTime);
      active.master.gain.linearRampToValueAtTime(
        0.0001,
        active.ctx.currentTime + 0.35,
      );
      setTimeout(() => {
        active.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // Oscillator may already be stopped
          }
        });
        active.ctx.close().catch(() => {});
      }, 420);
    } catch {
      // Ignore Web Audio teardown issues
    }
    synthRef.current = null;
  };

  const startSynth = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      setHasError(true);
      return false;
    }
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 1.2);
    master.connect(ctx.destination);

    // Warm tanpura-inspired fifth chord (Sa-Pa-Sa)
    const freqs = [146.83, 220.0, 293.66];
    const oscillators = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(idx === 2 ? 0.25 : 0.45, ctx.currentTime);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      return osc;
    });

    synthRef.current = { ctx, master, oscillators };
    return true;
  };

  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      stopSynth();
      if (audioEl) {
        audioEl.pause();
      }
    };
  }, []);

  const togglePlayback = async () => {
    if (isPlaying) {
      if (src && audioRef.current) {
        audioRef.current.pause();
      } else {
        stopSynth();
      }
      setIsPlaying(false);
      return;
    }

    setHasError(false);

    if (src && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
        setIsPlaying(false);
      }
    } else {
      const ok = startSynth();
      if (ok) {
        setIsPlaying(true);
      }
    }
  };

  return (
    <div
      className="music-player"
      role="region"
      aria-label="Background music controls"
    >
      {src && (
        <audio
          ref={audioRef}
          src={src}
          loop
          preload="none"
          onError={() => {
            setHasError(true);
            setIsPlaying(false);
          }}
        />
      )}

      <button
        type="button"
        className={`music-player__btn ${isPlaying ? "music-player__btn--playing" : ""}`}
        onClick={togglePlayback}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
        title={
          hasError
            ? "Audio unavailable in this browser"
            : isPlaying
              ? "Pause Music"
              : `${label} — Click to Play`
        }
      >
        <span className="music-player__icon" aria-hidden="true">
          {isPlaying ? <Pause size={15} /> : <Play size={15} />}
        </span>
        <span className="music-player__meta">
          <span className="music-player__state">
            {isPlaying ? "Playing" : "Music"}
          </span>
          {isPlaying ? (
            <Volume2 size={13} aria-hidden="true" />
          ) : (
            <VolumeX size={13} aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}

export default MusicPlayer;
