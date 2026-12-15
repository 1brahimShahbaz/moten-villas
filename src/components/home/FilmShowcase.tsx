"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AmbientFilm } from "@/components/ui/AmbientFilm";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CHANNEL_URL, getVideo, type VideoKey } from "@/lib/videos";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The feature film (full bleed, plays muted on its own) and the reels below
 * it. Only one thing plays at a time: starting a reel pauses the feature,
 * and pressing play or sound on the feature closes the reel.
 *
 * Reels: with motion allowed, the reel row is pinned and travels sideways
 * (01 → 08) as the page scrolls, with a progress line. With reduced motion
 * it is a normal swipeable strip with arrow buttons.
 */
export function FilmShowcase({ feature, reels }: { feature: VideoKey; reels: VideoKey[] }) {
  const [active, setActive] = useState<VideoKey | null>(null);
  const strip = useRef<HTMLUListElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [scrubbed, setScrubbed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setScrubbed(true);
        return () => setScrubbed(false);
      });
      return () => mm.revert();
    },
    { scope: pinRef },
  );

  // Pin the reel row and drive it sideways with the scroll.
  useGSAP(
    () => {
      if (!scrubbed) return;
      const el = strip.current!;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
      const st = { trigger: pinRef.current, start: "top top", end: () => `+=${distance() * 1.6}`, scrub: 0.6, invalidateOnRefresh: true };
      gsap.to(el, { x: () => -distance(), ease: "none", scrollTrigger: { ...st, pin: true } });
      gsap.fromTo("[data-reel-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...st, scrub: true } });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: pinRef, dependencies: [scrubbed], revertOnUpdate: true },
  );
  const f = getVideo(feature);

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = strip.current;
    const item = el?.querySelector("li");
    if (!el || !item) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (item.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  return (
    <>
      <AmbientFilm video={feature} suspended={active !== null} onActivate={() => setActive(null)} className="mt-20 aspect-video max-h-[100svh] md:mt-28" />

      {/* caption under the film on phones (it sits on the film from md up) */}
      <div className="frame mt-5 md:hidden">
        <p className="font-serif text-2xl leading-tight">{f.title}</p>
        {f.meta && <p className="eyebrow mt-2 text-ivory/50">{f.meta}</p>}
      </div>

      <div ref={pinRef} className={`mt-24 md:mt-36 ${scrubbed ? "flex h-[100svh] flex-col justify-center pt-[calc(var(--nav-h,4.5rem)*0.6)]" : ""}`}>
        <div className="frame flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-md" data-reveal>
            <p className="eyebrow text-stone">
              Reels <span className="ml-3 text-ivory/40 tabular-nums">{String(reels.length).padStart(2, "0")}</span>
            </p>
            <p className="mt-5 leading-[1.75] text-ivory/60">Short walk-throughs and details from finished houses, as published on our channel.</p>
          </div>
          {scrubbed ? (
            <span aria-hidden className="relative mb-2 block h-px w-full bg-ivory/15 md:w-[24rem]">
              <span data-reel-bar className="absolute inset-0 origin-left bg-ivory/70" style={{ transform: "scaleX(0)" }} />
            </span>
          ) : (
            <div className="flex items-center gap-3" data-reveal>
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={edge.start}
                aria-label="Previous reels"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/35 transition-colors duration-500 hover:bg-ivory hover:text-ink disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={edge.end}
                aria-label="More reels"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/35 transition-colors duration-500 hover:bg-ivory hover:text-ink disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>

        <ul
          ref={strip}
          aria-label="Reels"
          className={`mt-10 flex gap-5 px-[var(--gutter)] md:mt-14 md:gap-6 ${
            scrubbed
              ? "w-max will-change-transform"
              : "snap-x snap-mandatory scroll-px-[var(--gutter)] overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }`}
        >
          {reels.map((key, i) => {
            const v = getVideo(key);
            return (
              <li
                key={key}
                className="w-[min(var(--rw),calc((100svh-21rem)*0.5625))] shrink-0 snap-start [--rw:62vw] sm:[--rw:38vw] md:[--rw:26vw] lg:[--rw:20vw] xl:[--rw:17vw]"
              >
                <VideoEmbed video={key} label="Play" playing={active === key} onPlay={() => setActive(key)} />
                <div className="mt-4 grid grid-cols-[2rem_1fr] gap-x-2 border-t border-ivory/15 pt-4">
                  <span className="eyebrow pt-1 text-stone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-xl leading-tight">{v.title}</span>
                    {v.meta && <span className="eyebrow mt-2 block text-ivory/45">{v.meta}</span>}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="frame mt-14 flex justify-end md:mt-20">
        <ArrowLink href={CHANNEL_URL} tone="light" external>
          All films on YouTube
        </ArrowLink>
      </div>
    </>
  );
}
