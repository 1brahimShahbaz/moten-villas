import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectStory } from "@/components/home/ProjectStory";
import { projects, type Project } from "@/lib/content";

/**
 * SECTION 05 — SELECTED PROJECTS ("Houses, lived in.")
 * A pinned story (see ProjectStory). The asymmetric grid below is the
 * reduced-motion / pre-hydration fallback.
 */
const layout = [
  { col: "md:col-span-7", aspect: "aspect-[4/3]", offset: "" },
  { col: "md:col-span-4 md:col-start-9", aspect: "aspect-[3/4]", offset: "md:mt-40" },
  { col: "md:col-span-5 md:col-start-2", aspect: "aspect-[4/5]", offset: "md:-mt-24" },
  { col: "md:col-span-5 md:col-start-8", aspect: "aspect-[5/4]", offset: "md:mt-16" },
];

export function ProjectCard({ project, aspect, sizes, priority }: { project: Project; aspect: string; sizes: string; priority?: boolean }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block" data-cursor="View" data-handoff>
      <div className={`photo ${aspect}`}>
        <Photo
          image={project.image}
          sizes={sizes}
          priority={priority}
          className="h-full w-full"
          imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-arch)] group-hover:scale-[1.045]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-serif text-[clamp(1.7rem,2.4vw,2.4rem)] leading-tight">
            <span className="link-line">{project.title}</span>
          </h3>
          <p className="mt-1 text-sm opacity-60">{project.location}</p>
        </div>
        <p className="eyebrow pt-2 opacity-60">{project.category}</p>
      </div>
    </Link>
  );
}

export function SelectedProjects() {
  const featured = projects.slice(0, 4);
  const head = (
    <>
      <div className="md:col-span-7">
        <Eyebrow index="05" className="text-stone">
          Selected projects
        </Eyebrow>
        <h2 className="display mt-10 text-[clamp(3rem,7vw,8rem)]">
          Houses, <em className="text-stone">lived in.</em>
        </h2>
      </div>
      <div className="md:col-span-4 md:col-start-9">
        <p className="leading-[1.75] text-ivory/60">
          Homes, renovations and interiors across Karachi, each supervised by our own team from first drawing to handover.
        </p>
      </div>
    </>
  );

  return (
    <section id="projects" aria-label="Selected projects" className="relative bg-soot text-ivory">
      <ProjectStory projects={featured} head={head}>
        <div className="focus-tiles grid gap-y-20 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
          {featured.map((p, i) => (
            <div key={p.slug} className={`${layout[i].col} ${layout[i].offset}`} data-reveal data-tile>
              <ProjectCard project={p} aspect={layout[i].aspect} sizes="(min-width:768px) 55vw, 100vw" />
            </div>
          ))}
        </div>
        <div className="mt-24 flex justify-center md:mt-32" data-reveal>
          <ArrowLink href="/projects" variant="outline" tone="light">
            View all projects
          </ArrowLink>
        </div>
      </ProjectStory>
    </section>
  );
}
