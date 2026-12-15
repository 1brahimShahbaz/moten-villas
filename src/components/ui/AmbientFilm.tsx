"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { embedUrl, getVideo, watchUrl, ytCommand, type VideoKey } from "@/lib/videos";

interface Props {
  video: VideoKey;
  /** pause while something else plays (e.g. a reel below) */
  suspended?: boolean;
  /** the visitor pressed play or turned the sound on */
  onActivate?: () => void;
  className?: string;
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

declare global {
  interface Window {
    __mvPreloadFilm?: boolean;
    __mvFilmReady?: boolean;
  }
}

/** Tell the site loader the film's opening is buffered (or that there is nothing to wait for). */
function signalReady() {
  window.__mvFilmReady = true;
  window.dispatchEvent(new Event("mv:film-ready"));
}

/* YouTube IFrame API player states */
const PLAYING = 1;
const BUFFERING = 3;

/**
 * Full-bleed film that plays muted on its own, like a moving photograph,
 * with quiet Sound and Pause controls.
 *
 * - The youtube-nocookie iframe is only mounted when the section comes near
 *   the viewport, and the film pauses whenever it is off screen.
 * - It is driven through the IFrame Player API over postMessage, so no
 *   YouTube script is loaded on our page. The iframe itself takes no pointer
 *   events: YouTube's own controls never show.
 * - The poster stays on top until the film is actually playing (and again
 *   whenever it is paused), so YouTube's title bar and pause overlays are
 *   never seen.
 * - It grows as it scrolls in: the frame opens from a slightly inset,
 *   softly rounded window to full bleed while the picture settles from
 *   0.82 to 1 (`--v` 0 → 1, scrubbed). Without JS or with reduced motion
 *   `--v` stays 1, so it is simply full width.
 * - With reduced motion or data saver on, nothing autoplays: the poster
 *   shows a Play button and the film starts with sound when pressed.
 */
export function AmbientFilm({ video, suspended = false, onActivate, className = "" }: Props) {
  const v = getVideo(video);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const wantSound = useRef(false);
  const heard = useRef(false);
  const preloading = useRef(false);

  const [auto, setAuto] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);
  const [state, setState] = useState(-1);
  const [muted, setMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Autoplay only when motion is welcome and the visitor isn't saving data.
  useEffect(() => {
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setAuto(motionOk && !saveData);
    if (!(motionOk && !saveData)) signalReady(); // nothing to preload
  }, []);

  // The site loader asks for the film up front, so its opening is buffered
  // before the visitor reaches it.
  useEffect(() => {
    if (!auto) return;
    const go = () => {
      preloading.current = true;
      setMounted(true);
    };
    if (window.__mvPreloadFilm) go();
    window.addEventListener("mv:preload-film", go);
    return () => window.removeEventListener("mv:preload-film", go);
  }, [auto]);

  // Mount the iframe shortly before the film scrolls into view; track visibility.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && auto && setMounted(true), { rootMargin: "75% 0px" });
    const seen = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    near.observe(el);
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, [auto]);

