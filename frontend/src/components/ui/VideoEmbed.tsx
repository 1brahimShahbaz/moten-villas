"use client";

import { useState } from "react";
import { embedUrl, getVideo, type VideoKey } from "@/lib/videos";

interface Props {
  video: VideoKey;
  className?: string;
  /** start in the playing state (e.g. after choosing from a list) */
  autoPlay?: boolean;
  /** label shown beside the play mark */
  label?: string;
  priority?: boolean;
  /** controlled mode: parent decides which one plays (e.g. one reel at a time) */
  playing?: boolean;
  onPlay?: () => void;
}

/**
 * Lightweight YouTube player. Shows the poster and a quiet play mark; the
 * YouTube iframe (and its scripts/cookies) only loads once the visitor
 * presses play. Uses the privacy-enhanced youtube-nocookie.com domain.
 *
 * The frame's aspect ratio follows the video kind (16:9 film, 9:16 short)
 * unless the caller sets one in `className`.
 */
export function VideoEmbed({ video, className = "", autoPlay = false, label, priority, playing: controlled, onPlay }: Props) {
  const v = getVideo(video);
  const [own, setOwn] = useState(autoPlay);
  const playing = controlled ?? own;
  const setPlaying = (p: boolean) => {
    if (p) onPlay?.();
    if (controlled === undefined) setOwn(p);
  };
  const aspect = v.kind === "short" ? "aspect-[9/16]" : "aspect-video";
  const playLabel = label ?? (v.kind === "short" ? "Play" : `Play film${v.duration ? ` · ${v.duration}` : ""}`);

  return (
    <div className={`relative overflow-hidden bg-soot ${playing ? "" : "photo"} ${aspect} ${className}`}>
      {playing ? (
        <iframe
          src={embedUrl(v, { autoplay: true })}
          title={v.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          data-cursor="Play"
          aria-label={`Play video: ${v.title}`}
          className="group absolute inset-0 block h-full w-full cursor-pointer text-left text-ivory"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={v.thumb}
            alt=""
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="transition-transform duration-[1400ms] ease-[var(--ease-arch)] group-hover:scale-[1.04]"
          />
          <span aria-hidden className="absolute inset-0 z-[1] bg-gradient-to-t from-soot/70 via-soot/10 to-soot/20 transition-colors duration-700 group-hover:bg-soot/10" />
          <span aria-hidden className="absolute bottom-0 left-0 z-[2] flex items-center gap-4 p-5 md:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/60 transition-colors duration-500 group-hover:bg-ivory group-hover:text-ink md:h-14 md:w-14">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" className="ml-0.5">
                <path d="M0 0l12 7-12 7z" />
              </svg>
            </span>
            <span className="eyebrow">{playLabel}</span>
          </span>
        </button>
      )}
    </div>
  );
}
