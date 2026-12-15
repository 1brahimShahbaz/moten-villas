"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { expertise } from "@/lib/content";

/**
 * SECTION 03 — OUR EXPERTISE
 * An editorial index: oversized titles on the right, a single sticky
 * photograph on the left that changes as each discipline is explored.
 */
export function Expertise() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // As the index scrolls past the middle of the viewport, follow it.
  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-index]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(Number((en.target as HTMLElement).dataset.index))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="expertise" aria-label="Our expertise" className="relative bg-paper py-28 md:py-44">
      <div className="frame">
        <div className="mb-20 grid gap-10 md:mb-28 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow index="03">Our expertise</Eyebrow>
          </div>
          <p className="lede max-w-xl text-ink/70 md:col-span-6 md:col-start-7" data-reveal>
            Construction is a sequence of decisions. These four guide every house we build, from the foundations to the final finish.
          </p>
        </div>

        <div className="grid md:grid-cols-12 md:gap-x-8">
          {/* Sticky image stage (desktop) */}
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-[calc(var(--nav-h)+2rem)] aspect-[4/5] overflow-hidden bg-sand">
              {expertise.map((e, i) => (
                <div
                  key={e.title}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-arch)] ${
                    active === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                  }`}
                >
                  <Photo image={e.image} sizes="40vw" className="h-full w-full" />
                </div>
              ))}
              <p className="eyebrow absolute bottom-5 left-5 z-10 text-ivory mix-blend-difference">
                {String(active + 1).padStart(2, "0")} / {String(expertise.length).padStart(2, "0")}
              </p>
            </div>
          </div>

          {/* Index */}
          <ol ref={list} className="md:col-span-7 md:col-start-6 md:pl-8">
            {expertise.map((e, i) => (
              <li
                key={e.title}
                data-index={i}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group border-t border-ink/15 last:border-b"
                tabIndex={0}
              >
                <div className="grid grid-cols-[3rem_1fr] gap-x-4 py-10 md:grid-cols-[4rem_1fr] md:py-14">
                  <span className={`eyebrow pt-4 tabular-nums transition-colors duration-500 ${active === i ? "text-walnut" : "text-taupe"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="eyebrow mb-4 text-taupe">{e.note}</p>
                    <h3
                      className={`display text-[clamp(2.4rem,5vw,5.25rem)] transition-[color,transform] duration-700 ease-[var(--ease-arch)] ${
                        active === i ? "translate-x-0 text-ink" : "text-ink/35 md:translate-x-0"
                      } md:group-hover:translate-x-3`}
                    >
                      {e.title}
                    </h3>
                    <div className="mt-6 md:hidden">
                      <Photo image={e.image} sizes="100vw" className="aspect-[16/10] w-full" />
                    </div>
                    <p className="mt-6 max-w-[46ch] text-[1.02rem] leading-[1.75] text-ink/70">{e.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
