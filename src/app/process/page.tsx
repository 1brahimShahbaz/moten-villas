import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { CommissionBand } from "@/components/layout/CommissionBand";

export const metadata: Metadata = { title: "Our Process" };

export default function ProcessPage() {
  return (
    <>
      <PageHero
        variant="image"
        image="stairIvory"
        index="04"
        eyebrow="Our process"
        lines={[
          "A clear path,",
          <>
            <em>step by step.</em>
          </>,
        ]}
        intro={<p>Building a home is a long process. We make it a clear one, with six defined stages, each with its own decisions, documents and sign-off.</p>}
        meta={[
          { label: "Stages", value: "06" },
          { label: "Point of contact", value: "One" },
          { label: "Supervision", value: "On site" },
        ]}
      />
      <ProcessTimeline />
      <CommissionBand image="entrance" />
    </>
  );
}
