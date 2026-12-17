"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitLines } from "@/components/ui/SplitLines";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { company, journeyIntro, journeyRooms } from "@/lib/content";
import manifest from "@/lib/journey.manifest.json";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COMPOSITION = "/journey/index.html";
const POSTER = "/journey/poster.webp";
const LAST = manifest.count - 1;
const DURATION = manifest.count / manifest.fps;
const TOTAL = journeyRooms.length;
/** Share of the remaining distance the playhead covers per 60 Hz frame. */
const EASE = 0.14;

/** Frame position (0…LAST) → composition time, matching the tween in /journey/index.html. */
const toTime = (pos: number) => (pos / LAST) * DURATION;

/** "Line one|*italic* line two" → line nodes for <SplitLines>. */
function lines(title: string) {
  return title.split("|").map((line, i) => (
    <Fragment key={i}>{line.split(/(\*[^*]+\*)/).map((part, j) => (part.startsWith("*") ? <em key={j}>{part.slice(1, -1)}</em> : part))}</Fragment>
  ));
}

type Player = HTMLElement & { seek: (t: number) => void; ready: boolean };
type SetKey = keyof typeof manifest.sets;

/** Cover-fit box for a frame set: fills the viewport at the set's aspect ratio. */
function coverBox(set: SetKey): React.CSSProperties {
  const { width, height } = manifest.sets[set];
  const r = width / height;
  return { width: `max(100%, ${(r * 100).toFixed(3)}svh)`, height: `max(100%, ${(100 / r).toFixed(3)}vw)` };
}

/**
 * SECTION 01 — THE JOURNEY
 * One continuous walk through a house. A HyperFrames composition (a frame
 * sequence on a canvas, see public/journey/index.html) sits pinned behind
 * the page; scrolling seeks it, so the visitor moves from the street,
 * through the rooms, out to the courtyard and back to the facade at dusk.
 * Each room's text arrives from alternating sides as it passes.
 *
 * Without JS or with reduced motion: the poster stays and the text simply
 * scrolls; nothing is hidden.
 */
