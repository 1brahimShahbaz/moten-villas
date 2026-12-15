"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { process } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * SECTION 02 — OUR PROCESS
 * Desktop: the six stages travel horizontally while the section is pinned,
 * read like a sequence of rooms. Mobile / reduced motion: a vertical sequence.
 */
export function ProcessJourney() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo("[data-process-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        gsap.utils.toArray<HTMLElement>("[data-process-img]").forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" aria-label="Our process" className="relative overflow-hidden bg-charcoal text-ivory">
      <div ref={track} className="flex flex-col lg:h-[100svh] lg:w-max lg:flex-row lg:items-stretch">
        {/* Intro panel */}
        <div className="frame flex flex-col justify-between pt-28 pb-16 lg:w-[42vw] lg:pt-[calc(var(--nav-h)+4rem)] lg:pb-16">
          <div>
            <Eyebrow index="02" className="text-stone">
              Our process
            </Eyebrow>
            <h2 className="display mt-10 text-[clamp(3rem,6.2vw,7rem)]">
              Six stages.
              <br />
              <em className="text-stone">One</em> accountable team.
            </h2>
          </div>
          <div className="mt-12 max-w-sm space-y-8">
            <p className="text-ivory/65 leading-[1.75]">
              From the first conversation to the day you receive the keys, each stage is planned, documented and supervised so there are no surprises.
            </p>
            <ArrowLink href="/process" tone="light">
              The full process
            </ArrowLink>
          </div>
        </div>

        {/* Stages */}
        {process.map((p, i) => (
          <article
            key={p.n}
            className="frame relative flex flex-col border-t border-ivory/10 py-16 lg:w-[34vw] lg:min-w-[30rem] lg:border-t-0 lg:border-l lg:px-[2.75vw] lg:pt-[calc(var(--nav-h)+4rem)] lg:pb-16"
          >
            <div className="flex items-baseline justify-between">
              <span className="display text-[clamp(4.5rem,8vw,8.5rem)] leading-none text-ivory/90">{p.n}</span>
              <span className="eyebrow text-stone">
                Stage {i + 1} / {process.length}
              </span>
            </div>
            <div className="photo mt-8 aspect-[16/10] lg:mt-auto lg:aspect-[4/3]">
              <Photo image={p.image} sizes="(min-width:1024px) 34vw, 100vw" className="h-full w-full" imgProps={{ "data-process-img": true, className: "scale-[1.2]" }} />
            </div>
            <h3 className="mt-8 font-serif text-[clamp(1.9rem,2.4vw,2.6rem)] leading-[1.05]">{p.title}</h3>
            <p className="mt-2 font-serif text-xl italic text-stone">{p.short}</p>
            <p className="mt-5 max-w-[40ch] text-[0.97rem] leading-[1.7] text-ivory/65">{p.body}</p>
          </article>
        ))}
        <div aria-hidden className="hidden lg:block lg:w-[8vw]" />
      </div>

      {/* progress */}
      <div aria-hidden className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-px bg-ivory/15 lg:block">
        <div data-process-bar className="h-full origin-left bg-stone" />
      </div>
    </section>
  );
}
