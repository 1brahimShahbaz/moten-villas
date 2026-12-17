"use client";

import { Fragment, useMemo, useState } from "react";
import { Play } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { company, finder, startingPoints, type FinderQuestion, type StartingPoint } from "@/lib/content";
import { getVideo, watchUrl } from "@/lib/videos";

type Answers = Partial<Record<FinderQuestion, string>>;

const ORDERED: Partial<Record<FinderQuestion, string[]>> = {
  plot: ["small", "mid", "large"],
  budget: ["essential", "comfortable", "premium", "signature"],
};

/** 0..1 for one answer: exact 1, neighbouring band ½, unknown fact 0.35, mismatch 0. */
function matchOne(q: FinderQuestion, answer: string, fact: string | null): number {
  if (q === "location") {
    if (answer === "unsure") return 1;
    if (fact === null) return answer === "dha" ? 0.6 : 0.35;
    return fact === answer ? 1 : 0;
  }
  if (q === "need") {
    if (fact === answer) return 1;
    if (answer === "home" && fact === "basement") return 0.8;
    if (answer === "basement" && fact === "home") return 0.35;
    return 0;
  }
  if (fact === null) return 0.35;
  if (fact === answer) return 1;
  const order = ORDERED[q];
  if (order && Math.abs(order.indexOf(fact) - order.indexOf(answer)) === 1) return 0.5;
  return 0;
}

function rank(answers: Answers) {
  return startingPoints
    .map((sp, i) => {
      let total = 0;
      let got = 0;
      let exact = 0;
      let asked = 0;
      for (const q of finder.questions) {
        const a = answers[q.id];
        if (!a) continue;
        asked++;
        const m = matchOne(q.id, a, sp.tags[q.id]);
        total += q.weight;
        got += q.weight * m;
        if (m === 1) exact++;
      }
      return { sp, score: total ? got / total : 0, exact, asked, i };
    })
    .sort((a, b) => b.score - a.score || b.exact - a.exact || a.i - b.i);
}

const option = (q: FinderQuestion, id?: string) => finder.questions.find((x) => x.id === q)?.options.find((o) => o.id === id);
const label = (q: FinderQuestion, id?: string) => option(q, id)?.label;
const pad = (n: number) => String(n).padStart(2, "0");
type Ranked = ReturnType<typeof rank>[number];

function brief(answers: Answers, sp?: StartingPoint) {
  const lines = finder.questions.filter((q) => answers[q.id]).map((q) => `• ${q.q.replace("?", "")}: ${label(q.id, answers[q.id])}`);
  const text = ["Hello Moten Villas, I am planning a house.", "", ...lines, sp ? `\nThe closest of your houses: ${sp.title} (${watchUrl(getVideo(sp.film))})` : ""].join("\n");
  return `${company.whatsappHref}?text=${encodeURIComponent(text.trim())}`;
}

