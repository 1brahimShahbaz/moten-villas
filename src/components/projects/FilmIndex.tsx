"use client";

import { useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { CHANNEL_URL, getVideo, projectFilms, type VideoKey } from "@/lib/videos";

/**
 * "Built and filmed": houses Moten Villas has published on YouTube.
 * A projection on the left, a typographic register on the right.
 * Choosing a title loads it into the player and starts it.
 */
export function FilmIndex() {
  const [current, setCurrent] = useState<VideoKey>(projectFilms[0]);
  const [chosen, setChosen] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const v = getVideo(current);

  const choose = (key: VideoKey) => {
    setChosen(true);
    setCurrent(key);
    // On small screens the player is above the list, out of view: bring it back.
    const el = player.current;
    if (el && el.getBoundingClientRect().top < 0) {
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -96, duration: 1.2 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="films" aria-label="Project films" className="scroll-mt-24 bg-soot py-28 text-ivory md:py-44">
      <div className="frame">
        <div className="mb-16 grid gap-10 md:mb-24 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow index="F" className="text-stone">
              On film
            </Eyebrow>
            <h2 className="display mt-10 text-[clamp(3rem,7vw,8rem)]">
              Built, <em className="text-stone">and filmed.</em>
            </h2>
          </div>
          <p className="leading-[1.75] text-ivory/60 md:col-span-4 md:col-start-9" data-reveal>
            Houses built by Moten Villas across DHA Karachi, as published on our YouTube channel. Plot sizes and locations are as stated in each film.
          </p>
        </div>

        <div className="grid gap-14 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7">
            <div ref={player} className="md:sticky md:top-28" data-reveal>
              <VideoEmbed key={current} video={current} autoPlay={chosen} />
              <div className="mt-5 flex items-start justify-between gap-6 border-t border-ivory/15 pt-4" aria-live="polite">
                <p className="font-serif text-2xl leading-tight">{v.title}</p>
                <p className="eyebrow shrink-0 pt-2 text-ivory/50">{v.meta}</p>
              </div>
            </div>
          </div>

          <ol className="focus-list border-t border-ivory/15 md:col-span-5" data-reveal>
            {projectFilms.map((key, i) => {
              const f = getVideo(key);
              const active = key === current;
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => choose(key)}
                    aria-pressed={active}
                    className={`grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 text-left border-b border-ivory/15 py-5 transition-colors duration-500 ${active ? "text-ivory" : "text-ivory/55 hover:text-ivory"}`}
                  >
                    <span className="eyebrow tabular-nums text-stone">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-serif text-[1.35rem] leading-snug">{f.title}</span>
                      <span className="eyebrow mt-1.5 block opacity-60">{f.meta}</span>
                    </span>
                    <span className="eyebrow tabular-nums opacity-60">
                      {active && <span aria-hidden className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-bronze align-middle" />}
                      {f.duration}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-20 flex justify-center md:mt-28" data-reveal>
          <ArrowLink href={CHANNEL_URL} variant="outline" tone="light" external>
            Watch on YouTube
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
