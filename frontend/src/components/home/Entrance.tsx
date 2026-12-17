import { Photo, ParallaxPhoto } from "@/components/ui/Photo";
import { SplitLines } from "@/components/ui/SplitLines";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { company } from "@/lib/content";
import { Odometer } from "@/components/motion/Odometer";

/** SECTION 02 — ENTERING THE HOME: who Moten Villas are. */
export function Entrance() {
  return (
    <section id="entrance" aria-label="Entering the home" className="relative bg-ivory pt-28 pb-32 md:pt-44 md:pb-52">
      <div className="frame">
        <div className="grid gap-y-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow index="02">Entering the home</Eyebrow>
          </div>
          <div className="md:col-span-9">
            <SplitLines
              className="display text-[clamp(2.5rem,5.6vw,6.25rem)] text-ink"
              lines={[
                <>A home is felt</>,
                <>
                  <em>before</em> it is understood.
                </>,
              ]}
            />
          </div>
        </div>

        {/* Composition: tall threshold image, offset detail, text column */}
        <div className="mt-20 grid gap-y-14 md:mt-32 md:grid-cols-12 md:gap-x-8">
          <div className="relative md:col-span-7 md:col-start-1">
            <div data-reveal-mask className="aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <Photo image="entrance" sizes="(min-width: 768px) 58vw, 100vw" className="h-full w-full" imgProps={{ "data-scale-in": true }} />
            </div>
            <p className="eyebrow mt-4 text-taupe">The threshold — stone, timber, shadow</p>
          </div>

          <div className="flex flex-col justify-between md:col-span-4 md:col-start-9">
            <div className="space-y-6 text-[1.05rem] leading-[1.75] text-ink/75" data-reveal>
              <p>
                For more than {company.experience.replace("+", "")} years, Moten Villas has built homes in Karachi with one idea in mind: a house should be
                shaped around the people who live in it.
              </p>
              <p>
                Our experience covers infrastructure, interior design, value engineering and project management, and every project is
                supervised by professionals from start to finish.
              </p>
              <p>We see each house as the start of a lifetime relationship with the family who lives there.</p>
            </div>

            <div className="mt-16 md:mt-0">
              <ParallaxPhoto image="travertineHall" sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[4/3] w-full md:w-[115%] md:-ml-[15%]" strength={14} />
              <div className="mt-10 flex items-end justify-between gap-6 border-t border-ink/15 pt-6">
                <div>
                  <p className="display text-[4.5rem] leading-none text-walnut">
                    <Odometer value={company.experience} />
                  </p>
                  <p className="eyebrow mt-3 text-taupe">Years building in Karachi</p>
                </div>
                <ArrowLink href="/about">Our story</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
