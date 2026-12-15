import type { VideoKey } from "./videos";

/**
 * SCROLL-VIDEO INTEGRATION SEAM
 * ─────────────────────────────
 * The homepage hero is built as a pinned "stage": a tall section
 * ([data-scrollcraft-stage]) containing a sticky viewport and a media slot
 * ([data-scrollcraft-media]). Scroll progress through the stage (0 → 1) is
 * the single value everything else (overlays, captions, chapter labels)
 * reads from.
 *
 * Today the media slot shows a still poster. When the walkthrough arrives:
 *
 *   Option A — native <video> scrubbing (built in, nothing else needed)
 *     Set HOME_WALKTHROUGH.src below. The hero renders a muted <video>
 *     and `scrubVideo()` maps progress → currentTime.
 *     Encode with frequent keyframes for smooth seeking, e.g.
 *       ffmpeg -i in.mov -c:v libx264 -g 1 -crf 20 -an -movflags +faststart out.mp4
 *
 *   Option B — Scroll Craft (or any image-sequence player)
 *     Mount the player inside [data-scrollcraft-media] and drive it from the
 *     `onProgress` callback in <CinematicHero>. Leave `src` null so the
 *     native video path stays inactive. Nothing else in the layout changes.
 *
 * PLACEHOLDER (current): while `src` is null, `ambient` plays a muted,
 * looping Moten Villas house tour from YouTube behind the hero overlays.
 * It is not scrubbed (YouTube embeds can't be seeked frame-accurately).
 * Set `ambient: null` once a real `src` is supplied; `src` always wins.
 */

export const HOME_WALKTHROUGH: {
  /** e.g. "/video/moten-walkthrough.mp4" — null shows the placeholder */
  src: string | null;
  /** poster frame shown before the video can play */
  posterKey: "heroDusk";
  /** how many viewport-heights of scrolling the walkthrough spans */
  lengthVh: number;
  /** PLACEHOLDER: ambient YouTube loop (see videos.ts) used while src is null */
  ambient: { video: VideoKey; start: number } | null;
} = {
  src: null,
  posterKey: "heroDusk",
  lengthVh: 260,
  ambient: { video: "villa26Tour", start: 8 },
};

/** Map a 0–1 progress value onto a video's timeline. */
export function scrubVideo(video: HTMLVideoElement, progress: number) {
  if (!video.duration || Number.isNaN(video.duration)) return;
  const t = Math.min(video.duration - 0.05, Math.max(0, progress * video.duration));
  if (Math.abs(video.currentTime - t) > 0.01) video.currentTime = t;
}
