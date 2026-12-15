import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitLines } from "@/components/ui/SplitLines";
import { FilmShowcase } from "@/components/home/FilmShowcase";
import { homeFilm } from "@/lib/videos";

/**
 * SECTION 03 — ON FILM
 * After the walk through one house, more of the houses we have built:
 * one DHA film opening to full bleed and playing on its own (muted, with a
 * Sound button), then a strip of reels from the channel.
 */
export function FilmReel() {
  return (
    <section id="film" aria-label="On film" className="relative overflow-hidden bg-charcoal py-28 text-ivory md:py-44">
      <div className="frame">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-3 md:self-start">
            <Eyebrow index="03" className="text-stone">
              On film
            </Eyebrow>
          </div>
          <div className="md:col-span-6">
            <SplitLines
              className="display text-[clamp(2.6rem,6vw,6.75rem)]"
              lines={[
                "More houses,",
                <>
                  <em className="text-stone">on film.</em>
                </>,
              ]}
            />
          </div>
          <p className="max-w-[30ch] leading-[1.75] text-ivory/60 md:col-span-3" data-reveal>
            Houses we have built across DHA Karachi, filmed on completion and published on our channel.
          </p>
        </div>
      </div>

      <FilmShowcase feature={homeFilm.feature} reels={homeFilm.reels} />
    </section>
  );
}
