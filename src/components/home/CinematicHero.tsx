"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import { YouTubeBackdrop } from "@/components/ui/YouTubeBackdrop";
import { SplitLines } from "@/components/ui/SplitLines";
import { images, sized, type SiteImage } from "@/lib/images";
import { HOME_WALKTHROUGH, scrubVideo } from "@/lib/scroll-video";
import { company } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * SECTION 01 — EXTERIOR
 * A pinned, scroll-driven stage. Progress through the stage drives:
 *   0.00–0.30  headline lifts away, the camera "settles" (scale 1.18 → 1)
 *   0.40–0.85  the frame closes in like an approach to the threshold
 *   0.50–0.75  the threshold caption arrives
 * When a walkthrough video is supplied it is scrubbed across the full stage.
 */
export function CinematicHero({ onProgress }: { onProgress?: (p: number) => void }) {
  const stage = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { src, posterKey, lengthVh, ambient } = HOME_WALKTHROUGH;
  const poster: SiteImage = images[posterKey];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              if (video.current) scrubVideo(video.current, self.progress);
              onProgress?.(self.progress);
            },
          },
        });
        tl.fromTo("[data-hero-media]", { scale: 1.18, yPercent: 0 }, { scale: 1, yPercent: -3, duration: 0.6 }, 0)
          .to("[data-hero-intro]", { autoAlpha: 0, y: -90, duration: 0.3 }, 0.02)
          .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.1 }, 0)
          .fromTo("[data-hero-frame]", { clipPath: "inset(0vh 0vw 0vh 0vw)" }, { clipPath: "inset(9vh 7vw 9vh 7vw)", ease: "power1.inOut", duration: 0.45 }, 0.4)
          .fromTo("[data-hero-threshold]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.5)
          .fromTo("[data-hero-progress]", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      });
      return () => mm.revert();
    },
    { scope: stage },
  );

  return (
    <section
      ref={stage}
      id="exterior"
      aria-label="Exterior"
      data-hero-dark
      data-scrollcraft-stage
      className="relative bg-soot text-ivory motion-reduce:!h-[100svh]"
      style={{ height: `${lengthVh}vh` }}
    >
      <div data-hero-pin className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ── Media slot (video / Scroll Craft mounts here) ── */}
        <div data-hero-frame data-scrollcraft-media className="absolute inset-0 overflow-hidden">
          <div data-hero-media className="absolute inset-0 origin-[50%_60%] will-change-transform">
            {src ? (
              <video
                ref={video}
                src={src}
                poster={sized(poster, 2400)}
                muted
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
                aria-label="Walkthrough of a contemporary villa"
              />
            ) : (
              <Photo image={posterKey} priority sizes="100vw" className="h-full w-full" grain>
                {ambient && <YouTubeBackdrop video={ambient.video} start={ambient.start} />}
              </Photo>
            )}
          </div>
          {/* Tonal overlays: legibility for nav + headline without flattening the architecture */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-soot/60 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-soot/85 via-soot/35 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-soot/35 to-transparent" />
        </div>

        {/* ── Intro copy ── */}
        <div data-hero-intro className="frame relative z-10 flex h-full flex-col justify-end pb-[11vh] md:pb-[12vh]">
          <p className="eyebrow mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-ivory/80" data-reveal data-delay="0.2">
            <span>Residential Construction</span>
            <span aria-hidden className="h-px w-6 bg-current opacity-50 md:w-10" />
            <span>DHA Karachi</span>
          </p>
          <SplitLines
            as="h1"
            className="display max-w-[14ch] text-[clamp(3.4rem,9.2vw,10.5rem)] text-ivory"
            lines={[
              "Built Around",
              <>
                <em>The Way</em> You Live.
              </>,
            ]}
          />
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
            <p className="lede max-w-[34ch] text-ivory/80 md:col-span-5" data-reveal data-delay="0.6">
              Thoughtfully designed. Precisely executed. Homes shaped around the lives within them.
            </p>
            <div className="hidden md:col-span-7 md:flex md:justify-end md:gap-16 text-ivory/60" data-reveal data-delay="0.8">
              <div>
                <p className="eyebrow mb-2">Experience</p>
                <p className="font-serif text-3xl text-ivory">{company.experience} years</p>
              </div>
              <div>
                <p className="eyebrow mb-2">Studio</p>
                <p className="font-serif text-3xl text-ivory">Phase 6, DHA</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Threshold caption (appears as the frame closes) ── */}
        <div data-hero-threshold className="pointer-events-none invisible absolute inset-0 z-10 flex items-center justify-center opacity-0">
          <div className="text-center">
            <p className="eyebrow mb-6 text-ivory/70">01 — The approach</p>
            <p className="display text-[clamp(2.2rem,5vw,5.5rem)] text-ivory">
              Every home begins <em>at the threshold.</em>
            </p>
          </div>
        </div>

        {/* ── Scroll cue ── */}
        <div data-hero-cue className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 text-ivory/70">
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
            <span className="scroll-cue-line absolute inset-0 bg-ivory" />
          </span>
          <span className="eyebrow">Scroll to enter</span>
        </div>

        {/* ── Stage progress ── */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-px bg-ivory/15">
          <div data-hero-progress className="h-full origin-left scale-x-0 bg-ivory/70" />
        </div>
      </div>
    </section>
  );
}
