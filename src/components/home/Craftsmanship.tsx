import { ParallaxPhoto } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitLines } from "@/components/ui/SplitLines";
import { craft } from "@/lib/content";

/**
 * SECTION 05 — CRAFTSMANSHIP
 * A slow, asymmetric contact sheet of close-ups. Each frame drifts at a
 * slightly different rate, like moving past details in a room.
 */
const layout = [
  { col: "md:col-span-5 md:col-start-1", aspect: "aspect-[4/5]", drift: "10", offset: "" },
  { col: "md:col-span-4 md:col-start-8", aspect: "aspect-[3/4]", drift: "18", offset: "md:mt-48" },
  { col: "md:col-span-3 md:col-start-2", aspect: "aspect-square", drift: "14", offset: "md:-mt-10" },
  { col: "md:col-span-5 md:col-start-6", aspect: "aspect-[5/4]", drift: "8", offset: "md:mt-24" },
  { col: "md:col-span-4 md:col-start-1", aspect: "aspect-[3/4]", drift: "16", offset: "md:mt-10" },
  { col: "md:col-span-6 md:col-start-6", aspect: "aspect-[16/10]", drift: "10", offset: "md:mt-40" },
];

export function Craftsmanship() {
  return (
    <section id="craft" aria-label="Craftsmanship" className="relative bg-sand py-28 md:py-44">
      <div className="frame">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow index="05">Craftsmanship</Eyebrow>
          </div>
          <div className="md:col-span-9">
            <SplitLines
              className="display text-[clamp(2.6rem,6vw,6.75rem)] text-ink"
              lines={[
                "Quality is not added",
                <>
                  at the end. <em className="text-walnut">It is built in.</em>
                </>,
              ]}
            />
          </div>
        </div>

        <div className="mt-24 grid gap-x-8 gap-y-16 md:mt-36 md:grid-cols-12 md:gap-y-0">
          {craft.map((c, i) => {
            const l = layout[i];
            return (
              <figure key={c.title} className={`${l.col} ${l.offset}`}>
                <ParallaxPhoto image={c.image} className={l.aspect} sizes="(min-width:768px) 40vw, 100vw" strength={Number(l.drift)} />
                <figcaption className="mt-5 grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-ink/15 pt-4">
                  <span className="eyebrow pt-1 text-taupe tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight text-ink">{c.title}</span>
                    <span className="mt-1 block max-w-[34ch] text-[0.92rem] leading-relaxed text-ink/60">{c.caption}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
