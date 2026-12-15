import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { ProjectsIndex } from "@/components/projects/ProjectsIndex";
import { CommissionBand } from "@/components/layout/CommissionBand";
import { FilmIndex } from "@/components/projects/FilmIndex";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        lines={[
          "Homes, and the",
          <>
            lives <em>inside them.</em>
          </>,
        ]}
        intro={
          <p>A portfolio of residences, renovations, interiors and workplaces.</p>
        }
      />
      <div className="h-16 bg-paper md:h-24" />
      <ProjectsIndex />
      <FilmIndex />
      <CommissionBand image="cantilever" />
    </>
  );
}
