import { Photo } from "@/components/ui/Photo";
import { SplitLines } from "@/components/ui/SplitLines";
import type { ImageKey } from "@/lib/images";

interface Props {
  /** optional; without it the eyebrow starts with a small bronze mark */
  index?: string;
  eyebrow: string;
  lines: React.ReactNode[];
  intro?: React.ReactNode;
  image?: ImageKey;
  /** "image": full-bleed dark hero · "type": typographic hero on paper */
  variant?: "image" | "type";
  meta?: { label: string; value: string }[];
}

export function PageHero({ index, eyebrow, lines, intro, image, variant = "type", meta }: Props) {
  if (variant === "image" && image) {
    return (
      <section data-hero-dark className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-soot text-ivory">
        <Photo image={image} priority className="!absolute inset-0 -z-10 h-full w-full" imgProps={{ "data-scale-in": true }} grain />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-soot/90 via-soot/30 to-soot/50" />
        <div className="frame pb-16 pt-40 md:pb-20">
          <p className="eyebrow mb-8 flex items-center gap-4 text-ivory/75" data-reveal>
            {index ? <span>{index}</span> : <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-bronze" />}
            <span aria-hidden className="h-px w-10 bg-current opacity-50" />
            <span>{eyebrow}</span>
          </p>
          <SplitLines as="h1" className="display max-w-[16ch] text-[clamp(3.2rem,8.5vw,9.5rem)]" lines={lines} />
          {(intro || meta) && (
            <div className="mt-12 grid gap-10 border-t border-ivory/15 pt-8 md:grid-cols-12">
              {intro && (
                <div className="lede max-w-xl text-ivory/75 md:col-span-6" data-reveal>
                  {intro}
                </div>
              )}
              {meta && (
                <dl className="grid grid-cols-2 gap-6 md:col-span-5 md:col-start-8 md:grid-cols-3" data-reveal>
                  {meta.map((m) => (
                    <div key={m.label}>
                      <dt className="eyebrow mb-2 text-ivory/50">{m.label}</dt>
                      <dd className="font-serif text-xl">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-paper pt-[calc(var(--nav-h)+5rem)] md:pt-[calc(var(--nav-h)+8rem)]">
      <div className="frame">
        <div className="grid gap-y-10 md:grid-cols-12">
          <p className="eyebrow flex items-center gap-4 md:col-span-3" data-reveal>
            {index ? <span>{index}</span> : <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-bronze" />}
            <span aria-hidden className="h-px w-10 bg-current opacity-40" />
            <span>{eyebrow}</span>
          </p>
          <div className="md:col-span-9">
            <SplitLines as="h1" className="display text-[clamp(3.2rem,8.5vw,9.5rem)]" lines={lines} />
            {intro && (
              <div className="lede mt-12 max-w-2xl text-ink/70" data-reveal data-delay="0.3">
                {intro}
              </div>
            )}
          </div>
        </div>
        {image && (
          <div data-reveal-mask className="mt-20 aspect-[16/10] overflow-hidden md:mt-28 md:aspect-[21/9]">
            <Photo image={image} priority sizes="100vw" className="h-full w-full" imgProps={{ "data-scale-in": true }} />
          </div>
        )}
      </div>
    </section>
  );
}
