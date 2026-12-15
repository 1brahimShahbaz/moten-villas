"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/home/SelectedProjects";
import { projectCategories, projects, type Project } from "@/lib/content";

/**
 * Gallery rhythm: a full-width feature, then an aligned pair (7 + 5 columns,
 * equal heights, sides alternating), repeating. A pair left with one project
 * becomes a feature, so filtering never leaves holes.
 */
type Row = { kind: "feature"; items: Project[] } | { kind: "pair"; items: Project[]; flip: boolean };
function rows(list: Project[]): Row[] {
  const out: Row[] = [];
  let i = 0;
  let pairs = 0;
  while (i < list.length) {
    if (out.length % 2 === 0 || list.length - i === 1) {
      out.push({ kind: "feature", items: [list[i]] });
      i += 1;
    } else {
      out.push({ kind: "pair", items: list.slice(i, i + 2), flip: pairs++ % 2 === 1 });
      i += 2;
    }
  }
  return out;
}

export function ProjectsIndex() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const [view, setView] = useState<"gallery" | "list">("gallery");
  const list = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter]);

  return (
    <section className="bg-paper pb-32 md:pb-44">
      <div className="frame">
        {/* Controls */}
        <div className="mb-16 flex flex-wrap items-center justify-between gap-4 border-y border-ink/15 py-5 md:mb-24">
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-x-6 gap-y-2">
            {projectCategories.map((c) => {
              const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => setFilter(c)}
                  className={`eyebrow flex items-start gap-1 transition-opacity duration-300 ${filter === c ? "opacity-100" : "opacity-45 hover:opacity-80"}`}
                >
                  <span className={filter === c ? "link-line [background-size:100%_1px]" : ""}>{c}</span>
                  <sup className="text-[0.55rem] tabular-nums">{count}</sup>
                </button>
              );
            })}
          </div>
          <div className="flex gap-4" aria-label="View">
            {(["gallery", "list"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`eyebrow transition-opacity ${view === v ? "opacity-100" : "opacity-40 hover:opacity-80"}`}>
                {v}
              </button>
            ))}
          </div>
        </div>

        {view === "gallery" ? (
          <div key={filter} className="focus-tiles page-enter space-y-20 md:space-y-28">
            {rows(list).map((row, r) =>
              row.kind === "feature" ? (
                <div key={r} data-tile>
                  <ProjectCard project={row.items[0]} aspect="aspect-[16/9] md:aspect-[21/9]" sizes="100vw" />
                </div>
              ) : (
                <div key={r} className="grid gap-y-20 md:grid-cols-12 md:gap-x-8">
                  {row.items.map((p, k) => {
                    const wide = row.flip ? k === 1 : k === 0;
                    return (
                      <div key={p.slug} className={wide ? "md:col-span-7" : "md:col-span-5"} data-tile>
                        {/* equal heights: 7 cols at 4:3, 5 cols at ~20:21 */}
                        <ProjectCard project={p} aspect={wide ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[20/21]"} sizes="(min-width:768px) 58vw, 100vw" />
                      </div>
                    );
                  })}
                </div>
              ),
            )}
          </div>
        ) : (
          <ul key={filter} className="focus-list page-enter border-t border-ink/15">
            {list.map((p, i) => (
              <li key={p.slug} className="border-b border-ink/15">
                <a
                  href={`/projects/${p.slug}`}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-7 md:grid-cols-[4rem_1.6fr_1fr_1fr_6rem]"
                  data-cursor="View"
                >
                  <span className="eyebrow tabular-nums text-taupe">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(1.9rem,3.4vw,3.25rem)]">{p.title}</span>
                  <span className="col-start-2 text-sm text-ink/55 md:col-start-auto">{p.location}</span>
                  <span className="eyebrow col-start-2 text-ink/60 md:col-start-auto">{p.category}</span>
                  <span className="eyebrow hidden justify-self-end text-ink/40 md:block">{p.year}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {list.length === 0 && <p className="py-20 text-center text-ink/50">No projects in this category yet.</p>}
      </div>
    </section>
  );
}
