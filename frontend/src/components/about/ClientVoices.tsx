import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitLines } from "@/components/ui/SplitLines";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { CHANNEL_URL, getVideo, testimonialFilms } from "@/lib/videos";

/**
 * Client testimonials, as published on the Moten Villas YouTube channel.
 * A horizontal strip of vertical films that bleeds off the right edge,
 * staggered so it reads as a sequence of portraits rather than a grid.
 */
export function ClientVoices({ index = "05" }: { index?: string }) {
  return (
    <section id="voices" aria-label="Client voices" className="overflow-hidden bg-soot py-28 text-ivory md:py-40">
      <div className="frame mb-16 grid gap-10 md:mb-24 md:grid-cols-12 md:items-end">
        <div className="md:col-span-3 md:self-start">
          <Eyebrow index={index} className="text-stone">
            Client voices
          </Eyebrow>
        </div>
        <div className="md:col-span-6">
          <SplitLines
            className="display text-[clamp(2.6rem,5.5vw,6rem)]"
            lines={[
              "In their",
              <>
                <em className="text-stone">own words.</em>
              </>,
            ]}
          />
        </div>
        <p className="text-sm leading-relaxed text-ivory/55 md:col-span-3" data-reveal>
          Clients and collaborators on building with Moten Villas, filmed for our YouTube channel.
        </p>
      </div>

      <ul
        aria-label="Testimonial films"
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {testimonialFilms.map((key, i) => {
          const v = getVideo(key);
          return (
            <li
              key={key}
              className={`w-[64vw] shrink-0 snap-start sm:w-[40vw] md:w-[24vw] xl:w-[18vw] ${i % 2 ? "md:mt-20" : ""}`}
              data-reveal
              data-delay={String(Math.min(i, 4) * 0.08)}
            >
              <VideoEmbed video={key} label="Play" />
              <div className="mt-4 border-t border-ivory/15 pt-4">
                <p className="font-serif text-xl leading-tight">{v.person?.name}</p>
                {v.person?.role && <p className="eyebrow mt-2 text-ivory/50">{v.person.role}</p>}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="frame mt-12 flex flex-wrap items-center justify-between gap-6 md:mt-16">
        <p className="eyebrow text-ivory/40" aria-hidden>
          Scroll sideways for more →
        </p>
        <ArrowLink href={CHANNEL_URL} tone="light" external>
          More on YouTube
        </ArrowLink>
      </div>
    </section>
  );
}
