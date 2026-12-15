"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import { process } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Step-by-step timeline (ref: Osmo "Step-by-step Timeline").
 * A drawn line fills as you read; a large sticky numeral keeps track of
 * where you are in the journey.
 */
export function ProcessTimeline() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 55%", end: "bottom 55%", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    const steps = root.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!steps) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))), {
      rootMargin: "-50% 0px -50% 0px",
    });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="bg-paper py-24 md:py-36">
      <div className="frame grid md:grid-cols-12 md:gap-x-10">
        {/* Sticky counter */}
        <div className="hidden md:col-span-4 md:block">
          <div className="sticky top-[calc(var(--nav-h)+3rem)]">
            <p className="eyebrow text-taupe">Stage</p>
            <div className="relative mt-4 h-[clamp(8rem,14vw,14rem)] overflow-hidden">
              {process.map((p, i) => (
                <span
                  key={p.n}
                  aria-hidden
                  className="display absolute inset-0 text-[clamp(8rem,14vw,14rem)] leading-none text-walnut transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.625,0.05,0,1)]"
                  style={{ transform: `translateY(${(i - active) * 100}%)`, opacity: i === active ? 1 : 0 }}
                >
                  {p.n}
                </span>
              ))}
            </div>
            <p className="mt-6 font-serif text-2xl">{process[active].title}</p>
            <div className="mt-8 flex gap-1.5" aria-hidden>
              {process.map((p, i) => (
                <span key={p.n} className={`h-px flex-1 transition-colors duration-500 ${i <= active ? "bg-ink" : "bg-ink/15"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Steps */}
        <ol data-steps className="relative md:col-span-8">
          <span aria-hidden className="absolute top-0 bottom-0 left-[0.55rem] w-px bg-ink/12 md:left-[0.7rem]" />
          <span aria-hidden data-line className="absolute top-0 bottom-0 left-[0.55rem] w-px origin-top bg-walnut md:left-[0.7rem]" />
          {process.map((p, i) => (
            <li key={p.n} data-step={i} className="relative grid grid-cols-[2.2rem_1fr] gap-x-5 pb-24 last:pb-0 md:grid-cols-[3rem_1fr] md:pb-36">
              <span
                aria-hidden
                className={`relative z-10 mt-3 block h-[1.1rem] w-[1.1rem] rotate-45 border transition-colors duration-500 md:h-[1.4rem] md:w-[1.4rem] ${
                  i <= active ? "border-walnut bg-walnut" : "border-ink/30 bg-paper"
                }`}
              />
              <div>
                <p className="eyebrow text-taupe">
                  Stage {p.n} <span className="md:hidden">/ 06</span>
                </p>
                <h2 className="display mt-4 text-[clamp(2.4rem,4.4vw,4.5rem)]">{p.title}</h2>
                <p className="mt-3 font-serif text-2xl italic text-walnut">{p.short}</p>
                <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
                  <Photo image={p.image} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/3]" />
                  <div>
                    <p className="leading-[1.8] text-ink/70">{p.body}</p>
                    <p className="eyebrow mt-8 mb-3 text-taupe">What you receive</p>
                    <ul className="border-t border-ink/15">
                      {p.outcomes.map((o) => (
                        <li key={o} className="border-b border-ink/15 py-3 text-[0.95rem]">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
