import { useEffect, useRef, useState } from "react";

/**
 * Tracks real browser loading progress for fonts, images, audio/video,
 * and document readiness — without fabricated/random percentage jumps.
 *
 * Each tracked task contributes to the real completion percentage (0–100).
 * For explicitly provided fetchable media URLs, byte-level progress via
 * ReadableStream is used when Content-Length is exposed by the server.
 */
export function useAssetPreloader({
  imageUrls = [],
  mediaUrls = [],
  trackDocumentImages = true,
  trackFonts = true,
  trackWindowLoad = true,
  useStreamProgress = false,
  safetyTimeoutMs = 8000,
  enabled = true,
} = {}) {
  const [state, setState] = useState({
    progress: 0,
    loadedCount: 0,
    totalCount: 1,
    isComplete: false,
    timedOut: false,
  });

  // Keep array props stable by serializing their entries for effect deps.
  const imageKey = imageUrls.filter(Boolean).join("|");
  const mediaKey = mediaUrls.filter(Boolean).join("|");
  const finishedRef = useRef(false);

  useEffect(() => {
    if (!enabled) return undefined;

    let cancelled = false;
    finishedRef.current = false;

    const imagesToTrack = Array.from(new Set(imageUrls.filter(Boolean)));
    const mediaToTrack = Array.from(new Set(mediaUrls.filter(Boolean)));

    // Map of taskId -> { progress: 0..1, weight: number, done: boolean }
    const tasks = new Map();
    const cleanupFns = [];

    const registerTask = (id, weight = 1) => {
      if (!tasks.has(id)) {
        tasks.set(id, { progress: 0, weight, done: false });
      }
    };

    const computeAndPublish = (forceComplete = false, timedOut = false) => {
      if (cancelled || finishedRef.current) return;

      let completedWeight = 0;
      let totalWeight = 0;
      let loadedCount = 0;
      let totalCount = tasks.size;

      tasks.forEach((task) => {
        totalWeight += task.weight;
        const clamped = Math.max(0, Math.min(1, task.done ? 1 : task.progress));
        completedWeight += clamped * task.weight;
        if (task.done) loadedCount += 1;
      });

      const rawPct =
        totalWeight > 0
          ? Math.round((completedWeight / totalWeight) * 100)
          : 100;
      const allDone =
        forceComplete || (totalCount > 0 && loadedCount >= totalCount);
      const nextProgress = allDone ? 100 : Math.min(rawPct, 99);

      if (allDone) {
        finishedRef.current = true;
      }

      setState({
        progress: nextProgress,
        loadedCount: allDone ? totalCount : loadedCount,
        totalCount: Math.max(totalCount, 1),
        isComplete: allDone,
        timedOut,
      });
    };

    const updateTask = (id, value, done = false) => {
      const task = tasks.get(id);
      if (!task || task.done) return;
      task.progress = Math.max(task.progress, Math.min(1, value));
      if (done) {
        task.progress = 1;
        task.done = true;
      }
      computeAndPublish();
    };

    // 1. Track window 'load' / document readiness
    if (trackWindowLoad) {
      const id = "doc:window-load";
      registerTask(id, 1);
      if (document.readyState === "complete") {
        updateTask(id, 1, true);
      } else {
        const onLoad = () => updateTask(id, 1, true);
        window.addEventListener("load", onLoad, { once: true });
        cleanupFns.push(() => window.removeEventListener("load", onLoad));
      }
    }

    // 2. Track web fonts (Devanagari + display/body fonts)
    if (trackFonts && document.fonts && document.fonts.ready) {
      const id = "doc:fonts";
      registerTask(id, 1);
      if (document.fonts.status === "loaded") {
        updateTask(id, 1, true);
      } else {
        document.fonts.ready
          .then(() => updateTask(id, 1, true))
          .catch(() => updateTask(id, 1, true));
      }
    }

    // 3. Track explicit image URLs
    imagesToTrack.forEach((src) => {
      const id = `img:${src}`;
      registerTask(id, 2);

      const img = new Image();
      img.decoding = "async";
      const done = () => updateTask(id, 1, true);
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      img.src = src;

      if (img.complete) {
        updateTask(id, 1, true);
      }
    });

    // 4. Auto-track <img> elements already rendered by the landing page
    if (trackDocumentImages) {
      const existingImages = Array.from(document.images || []);
      existingImages.forEach((img, index) => {
        const src = img.currentSrc || img.getAttribute("src");
        if (!src || img.loading === "lazy") return;
        const id = `dom-img:${src}:${index}`;
        // Skip duplicates of explicit imageUrls
        if (tasks.has(`img:${src}`)) return;
        registerTask(id, 2);

        if (img.complete) {
          updateTask(id, 1, true);
        } else {
          const done = () => updateTask(id, 1, true);
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
          cleanupFns.push(() => {
            img.removeEventListener("load", done);
            img.removeEventListener("error", done);
          });
        }
      });
    }

    // 5. Track audio / video assets (stream bytes if requested, else media events)
    const abortControllers = [];
    mediaToTrack.forEach((src) => {
      const id = `media:${src}`;
      registerTask(id, 3);

      const isVideo = /\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(src);

      const trackViaMediaElement = () => {
        const el = document.createElement(isVideo ? "video" : "audio");
        el.preload = "auto";
        el.muted = true;

        const onProgress = () => {
          if (el.duration && el.buffered && el.buffered.length > 0) {
            const bufferedEnd = el.buffered.end(el.buffered.length - 1);
            const ratio = Math.min(1, bufferedEnd / el.duration);
            updateTask(id, ratio, ratio >= 0.99);
          } else if (el.readyState >= 2) {
            updateTask(id, 0.65, false);
          }
        };

        const onReady = () => updateTask(id, 1, true);

        el.addEventListener("progress", onProgress);
        el.addEventListener("loadeddata", onProgress);
        el.addEventListener("canplaythrough", onReady, { once: true });
        el.addEventListener("error", onReady, { once: true });
        el.src = src;
        el.load();

        cleanupFns.push(() => {
          el.removeEventListener("progress", onProgress);
          el.removeEventListener("loadeddata", onProgress);
          el.removeEventListener("canplaythrough", onReady);
          el.removeEventListener("error", onReady);
          el.removeAttribute("src");
          el.load();
        });
      };

      if (useStreamProgress && typeof fetch === "function") {
        const controller = new AbortController();
        abortControllers.push(controller);

        fetch(src, { signal: controller.signal })
          .then((res) => {
            if (!res.ok || !res.body) {
              trackViaMediaElement();
              return null;
            }
            const total = parseInt(
              res.headers.get("content-length") || "0",
              10,
            );
            if (!total) {
              return res.blob().then(() => updateTask(id, 1, true));
            }
            const reader = res.body.getReader();
            let received = 0;

            const read = () =>
              reader.read().then(({ done, value }) => {
                if (done || cancelled) {
                  updateTask(id, 1, true);
                  return null;
                }
                received += value.byteLength;
                updateTask(id, received / total, received >= total);
                return read();
              });

            return read();
          })
          .catch((err) => {
            if (err && err.name === "AbortError") return;
            // Fallback to native media element events when CORS blocks fetch
            trackViaMediaElement();
          });
      } else {
        trackViaMediaElement();
      }
    });

    // Ensure at least one task exists so progress resolves deterministically
    if (tasks.size === 0) {
      registerTask("doc:ready", 1);
      updateTask("doc:ready", 1, true);
    } else {
      computeAndPublish();
    }

    // Safety net so a stalled external resource never traps guests
    const safetyTimer =
      safetyTimeoutMs > 0
        ? window.setTimeout(() => {
            computeAndPublish(true, true);
          }, safetyTimeoutMs)
        : null;

    return () => {
      cancelled = true;
      if (safetyTimer) window.clearTimeout(safetyTimer);
      abortControllers.forEach((c) => c.abort());
      cleanupFns.forEach((fn) => fn());
    };
  }, [
    enabled,
    imageKey,
    mediaKey,
    trackDocumentImages,
    trackFonts,
    trackWindowLoad,
    useStreamProgress,
    safetyTimeoutMs,
  ]);

  return state;
}
