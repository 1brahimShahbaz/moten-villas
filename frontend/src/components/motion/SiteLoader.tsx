"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MARK_SRC } from "@/components/ui/Logo";
import { company } from "@/lib/content";
import { ARCH_EASE } from "@/lib/ease";

gsap.registerPlugin(ScrollTrigger);

const COLUMNS = 5;
/** never shorter than the mark/wordmark animation, never longer than this */
const MIN_MS = 1900;
const MAX_MS = 9000;
/** walk-through frames to have in hand before the curtain lifts */
const JOURNEY_FRAMES = 24;

type Task = { label: string; weight: number; progress: number; detail?: () => string };

/**
 * Opening curtain, shown on every full page load (not on in-site navigation).
 *
 * While the Moten mark rises and the wordmark sets letter by letter (CSS, so
 * it starts before hydration), it preloads what the visitor is about to see:
 *  - every picture on the page (same src/srcset/sizes as the page's own <img>,
 *    so the lazy images later come straight from cache),
 *  - the first walk-through frames (homepage journey),
 *  - the opening of the DHA film (AmbientFilm buffers it muted off screen,
 *    then pauses).
 * The bar shows real progress. Then the soot columns lift away in sequence,
 * the same gesture as the page transitions. Anything still loading after
 * MAX_MS carries on in the background.
 *
 * Without JS the loader is hidden (<noscript> style in layout.tsx). With
 * reduced motion it simply fades.
 */
export function SiteLoader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minMs = reduce ? 600 : MIN_MS;
    const started = performance.now();
    const tasks: Task[] = [];
    const listeners: Array<() => void> = [];
    let raf = 0;
    let shown = 0;
    let leaving = false;

    // Ask the film to start buffering now.
    window.__mvPreloadFilm = true;
    window.dispatchEvent(new Event("mv:preload-film"));

    /* Pictures */
    const seen = new Set<string>();
    let total = 0;
    let done = 0;
    const photos: Task = { label: "Photographs", weight: 10, progress: 0, detail: () => `${done} / ${total}` };
    tasks.push(photos);
    const scan = () => {
      document.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
        if (el.contains(img)) return;
        const key = img.getAttribute("srcset") || img.getAttribute("src");
        if (!key || seen.has(key)) return;
        seen.add(key);
        total++;
        const pending = ((window as Window & { __mvLoaderPending?: Set<string> }).__mvLoaderPending ??= new Set());
        pending.add(key);
        const finish = () => {
          done++;
          pending.delete(key); // diagnostics: what the loader is still waiting for
        };
        if (img.complete && img.naturalWidth > 0) return finish();
        const probe = new Image();
        probe.decoding = "async";
        if (img.sizes) probe.sizes = img.sizes;
        if (img.srcset) probe.srcset = img.srcset;
        probe.src = img.src;
        probe.decode().then(finish, finish);
      });
    };
    // Client-only layouts (journey poster, project story) settle after hydration.
    const scans = [60, 500, 1200].map((ms) => window.setTimeout(scan, ms));

    /* Walk-through frames */
    if (document.getElementById("journey") && !reduce) {
      tasks.push({ label: "The walk-through", weight: 6, progress: 0 });
    }
    /* The film */
    if (document.querySelector("[data-ambient-film]") && !reduce) {
      const film: Task = { label: "The film", weight: 4, progress: window.__mvFilmReady ? 1 : 0 };
      tasks.push(film);
      const onReady = () => (film.progress = 1);
      window.addEventListener("mv:film-ready", onReady);
      listeners.push(() => window.removeEventListener("mv:film-ready", onReady));
    }

    const leave = () => {
      leaving = true;
      const finish = () => {
        window.__lenis?.start();
        window.dispatchEvent(new Event("mv:loaded"));
        setGone(true);
        // The scrollbar may have changed the page width: re-measure pins.
        requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      if (reduce) {
        gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: finish });
        return;
      }
      gsap
        .timeline({ onComplete: finish })
        .to(el.querySelector("[data-loader-body]"), { autoAlpha: 0, y: -28, duration: 0.55, ease: "power2.in" })
        .to(el.querySelectorAll("[data-col]"), { yPercent: -100, duration: 1, ease: ARCH_EASE, stagger: 0.07 }, "-=0.2");
    };

    const tick = () => {
      window.__lenis?.stop();
      const elapsed = performance.now() - started;
      photos.progress = total ? done / total : elapsed > 1300 ? 1 : 0;
      const journey = tasks.find((t) => t.label === "The walk-through");
      if (journey) {
        const player = document.querySelector("hyperframes-player") as (HTMLElement & { iframeElement?: HTMLIFrameElement }) | null;
        const fetched = (player?.iframeElement?.contentWindow as (Window & { __journeyFetched?: number }) | null | undefined)?.__journeyFetched ?? 0;
        journey.progress = Math.min(1, fetched / JOURNEY_FRAMES);
      }

      const weight = tasks.reduce((s, t) => s + t.weight, 0);
      const target = tasks.reduce((s, t) => s + t.weight * t.progress, 0) / weight;
      const timeUp = elapsed > MAX_MS;
      const complete = (target >= 0.999 || timeUp) && elapsed > minMs;
      // Ease toward real progress; never ahead of the minimum show time.
      const goal = complete ? 1 : Math.min(target, elapsed / minMs, 0.98);
      shown = Math.max(shown, shown + (goal - shown) * (complete ? 0.18 : 0.08));

      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (pct.current) pct.current.textContent = String(Math.round(shown * 100)).padStart(2, "0");
      const next = tasks.find((t) => t.progress < 1);
      if (status.current) status.current.textContent = complete ? "Welcome" : next ? `${next.label}${next.detail ? ` ${next.detail()}` : ""}` : "Almost there";

      if (complete && shown > 0.995) {
        if (!leaving) leave();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      scans.forEach(clearTimeout);
      listeners.forEach((off) => off());
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="mv-loader fixed inset-0 z-[300] text-ivory" role="status" aria-live="polite">
      <span className="sr-only">Loading Moten Villas</span>
      <div aria-hidden className="absolute inset-0 flex">
        {Array.from({ length: COLUMNS }, (_, i) => (
          <div key={i} data-col className="h-full flex-1 bg-soot" style={{ marginLeft: i ? -1 : 0 }} />
        ))}
      </div>

      <div data-loader-body aria-hidden className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MARK_SRC} alt="" width={72} height={72} className="mv-loader-mark h-[72px] w-[72px] invert mix-blend-screen" />
        <p className="mt-8 font-serif text-[clamp(1.7rem,3.2vw,2.6rem)] leading-none tracking-[0.14em] uppercase">
          {Array.from(company.name).map((ch, i) => (
            <span key={i} className="mv-loader-l" style={{ "--i": i } as React.CSSProperties}>
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </p>
        <p className="mv-loader-tag eyebrow mt-5 text-stone">{company.tagline}</p>

        <div className="mv-loader-meter mt-16 flex w-[min(15rem,60vw)] flex-col gap-4">
          <div className="flex items-center gap-4">
            <span className="relative h-px flex-1 bg-ivory/15">
              <span ref={bar} className="absolute inset-0 origin-left bg-ivory" style={{ transform: "scaleX(0)" }} />
            </span>
            <span ref={pct} className="eyebrow w-7 text-right text-ivory/60 tabular-nums">
              00
            </span>
          </div>
          <span ref={status} className="eyebrow h-4 text-left text-ivory/35">
            Preparing
          </span>
        </div>
      </div>
    </div>
  );
}