/** "*em*" markup → <em> */
function Title({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") ? (
          <em key={i} className="text-walnut">
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** The answers as one sentence; each chosen phrase set in italic. */
function BriefSentence({ answers }: { answers: Answers }) {
  const ph = (q: FinderQuestion) => option(q, answers[q])?.phrase;
  const lead = [ph("need") ?? "a house", ph("plot")].filter(Boolean) as string[];
  const tail = [ph("style"), ph("location"), ph("budget")].filter(Boolean) as string[];
  const em = (t: string) => (
    <em key={t} className="inline-block animate-[mv-fade_0.5s_ease-out_both] text-walnut">
      {t}
    </em>
  );
  return (
    <p className="font-serif text-[clamp(1.6rem,2.3vw,2.25rem)] leading-[1.2]">
      I am building {lead.map((t, i) => (
        <Fragment key={t}>
          {i > 0 && " "}
          {em(t)}
        </Fragment>
      ))}
      {tail.map((t) => (
        <Fragment key={t}>, {em(t)}</Fragment>
      ))}
      .
    </p>
  );
}

/**
 * SECTION 06 — FIND YOUR STARTING POINT
 * Five quick questions (what, plot, style, where, budget), typeset as a
 * numbered questionnaire. The answers are restated as a sentence (the brief,
 * sent on WhatsApp). The closest houses Moten Villas has built (real, filmed,
 * published) are suggested as large photographs and re-rank as the answers
 * change; the main one opens into its film and facts, the two alternates can
 * be brought forward.
 */
export function HouseFinder() {
  const [answers, setAnswers] = useState<Answers>(finder.defaults);
  const [pick, setPick] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const ranked = useMemo(() => rank(answers), [answers]);
  const top = ranked.slice(0, 3);
  const main = top.find((r) => r.sp.id === pick) ?? top[0];
  const alternates = top.filter((r) => r !== main).slice(0, 2);

  const choose = (q: FinderQuestion, id: string) => {
    setAnswers((a) => ({ ...a, [q]: a[q] === id ? undefined : id }));
    setPick(null);
    setOpen(false);
  };

  return (
    <section id="start" aria-label="Find your starting point" className="relative bg-paper py-28 text-ink md:py-44">
      <div className="frame grid gap-16 md:grid-cols-12 md:gap-x-8">
        {/* Intro + live brief */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <Eyebrow index="06">{finder.eyebrow}</Eyebrow>
            <h2 className="display mt-10 text-[clamp(2.8rem,5.2vw,5.8rem)]" data-reveal>
              <Title text={finder.title} />
            </h2>
            <p className="mt-8 max-w-[38ch] leading-[1.75] text-ink/60" data-reveal>
              {finder.body}
            </p>

            <div className="mt-12 max-w-[30rem] border-t border-ink/15 pt-6" aria-live="polite">
              <p className="eyebrow mb-4 text-taupe">Your brief</p>
              <BriefSentence answers={answers} />
            </div>

            <a
              href={brief(answers, main?.sp)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-4 bg-ink px-7 py-4 text-[0.8rem] font-medium tracking-[0.16em] text-ivory uppercase transition-colors duration-500 hover:bg-walnut"
            >
              {finder.cta}
              <svg width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden className="transition-transform duration-500 ease-[var(--ease-arch)] group-hover:translate-x-1.5">
                <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
              </svg>
            </a>
            <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-ink/45">{finder.note}</p>
          </div>
        </div>

        {/* Questionnaire + suggestions */}
        <div className="md:col-span-7">
          <div className="border-t border-ink/15">
            {finder.questions.map((q, i) => (
              <div key={q.id} className="grid grid-cols-[2.25rem_1fr] border-b border-ink/15 py-8 md:grid-cols-[3rem_1fr]" role="group" aria-labelledby={`finder-${q.id}`}>
                <span className="eyebrow pt-2.5 text-taupe tabular-nums">{pad(i + 1)}</span>
                <div>
                  <p id={`finder-${q.id}`} className="font-serif text-[clamp(1.55rem,2.1vw,2rem)] leading-tight">
                    {q.q}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {q.options.map((o) => {
                      const on = answers[q.id] === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => choose(q.id, o.id)}
                          className={`rounded-full border px-5 py-2.5 text-[0.95rem] transition-colors duration-300 ${
                            on ? "border-ink bg-ink text-ivory" : "border-ink/15 text-ink/75 hover:border-ink/50 hover:text-ink"
                          }`}
                        >
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16" aria-live="polite">
            {main && <Feature key={main.sp.id} r={main} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} answers={answers} />}

            {alternates.length > 0 && (
              <>
                <p className="eyebrow mt-14 mb-5 text-taupe">Also close</p>
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  {alternates.map((r) => (
                    <Alternate
                      key={r.sp.id}
                      r={r}
                      onChoose={() => {
                        setPick(r.sp.id);
                        setOpen(false);
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Matches({ r, className = "" }: { r: Ranked; className?: string }) {
  if (!r.asked) return null;
  return (
    <span className={`eyebrow tabular-nums ${className}`}>
      Matches {r.exact} of {r.asked}
    </span>
  );
}

/** The main suggestion: a large photograph that opens into the film. */
function Feature({ r, open, onOpen, onClose, answers }: { r: Ranked; open: boolean; onOpen: () => void; onClose: () => void; answers: Answers }) {
  const { sp } = r;
  const v = getVideo(sp.film);
  return (
    <article className="animate-[mv-fade_0.7s_ease-out_both]">
      <div className="relative aspect-[16/10] overflow-hidden bg-soot text-ivory">
        {open ? (
          <VideoEmbed video={sp.film} autoPlay className="absolute inset-0 h-full w-full" />
        ) : (
          <button type="button" onClick={onOpen} data-cursor="Play" aria-label={`View ${sp.title}: play the film`} className="group absolute inset-0 block h-full w-full text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={v.thumb}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full animate-[mv-settle_1.8s_cubic-bezier(0.22,1,0.36,1)_both] object-cover transition-[scale] duration-[1400ms] ease-[var(--ease-arch)] group-hover:scale-[1.04]"
              style={{ filter: "saturate(0.88) contrast(1.03)" }}
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-soot/85 via-soot/20 to-soot/40" />
            <span className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-7">
              <span className="eyebrow flex items-center gap-3 text-ivory/85">
                <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                Suggested starting point
              </span>
              <Matches r={r} className="text-ivory/70" />
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-7">
              <span className="min-w-0">
                <span className="display block text-[clamp(2rem,3.6vw,3.8rem)]">{sp.title}</span>
                <span className="eyebrow mt-4 block text-ivory/65">{sp.facts.slice(0, 2).map((f) => f.value).join(" · ")}</span>
              </span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ivory/60 transition-colors duration-500 group-hover:bg-ivory group-hover:text-ink md:h-16 md:w-16">
                <Play size={18} strokeWidth={1.5} className="ml-0.5" />
              </span>
            </span>
          </button>
        )}
      </div>

      {/* facts + actions (always present; the film opens above) */}
      <div className="flex flex-wrap items-end gap-x-10 gap-y-6 border-b border-ink/15 py-7">
        {sp.facts.slice(0, 3).map((f) => (
          <div key={f.label} className="min-w-[7rem]">
            <p className="eyebrow text-taupe">{f.label}</p>
            <p className="mt-2 font-serif text-[1.35rem] leading-tight">{f.value}</p>
          </div>
        ))}
        <div className="flex w-full flex-col items-start gap-3 whitespace-nowrap sm:ml-auto sm:w-auto sm:items-end sm:text-right">
          <a href={brief(answers, sp)} target="_blank" rel="noopener noreferrer" className="eyebrow border-b border-ink/40 pb-2 transition-colors hover:border-ink">
            Start a house like this →
          </a>
          {open ? (
            <button type="button" onClick={onClose} className="eyebrow text-ink/50 transition-colors hover:text-ink">
              Close film ×
            </button>
          ) : (
            <a href={watchUrl(v)} target="_blank" rel="noopener noreferrer" className="eyebrow text-ink/50 transition-colors hover:text-ink">
              Watch on YouTube ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** A runner-up: photograph with its title; choosing it brings it forward. */
function Alternate({ r, onChoose }: { r: Ranked; onChoose: () => void }) {
  const { sp } = r;
  const v = getVideo(sp.film);
  return (
    <button type="button" onClick={onChoose} className="group block animate-[mv-fade_0.7s_ease-out_both] text-left" aria-label={`Show ${sp.title}`}>
      <span className="relative block aspect-[4/3] overflow-hidden bg-soot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={v.thumb}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-[scale] duration-[1400ms] ease-[var(--ease-arch)] group-hover:scale-[1.05]"
          style={{ filter: "saturate(0.88) contrast(1.03)" }}
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-soot/70 via-transparent to-transparent" />
        <Matches r={r} className="absolute bottom-3 left-3 text-ivory/80 md:bottom-4 md:left-4" />
      </span>
      <span className="mt-4 block font-serif text-[clamp(1.2rem,1.7vw,1.6rem)] leading-[1.1]">
        <span className="link-line">{sp.title}</span>
      </span>
      <span className="eyebrow mt-2 block text-ink/45">{sp.facts.slice(0, 2).map((f) => f.value).join(" · ")}</span>
    </button>
  );
}