export function Journey() {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const target = useRef(0);
  // Room label is updated directly (no React re-render mid-scroll).
  const roomNumber = useRef<HTMLSpanElement>(null);
  const roomLabel = useRef<HTMLSpanElement>(null);
  const [live, setLive] = useState(false);
  // Landscape screens get the 1920×1080 set; portrait screens the 608×1080 centre crop.
  const [set, setSet] = useState<SetKey>("d");

  /* ── Mount the HyperFrames player (client only, motion allowed) ── */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let raf = 0;
    let shown = -1;
    let el: Player | null = null;

    import("@hyperframes/player").then(() => {
      if (cancelled || !host.current) return;
      el = document.createElement("hyperframes-player") as Player;
      const chosen: SetKey = window.matchMedia("(orientation: portrait)").matches ? "m" : "d";
      setSet(chosen);
      el.setAttribute("src", `${COMPOSITION}?set=${chosen}`);
      el.setAttribute("width", String(manifest.sets[chosen].width));
      el.setAttribute("height", String(manifest.sets[chosen].height));
      for (const a of ["muted", "audio-locked", "disable-click-to-play", "disable-fullscreen", "no-load-timeout"]) el.setAttribute(a, "");
      el.setAttribute("assets-loading-ui", "none");
      el.style.cssText = "display:block;width:100%;height:100%;background:transparent";
      el.addEventListener("ready", () => {
        el?.seek(toTime(target.current));
        shown = target.current;
        setLive(true);
      });
      host.current.appendChild(el);
      player.current = el;

      // The playhead glides toward the scroll target (frame-rate independent
      // easing), so wheel steps and fast flicks turn into continuous motion.
      // At most one seek per animation frame, and none once it has settled.
      let lastT = performance.now();
      const loop = (now: number) => {
        const dt = Math.min(64, now - lastT);
        lastT = now;
        if (el?.ready) {
          const gap = target.current - shown;
          if (Math.abs(gap) > 0.004) {
            shown = Math.abs(gap) < 0.02 ? target.current : shown + gap * (1 - Math.pow(1 - EASE, dt / 16.67));
            el.seek(toTime(shown));
          }
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      el?.remove();
      player.current = null;
    };
  }, []);

  /* ── Scroll → frame position, and the side panels ── */
  useGSAP(
    () => {
      const root = section.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Each room owns the scroll span while its block crosses the middle of the viewport.
        let segments: { y0: number; y1: number; from: number; to: number }[] = [];
        const measure = () => {
          const top = root.getBoundingClientRect().top;
          const vh = window.innerHeight;
          const blocks = gsap.utils.toArray<HTMLElement>("[data-journey-room]", root);
          const end = root.offsetHeight - vh;
          segments = blocks.map((b, i) => {
            const r = b.getBoundingClientRect();
            const chapter = manifest.chapters[i];
            const y0 = i === 0 ? 0 : r.top - top - vh / 2;
            const y1 = i === blocks.length - 1 ? end : r.bottom - top - vh / 2;
            return { y0, y1, from: chapter.from, to: chapter.to };
          });
        };

        let lastRoom = -1;
        const update = (self: ScrollTrigger) => {
          const y = self.scroll() - self.start;
          const found = segments.findIndex((s) => y < s.y1);
          const i = found === -1 ? segments.length - 1 : found;
          const s = segments[i];
          if (!s) return;
          const p = gsap.utils.clamp(0, 1, (y - s.y0) / Math.max(1, s.y1 - s.y0));
          target.current = s.from + p * (s.to - s.from);
          if (progressBar.current) progressBar.current.style.transform = `scaleX(${self.progress})`;
          if (i !== lastRoom) {
            lastRoom = i;
            const r = journeyRooms[i];
            if (roomNumber.current) roomNumber.current.textContent = String(i + 1).padStart(2, "0");
            if (roomLabel.current && r) {
              roomLabel.current.textContent = r.label;
              roomLabel.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "cubic-bezier(0.22,1,0.36,1)" });
            }
          }
        };

        const st = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          onRefresh: (self) => {
            measure();
            update(self);
          },
          onUpdate: update,
        });

        // Room text slides in from its side, holds, then drifts out.
        gsap.utils.toArray<HTMLElement>("[data-journey-panel]", root).forEach((panel) => {
          const dir = panel.dataset.side === "right" ? 1 : -1;
          gsap
            .timeline({
              defaults: { ease: "none" },
              // Fully gone before it reaches the navigation bar.
              scrollTrigger: { trigger: panel, start: "top 95%", end: "bottom 30%", scrub: 0.6 },
            })
            .fromTo(panel, { opacity: 0, x: dir * 90 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" })
            .to(panel, { opacity: 1, duration: 0.35 })
            .to(panel, { opacity: 0, x: dir * -40, duration: 0.35, ease: "power2.in" });
        });

        // The intro headline lifts away as the walk begins.
        gsap.to("[data-journey-intro-copy]", {
          opacity: 0,
          y: -80,
          ease: "none",
          scrollTrigger: { trigger: "[data-journey-intro]", start: "top top", end: "bottom 35%", scrub: 0.6 },
        });
        gsap.to("[data-journey-cue]", {
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "+=200", scrub: true },
        });

        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: section },
  );


  return (
    <section ref={section} id="journey" aria-label="A walk through the house" data-hero-dark className="relative overflow-x-clip bg-soot text-ivory">
      {/* overflow-x-clip above: the side panels slide in from off screen; clip (not hidden) keeps the sticky stage working on phones */}
      {/* ── Stage: pinned behind the text for the whole walk ── */}
      <div aria-hidden className="sticky top-0 -mb-[100svh] h-[100svh] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={coverBox(set)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
          <div ref={host} className={`absolute inset-0 transition-opacity duration-1000 ease-[var(--ease-arch)] ${live ? "opacity-100" : "opacity-0"}`} />
        </div>

        {/* Tonal overlays: legible text on both sides, architecture clear in the middle.
            The real footage is bright (white curtains, pale walls), so there is also a light
            overall dim, stronger on phones where the text spans the full width. */}
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-soot/10 max-md:bg-soot/35" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-soot/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-soot/80 via-soot/25 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[85%] bg-gradient-to-r from-soot/75 via-soot/35 to-transparent md:w-[50%]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[50%] bg-gradient-to-l from-soot/75 via-soot/35 to-transparent max-md:hidden" />

        {/* Where we are in the house */}
        {/* Centred, so it never sits under the side panels */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pb-7 max-md:hidden motion-reduce:hidden">
          <p className="eyebrow flex items-center gap-4 text-ivory/75">
            <span className="tabular-nums">
              <span ref={roomNumber}>01</span> / {String(TOTAL).padStart(2, "0")}
            </span>
            <span className="h-px w-8 bg-current opacity-50" />
            <span ref={roomLabel}>{journeyRooms[0].label}</span>
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 h-px bg-ivory/15 motion-reduce:hidden">
          <div ref={progressBar} className="h-full origin-left bg-ivory/70" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>

      {/* ── The walk: intro, then one block per room ── */}
      <div className="relative z-10">
        {/* Arrival: the headline screen plus a long approach to the front door */}
        <div data-journey-room>
        <header data-journey-intro className="frame relative flex h-[100svh] flex-col justify-end pb-[13vh] md:pb-[14vh]">
          <div data-journey-intro-copy className="will-change-[transform,opacity]">
            <p className="eyebrow mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-ivory/80" data-reveal data-delay="0.2">
              <span>{journeyIntro.eyebrow[0]}</span>
              <span aria-hidden className="h-px w-6 bg-current opacity-50 md:w-10" />
              <span>{journeyIntro.eyebrow[1]}</span>
            </p>
            <SplitLines as="h1" className="display max-w-[14ch] text-[clamp(3.4rem,9.2vw,10.5rem)]" lines={lines(journeyIntro.title)} />
            <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
              <p className="lede max-w-[34ch] text-ivory/80 md:col-span-5" data-reveal data-delay="0.6">
                {journeyIntro.lede}
              </p>
              <div className="hidden text-ivory/60 md:col-span-7 md:flex md:justify-end md:gap-16" data-reveal data-delay="0.8">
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
          <div data-journey-cue className="absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-3 text-ivory/70 max-md:hidden">
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
              <span className="scroll-cue-line absolute inset-0 bg-ivory" />
            </span>
            <span className="eyebrow">Scroll to walk through</span>
          </div>
        </header>
        <div aria-hidden className="h-[140svh]" />
        </div>

        {journeyRooms.slice(1).map((r, n) => {
          const right = n % 2 === 1;
          return (
            <article key={r.id} id={`journey-${r.id}`} data-journey-room aria-label={r.label} className="frame flex min-h-[230svh] items-center">
              <div
                data-journey-panel
                data-side={right ? "right" : "left"}
                className={`w-full max-w-[30rem] will-change-[transform,opacity] [text-shadow:0_1px_2px_rgb(18_17_16/0.4),0_1px_24px_rgb(18_17_16/0.55)] ${right ? "ml-auto md:mr-[4vw]" : "md:ml-[2vw]"}`}
              >
                <p className="eyebrow flex items-center gap-4 text-stone">
                  <span className="tabular-nums">{String(n + 2).padStart(2, "0")}</span>
                  <span aria-hidden className="h-px w-10 bg-current opacity-50" />
                  <span>{r.label}</span>
                </p>
                <h2 className="display mt-8 text-[clamp(2.6rem,5vw,5.25rem)]">
                  {lines(r.title).map((l, i) => (
                    <span key={i} className="block">
                      {l}
                    </span>
                  ))}
                </h2>
                <p className="mt-8 max-w-[38ch] text-[1.05rem] leading-[1.75] text-ivory/80">{r.body}</p>
                {r.link && (
                  <ArrowLink href={r.link.href} tone="light" className="mt-10">
                    {r.link.label}
                  </ArrowLink>
                )}
              </div>
            </article>
          );
        })}
        <div aria-hidden className="h-[40svh]" />
      </div>
    </section>
  );
}
