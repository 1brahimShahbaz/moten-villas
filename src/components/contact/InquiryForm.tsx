"use client";

import { useState } from "react";
import { company } from "@/lib/content";

const projectTypes = ["New home", "Renovation", "Interiors", "Commercial", "Not sure yet"];
const budgets = ["To be discussed", "PKR 3 – 6 crore", "PKR 6 – 10 crore", "PKR 10 crore +"];

function Field({ label, name, type = "text", required, autoComplete }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="group relative block border-b border-ink/25 pt-6 pb-3 transition-colors focus-within:border-ink">
      <span className="eyebrow block text-taupe">
        {label}
        {required && <span aria-hidden> *</span>}
      </span>
      <input name={name} type={type} required={required} autoComplete={autoComplete} className="mt-2 w-full bg-transparent font-serif text-2xl outline-none placeholder:text-ink/25" />
    </label>
  );
}

/**
 * Project inquiry form — no backend yet.
 * Submitting composes the inquiry and opens it in WhatsApp, addressed to the
 * studio's verified number, with an email fallback. Replace with an API
 * route, form service or CRM in the next phase.
 */
export function InquiryForm() {
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[0]);
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);

  if (sent) {
    return (
      <div className="flex min-h-[28rem] flex-col justify-center border-t border-ink/15 py-16" role="status">
        <p className="eyebrow text-taupe">Almost there</p>
        <p className="display mt-6 text-[clamp(2.4rem,4vw,4rem)]">
          Press send <em>in WhatsApp.</em>
        </p>
        <p className="mt-6 max-w-md text-ink/60">
          Your inquiry has opened in WhatsApp, written and addressed to our studio. If it didn&apos;t open, use one of the links below.
        </p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
          <a href={sent.wa} target="_blank" rel="noopener noreferrer" className="eyebrow link-line">
            Open WhatsApp
          </a>
          <a href={sent.mail} className="eyebrow link-line">
            Send by email instead
          </a>
          <button type="button" onClick={() => setSent(null)} className="eyebrow link-line">
            Edit inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "").trim();
        const lines = [
          "Project inquiry — motenvillas.com",
          `Name: ${v("name")}`,
          `Phone: ${v("phone")}`,
          v("email") && `Email: ${v("email")}`,
          v("location") && `Plot location: ${v("location")}`,
          `Project type: ${type}`,
          `Budget: ${budget}`,
          v("message") && `\n${v("message")}`,
        ].filter(Boolean);
        const text = lines.join("\n");
        const wa = `${company.whatsappHref}?text=${encodeURIComponent(text)}`;
        const mail = `mailto:${company.email}?subject=${encodeURIComponent(`Project inquiry from ${v("name")}`)}&body=${encodeURIComponent(text)}`;
        window.open(wa, "_blank", "noopener,noreferrer");
        setSent({ wa, mail });
      }}
      className="space-y-2"
    >
      <div className="grid gap-x-10 md:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field label="Plot location" name="location" />
      </div>

      <fieldset className="pt-10">
        <legend className="eyebrow mb-4 text-taupe">Project type</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={`border px-4 py-2.5 text-sm transition-colors duration-300 ${type === t ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink/60"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <input type="hidden" name="type" value={type} />
      </fieldset>

      <fieldset className="pt-8">
        <legend className="eyebrow mb-4 text-taupe">Indicative budget</legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button
              type="button"
              key={b}
              aria-pressed={budget === b}
              onClick={() => setBudget(b)}
              className={`border px-4 py-2.5 text-sm transition-colors duration-300 ${budget === b ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink/60"}`}
            >
              {b}
            </button>
          ))}
        </div>
        <input type="hidden" name="budget" value={budget} />
      </fieldset>

      <label className="block border-b border-ink/25 pt-10 pb-3 focus-within:border-ink">
        <span className="eyebrow block text-taupe">Tell us about the home you have in mind</span>
        <textarea name="message" rows={4} className="mt-3 w-full resize-none bg-transparent text-lg leading-relaxed outline-none" />
      </label>

      <div className="flex flex-col gap-6 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-ink/45">Your inquiry opens in WhatsApp, ready to send to our studio.</p>
        <button type="submit" className="group inline-flex items-center gap-4 bg-ink px-8 py-5 text-[0.8rem] font-medium tracking-[0.16em] text-ivory uppercase transition-colors duration-500 hover:bg-walnut">
          Send inquiry
          <svg width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden className="transition-transform duration-500 group-hover:translate-x-1.5">
            <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
      </div>
    </form>
  );
}
