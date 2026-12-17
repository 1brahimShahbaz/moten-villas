import { Photo } from "@/components/ui/Photo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SplitLines } from "@/components/ui/SplitLines";
import { company } from "@/lib/content";
import type { ImageKey } from "@/lib/images";

/** Closing call-to-action used at the foot of every page. */
export function CommissionBand({ image = "pergolaNight", id }: { image?: ImageKey; id?: string }) {
  return (
    <section id={id} className="relative isolate min-h-[100svh] overflow-hidden bg-soot text-ivory">
      <Photo image={image} className="!absolute inset-0 -z-10 h-full w-full" imgProps={{ "data-scale-in": true }} grain />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-soot/70 via-soot/35 to-soot" />
      <div className="frame flex min-h-[100svh] flex-col justify-end pt-40 pb-20 md:pb-28">
        <p className="eyebrow mb-10 text-stone" data-reveal>
          Begin a commission
        </p>
        <SplitLines
          as="h2"
          className="display text-[clamp(3.4rem,10.5vw,12rem)]"
          lines={[
            "Your Vision.",
            <>
              <em>Our</em> Commitment.
            </>,
          ]}
        />
        <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="lede max-w-md text-ivory/75 md:col-span-5" data-reveal>
            Tell us about your plot, your family and the way you want to live. We will help you shape the house around it.
          </p>
          <div className="flex flex-wrap gap-4 md:col-span-7 md:justify-end" data-reveal>
            <ArrowLink href="/contact#inquiry" variant="solid" tone="light">
              Start a project inquiry
            </ArrowLink>
            <ArrowLink href={company.whatsappHref} variant="outline" tone="light" external>
              WhatsApp the studio
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
