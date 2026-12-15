"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { aboutPhilosophy as copy } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** scroll length of the stage, in viewport heights (the stage itself is one) */
const TRACK = 2.6;
const FRAME = "inset(48% 30% 8% 30% round 22px)";
const FRAME_NARROW = "inset(52% 6% 8% 6% round 14px)";

/**
 * About 02, "Philosophy". A sticky walnut stage: the headline sits over a
 * small framed photograph; as you scroll the frame opens to full bleed, the
 * headline lifts away and the studio's own line ("It's more than just a
 * project…") rises in over the picture with the design / construction notes.
 *
 * One scrubbed timeline, no pinning (sticky, so `template.tsx` stays safe).
 * Reduced motion (and before hydration) renders a static version.
 */
export function PhilosophyStage({ index = "02" }: { index?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!motion || !track.current) return;
      const q = gsap.utils.selector(track.current);
      const narrow = () => window.innerWidth < 768;
      // This stage mounts after MotionProvider's reveal scan, so show its revealables here.
      gsap.set(q("[data-reveal]"), { opacity: 1, transform: "none" });
      const lines = q("[data-ph-line]");
      const notes = q("[data-ph-note]");
      // explicit resting states, so nothing shows before its turn
      gsap.set(lines, { yPercent: 108 });
      gsap.set(notes, { autoAlpha: 0, y: 24 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: track.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo(
        q("[data-ph-media]"),
        { clipPath: () => (narrow() ? FRAME_NARROW : FRAME) },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.6 },
        0,
      )
        .fromTo(q("[data-ph-img]"), { scale: 1.18 }, { scale: 1, duration: 0.6 }, 0)
        .fromTo(q("[data-ph-head]"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -90, duration: 0.28 }, 0.04)
        .fromTo(q("[data-ph-shade]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.3);
      lines.forEach((l, i) => tl.fromTo(l, { yPercent: 108 }, { yPercent: 0, duration: 0.18 }, 0.56 + i * 0.06));
      notes.forEach((n, i) => tl.fromTo(n, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.68 + i * 0.05));
      tl.to({}, { duration: 0.1 }, 0.9);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: track, dependencies: [motion], revertOnUpdate: true },
  );

  const headline = (
    <>
      {copy.title[0]} <em className="text-sand md:block">{copy.title[1]}</em>
    </>
  );
  const notes = (
    <dl className="grid grid-cols-2 gap-6 md:gap-10">
      {copy.notes.map((n) => (
        <div key={n.label} data-ph-note className="border-t border-ivory/25 pt-4">
          <dt className="eyebrow text-sand">{n.label}</dt>
          <dd className="mt-3 max-w-[26ch] text-sm leading-relaxed text-ivory/75">{n.body}</dd>
        </div>
      ))}
    </dl>
  );

  if (!motion) {
    return (
      <section className="bg-walnut py-28 text-ivory md:py-40">
        <div className="frame">
          <Eyebrow index={index} className="text-sand">
            {copy.eyebrow}
          </Eyebrow>
          <h2 className="display mt-10 max-w-[20ch] text-[clamp(2.6rem,6vw,6.5rem)]">{headline}</h2>
          <Photo image={copy.image} sizes="100vw" className="mt-14 aspect-[4/5] w-full md:mt-20 md:aspect-[21/9]" />
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:items-end">
            <blockquote className="display text-[clamp(2rem,4vw,4.25rem)] md:col-span-7">
              &ldquo;{copy.quote[0]} <em className="text-sand">{copy.quote[1]}</em>&rdquo;
            </blockquote>
            <div className="md:col-span-4 md:col-start-9">{notes}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={track} aria-label={copy.eyebrow} className="relative bg-walnut text-ivory" style={{ height: `${TRACK * 100}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* the photograph, framed, then full bleed */}
        <div data-ph-media className="absolute inset-0 overflow-hidden bg-soot" style={{ clipPath: FRAME }}>
          <div data-ph-img className="absolute inset-0">
            <Photo image={copy.image} sizes="100vw" className="h-full w-full" />
          </div>
          <span
            data-ph-shade
            aria-hidden
            className="absolute inset-0 opacity-0 bg-[linear-gradient(0deg,rgb(18_17_16/0.88),rgb(18_17_16/0.35)_48%,rgb(18_17_16/0.1)_75%),linear-gradient(90deg,rgb(18_17_16/0.45),transparent_60%)]"
          />
        </div>

        {/* label + headline, over the closed frame */}
        <div className="frame absolute inset-x-0 top-[calc(var(--nav-h)+4svh)]">
          <Eyebrow index={index} className="text-sand">
            {copy.eyebrow}
          </Eyebrow>
        </div>
        <div data-ph-head className="frame absolute inset-x-0 top-[calc(var(--nav-h)+13svh)] text-center">
          <h2 className="display mx-auto max-w-[22ch] text-[clamp(2.5rem,5.6vw,6.5rem)]">{headline}</h2>
        </div>

        {/* the studio's line + notes, over the open picture */}
        <div className="frame absolute inset-x-0 bottom-[7svh] grid gap-10 md:grid-cols-12 md:items-end">
          <blockquote className="display text-[clamp(2.2rem,5vw,5.75rem)] md:col-span-8">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-ph-line className="block">
                &ldquo;{copy.quote[0]}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-ph-line className="block">
                <em className="text-sand">{copy.quote[1]}</em>&rdquo;
              </span>
            </span>
          </blockquote>
          <div className="md:col-span-4">{notes}</div>
        </div>
      </div>
    </section>
  );
}
