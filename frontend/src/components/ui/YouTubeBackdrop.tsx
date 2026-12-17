"use client";

import { useEffect, useRef, useState } from "react";
import { embedUrl, getVideo, type VideoKey } from "@/lib/videos";

/**
 * Muted, looping, chrome-less YouTube video used as an ambient backdrop.
 * Sits over a poster image and fades in once it has had time to start.
 *
 * - Never mounts with reduced motion (the poster stays).
 * - Only mounted while its container is on screen, so it isn't decoding
 *   video behind the rest of the page.
 * - Over-scaled to cover the frame and hide YouTube's edge chrome.
 */
export function YouTubeBackdrop({ video, start = 0 }: { video: VideoKey; start?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) {
      setShown(false);
      return;
    }
    // YouTube shows its title/spinner for a moment after load; reveal after it settles.
    const t = window.setTimeout(() => setShown(true), 2200);
    return () => window.clearTimeout(t);
  }, [active]);

  const v = getVideo(video);

  return (
    <div ref={host} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {active && (
        <iframe
          src={embedUrl(v, { background: true, start })}
          title={v.title}
          tabIndex={-1}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          className={`absolute top-1/2 left-1/2 border-0 transition-opacity duration-[1600ms] ease-[var(--ease-arch)] ${shown ? "opacity-100" : "opacity-0"}`}
          style={{
            width: "max(100%, 177.78svh)",
            height: "max(100%, 56.25vw)",
            transform: "translate(-50%, -50%) scale(1.2)",
          }}
        />
      )}
    </div>
  );
}
