import React, { useEffect, useState } from "react";
import { useAssetPreloader } from "./useAssetPreloader";
import "./LoadingScreen.css";

/**
 * Full-screen traditional loading overlay for the Nandani Weds Aditya
 * wedding invitation website.
 *
 * Mount this alongside your existing landing page, Ganesh Vandana, or
 * envelope components without modifying them. Once real assets finish
 * loading, it smoothly fades out and unmounts.
 */
export function LoadingScreen({
  coupleNames = "Nandani Weds Aditya",
  title = "शुभ विवाह",
  couplePhoto = null,
  couplePhotoAlt = "Nandani and Aditya",
  imageUrls = [],
  mediaUrls = [],
  trackDocumentImages = true,
  trackFonts = true,
  trackWindowLoad = true,
  useStreamProgress = false,
  safetyTimeoutMs = 8000,
  holdAtCompleteMs = 350,
  fadeDurationMs = 700,
  onComplete,
}) {
  // Include couplePhoto in real tracked images when provided
  const trackedImages = couplePhoto ? [couplePhoto, ...imageUrls] : imageUrls;

  const { progress, isComplete } = useAssetPreloader({
    imageUrls: trackedImages,
    mediaUrls,
    trackDocumentImages,
    trackFonts,
    trackWindowLoad,
    useStreamProgress,
    safetyTimeoutMs,
  });

  const [isLeaving, setIsLeaving] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  // Brief hold at 100% followed by a smooth fade-out and unmount.
  useEffect(() => {
    if (!isComplete) return undefined;

    const holdTimer = window.setTimeout(() => {
      setIsLeaving(true);
    }, holdAtCompleteMs);

    const unmountTimer = window.setTimeout(() => {
      setIsUnmounted(true);
      if (typeof onComplete === "function") {
        onComplete();
      }
    }, holdAtCompleteMs + fadeDurationMs);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [isComplete, holdAtCompleteMs, fadeDurationMs, onComplete]);

  // Prevent background scroll only while the loading screen is active
  useEffect(() => {
    if (isUnmounted) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isUnmounted]);

  if (isUnmounted) return null;

  return (
    <div
      className={`nw-loader${isLeaving ? " nw-loader--leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-busy={!isComplete}
      aria-label={`Loading ${coupleNames} wedding invitation`}
      style={{ transitionDuration: `${fadeDurationMs}ms` }}
    >
      <div className="nw-loader__content">
        {couplePhoto ? (
          <div className="nw-loader__portrait-wrap">
            <img
              className="nw-loader__portrait"
              src={couplePhoto}
              alt={couplePhotoAlt}
              loading="eager"
              decoding="async"
            />
          </div>
        ) : (
          <div className="nw-loader__diya" aria-hidden="true">
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <ellipse
                className="nw-loader__flame"
                cx="50"
                cy="42"
                rx="9"
                ry="18"
                fill="#F4B94D"
              />
              <ellipse
                className="nw-loader__flame nw-loader__flame--inner"
                cx="50"
                cy="46"
                rx="5"
                ry="11"
                fill="#E8961F"
              />
              <path
                d="M20 62 Q50 90 80 62 Q80 78 50 82 Q20 78 20 62 Z"
                fill="#C9A34E"
              />
              <ellipse cx="50" cy="62" rx="30" ry="8" fill="#E0B565" />
            </svg>
          </div>
        )}

        <p className="nw-loader__hindi nw-loader__ganesh">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {title && <p className="nw-loader__hindi nw-loader__title">{title}</p>}

        {coupleNames && <p className="nw-loader__couple">{coupleNames}</p>}

        <p className="nw-loader__hindi nw-loader__mantra">
          मंगलम् भगवान विष्णुः
        </p>

        <div
          className="nw-loader__track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Invitation loading progress"
        >
          <div className="nw-loader__fill" style={{ width: `${progress}%` }} />
        </div>

        <p className="nw-loader__percent">Loading {progress}%</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
