"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { Project } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");
/** scroll spent opening the window, in viewport heights */
const OPEN = 0.9;

/**
 * "Houses, lived in." as a pinned story.
 *
 * A sticky full-screen stage: the headline sits over a small inset window
 * that opens to full bleed as you scroll. Then each project takes one
 * screen of scroll: its photograph cross-fades in (settling from 1.08 to 1),
 * its number, title, summary and link rise in at the bottom left, and the
 * index on the right fills as you move through it (click to jump).
 *
 * Active states are set as data attributes from one ScrollTrigger (no React
 * re-renders while scrolling); the transitions are CSS.
 *
 * With reduced motion (and before hydration) it renders `children`, the
 * plain project grid, instead.
 */
export function ProjectStory({ projects, head, children }: { projects: Project[]; head: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [story, setStory] = useState(false);
  const n = projects.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setStory(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!story || !track.current) return;
      const el = track.current;
      const q = gsap.utils.selector(el);
      const vh = () => window.innerHeight;
      const narrow = () => window.innerWidth < 768;
      // The story mounts after MotionProvider's reveal scan, so show its revealables here.
      gsap.set(q("[data-reveal]"), { opacity: 1, transform: "none" });

      // 1. The window opens; the headline leaves; text and index arrive.
      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top top", end: () => `+=${vh() * OPEN}`, scrub: true, invalidateOnRefresh: true },
        })
        .fromTo(
          q("[data-story-media]"),
          { clipPath: () => (narrow() ? "inset(48% 5% 5% 5% round 16px)" : "inset(40% 17% 6% 17% round 24px)") },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 1 },
          0,
        )
        .to(q("[data-story-head]"), { autoAlpha: 0, y: -80, ease: "none", duration: 0.35 }, 0)
        .fromTo(q("[data-story-shade]"), { opacity: 0 }, { opacity: 1, ease: "none", duration: 1 }, 0)
        .fromTo(q("[data-story-ui]"), { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", duration: 0.35 }, 0.65);

      // 2. One screen of scroll per project.
      const steps = q("[data-step]");
      const shots = q("[data-shot]");
      const ticks = q("[data-tick]");
      const fills = q("[data-fill]");
      let current = -1;
      const activate = (i: number) => {
        if (i === current) return;
        current = i;
        [steps, shots, ticks].forEach((list) => list.forEach((node, k) => node.setAttribute("data-on", String(k === i))));
        steps.forEach((node, k) => ((node as HTMLElement).inert = k !== i));
      };
      activate(0);
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const y = self.progress * (el.offsetHeight - vh()) - vh() * OPEN;
          const i = Math.max(0, Math.min(n - 1, Math.floor(y / vh())));
          activate(i);
          fills.forEach((f, k) => gsap.set(f, { scaleY: k < i ? 1 : k > i ? 0 : Math.max(0, Math.min(1, y / vh() - i)) }));
        },
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: track, dependencies: [story], revertOnUpdate: true },
  );

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + window.innerHeight * (OPEN + i + 0.15);
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  if (!story) {
    return (
      <div className="frame py-28 md:py-44">
        <div className="mb-20 grid gap-10 md:mb-28 md:grid-cols-12 md:items-end">{head}</div>
        {children}
      </div>
    );
  }

  return (
    <>
      <div ref={track} data-rail-hide className="relative" style={{ height: `calc(${n + OPEN + 1} * 100svh)` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* photographs */}
          <div data-story-media className="absolute inset-0 bg-charcoal" style={{ clipPath: "inset(40% 17% 6% 17% round 24px)" }}>
            {projects.map((p, i) => (
              <div
                key={p.slug}
                data-shot
                data-on={i === 0}
                className="absolute inset-0 scale-[1.08] opacity-0 transition-[opacity,scale] duration-[1200ms] ease-[var(--ease-arch)] data-[on=true]:scale-100 data-[on=true]:opacity-100"
              >
                <Photo image={p.image} sizes="100vw" className="h-full w-full" />
              </div>
            ))}
            <span
              data-story-shade
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(270deg,rgb(18_17_16/0.6),transparent_34%),linear-gradient(90deg,rgb(18_17_16/0.82),rgb(18_17_16/0.32)_52%,rgb(18_17_16/0.04)_82%),linear-gradient(0deg,rgb(18_17_16/0.6),transparent_45%)]"
            />
          </div>

          {/* headline, over the closed window */}
          <div data-story-head className="frame absolute inset-x-0 top-[calc(var(--nav-h)+3svh)] grid gap-8 md:grid-cols-12 md:items-end">
            {head}
          </div>

          <div data-story-ui className="invisible absolute inset-0">
            {/* project text */}
            <div className="frame absolute inset-x-0 bottom-[9svh]">
              <div className="relative min-h-[19rem] max-w-[38rem]">
                {projects.map((p, i) => (
                  <div
                    key={p.slug}
                    data-step
                    data-on={i === 0}
                    className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-[var(--ease-arch)] data-[on=true]:pointer-events-auto data-[on=true]:translate-y-0 data-[on=true]:opacity-100"
                  >
                    <p className="eyebrow flex items-center gap-4 text-stone">
                      <span className="tabular-nums">
                        {pad(i + 1)} / {pad(n)}
                      </span>
                      <span aria-hidden className="h-px w-10 bg-stone/50" />
                      <span>{p.category}</span>
                    </p>
                    <h3 className="display mt-6 text-[clamp(2.6rem,5.4vw,5.8rem)]">{p.title}</h3>
                    <p className="eyebrow mt-4 text-ivory/55">{p.location}</p>
                    <p className="mt-5 max-w-[44ch] leading-[1.7] text-ivory/75">{p.summary}</p>
                    <ArrowLink href={`/projects/${p.slug}`} tone="light" className="mt-8">
                      View project
                    </ArrowLink>
                  </div>
                ))}
              </div>
            </div>

            {/* index */}
            <ol aria-label="Projects" className="absolute top-1/2 right-[var(--gutter)] hidden -translate-y-1/2 md:block">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    data-tick
                    data-on={i === 0}
                    onClick={() => go(i)}
                    className="group flex w-full items-center justify-end gap-5 py-2 text-ivory/45 [text-shadow:0_1px_12px_rgb(18_17_16/0.6)] transition-colors duration-500 hover:text-ivory data-[on=true]:text-ivory"
                  >
                    <span className="eyebrow">{p.title}</span>
                    <span className="eyebrow w-5 tabular-nums">{pad(i + 1)}</span>
                    <span className="relative h-11 w-px bg-ivory/20">
                      <span data-fill className="absolute inset-0 origin-top bg-ivory" style={{ transform: "scaleY(0)" }} />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="frame flex justify-center pt-20 pb-28 md:pt-28 md:pb-36">
        <ArrowLink href="/projects" variant="outline" tone="light">
          View all projects
        </ArrowLink>
      </div>
    </>
  );
}