  // Listen to the player (state, mute, progress).
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return;
      let d: { event?: string; info?: Record<string, unknown> | number } | null = null;
      try {
        d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (!d?.event) return;
      heard.current = true;
      setReady(true);
      if (d.event === "onStateChange" && typeof d.info === "number") setState(d.info);
      if (d.event === "infoDelivery" && d.info && typeof d.info === "object") {
        const info = d.info;
        if (typeof info.playerState === "number") setState(info.playerState);
        if (typeof info.muted === "boolean") setMuted(info.muted);
        const t = info.currentTime,
          dur = info.duration;
        if (typeof t === "number" && typeof dur === "number" && dur > 0 && bar.current) {
          bar.current.style.scale = `${Math.min(1, t / dur)} 1`;
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Handshake: ask the player to start sending events.
  const onLoad = () => {
    let tries = 0;
    const id = window.setInterval(() => {
      if (!frame.current || heard.current || ++tries > 30) return window.clearInterval(id);
      frame.current.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "ambient", channel: "widget" }), "*");
    }, 250);
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "ambient", channel: "widget" }), "*");
  };

  // Play only while visible, not paused by the visitor, and not overridden by a reel.
  const shouldPlay = mounted && inView && !userPaused && !suspended;
  useEffect(() => {
    if (!ready) return;
    // While preloading off screen, let it play until the opening is buffered.
    if (!shouldPlay && preloading.current && !played.current) return;
    if (wantSound.current) {
      wantSound.current = false;
      ytCommand(frame.current, "unMute");
      ytCommand(frame.current, "setVolume", [100]);
      setMuted(false);
    }
    ytCommand(frame.current, shouldPlay ? "playVideo" : "pauseVideo");
  }, [ready, shouldPlay]);

  // Fade the poster away once the film is really moving (YouTube shows its
  // title for the first moments, so the very first reveal waits a beat).
  const moving = state === PLAYING || (state === BUFFERING && played.current);
  // (The timer must not be cancelled by a state change: a buffer or pause in
  // those first seconds used to leave the poster stuck over a playing film.)
  const revealTimer = useRef(0);
  useEffect(() => {
    if (state === PLAYING && !played.current) {
      played.current = true;
      if (preloading.current) {
        preloading.current = false;
        signalReady();
        if (!shouldPlay) ytCommand(frame.current, "pauseVideo");
      }
      revealTimer.current = window.setTimeout(() => setRevealed(true), 2200);
    }
  }, [state]);
  useEffect(() => () => window.clearTimeout(revealTimer.current), []);
  const posterOn = !revealed || !moving;

  const start = (withSound: boolean) => {
    onActivate?.();
    setUserPaused(false);
    if (withSound) {
      if (ready) {
        ytCommand(frame.current, "unMute");
        ytCommand(frame.current, "setVolume", [100]);
        setMuted(false);
      } else wantSound.current = true;
    }
    if (!mounted) setMounted(true);
  };

  const toggleSound = () => {
    if (muted || !mounted) start(true);
    else {
      ytCommand(frame.current, "mute");
      setMuted(true);
    }
  };

  const playingNow = mounted && !userPaused && !suspended;
  const togglePlay = () => {
    if (playingNow) setUserPaused(true);
    else start(!auto);
  };

  // Scroll-scrubbed opening: --v goes 0 → 1 as the frame rises to the middle of the screen.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          box.current,
          { "--v": 0 },
          {
            "--v": 1,
            ease: "none",
            scrollTrigger: { trigger: box.current, start: "top 92%", end: "center 55%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: box },
  );

  const src = useMemo(() => (mounted ? embedUrl(v, { background: true, api: true }) : ""), [mounted, v]);
  const soundOn = mounted && !muted;

  return (
    <div
      ref={box}
      data-ambient-film
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        clipPath: "inset(calc((1 - var(--v, 1)) * 9%) round calc((1 - var(--v, 1)) * 28px))",
      }}
    >
      <div className="absolute inset-0 bg-soot" style={{ scale: "calc(1 - (1 - var(--v, 1)) * 0.18)" }}>
        {mounted && (
          <iframe
            ref={frame}
            src={src}
            title={v.title}
            onLoad={onLoad}
            tabIndex={-1}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none absolute top-1/2 left-0 aspect-video w-full -translate-y-1/2"
          />
        )}

        {/* poster */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={v.thumb}
          alt=""
          decoding="async"
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-[var(--ease-arch)] ${posterOn ? "opacity-100" : "opacity-0"}`}
          style={{ filter: "saturate(0.86) contrast(1.02)" }}
        />
      </div>

      {/* everything on top follows the opening window */}
      <div className="absolute" style={{ inset: "calc((1 - var(--v, 1)) * 9%)" }}>
        {/* shade for the caption and controls */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-soot/75 via-soot/25 to-transparent" />

        {/* caption (md and up; on phones the caption sits under the film) */}
        <div className="pointer-events-none absolute bottom-0 left-0 hidden max-w-[44rem] p-[var(--gutter)] pb-10 md:block lg:pb-14">
          <p className="eyebrow text-stone">Now showing{v.duration ? ` · ${v.duration}` : ""}</p>
          <p className="display mt-4 text-[clamp(2rem,3.4vw,3.6rem)]">{v.title}</p>
          {v.meta && <p className="eyebrow mt-4 text-ivory/60">{v.meta}</p>}
        </div>

        {/* controls */}
        <div className="absolute right-0 bottom-0 flex items-center gap-2 p-4 md:gap-3 md:p-[var(--gutter)] md:pb-10 lg:pb-14">
          <a
            href={watchUrl(v)}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow mr-3 hidden text-ivory/70 transition-colors hover:text-ivory lg:inline"
          >
            Watch on YouTube ↗
          </a>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playingNow ? "Pause film" : "Play film"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/45 bg-soot/45 text-ivory transition-colors duration-500 hover:bg-ivory hover:text-ink md:h-12 md:w-12"
          >
            {playingNow ? <Pause size={15} strokeWidth={1.5} /> : <Play size={15} strokeWidth={1.5} className="ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
            className="flex h-10 items-center gap-3 rounded-full border border-ivory/45 bg-soot/45 px-4 text-ivory transition-colors duration-500 hover:bg-ivory hover:text-ink md:h-12 md:px-5"
          >
            {soundOn ? <Volume2 size={16} strokeWidth={1.5} /> : <VolumeX size={16} strokeWidth={1.5} />}
            <span className="eyebrow">{soundOn ? "Sound on" : "Sound"}</span>
          </button>
        </div>

        {/* progress hairline */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-ivory/10">
          <span ref={bar} className="absolute inset-0 origin-left bg-ivory/70 transition-[scale] duration-500 ease-linear" style={{ scale: "0 1" }} />
        </span>
      </div>
    </div>
  );
}
