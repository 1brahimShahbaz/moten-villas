/**
 * Moten Villas logo lockup.
 * The mark is the existing logo published on motenvillas.com. It is used
 * as-is (not redrawn). Swap MARK_SRC for a vector file once the brand
 * team supplies one — an SVG will render crisper at all sizes.
 */
export const MARK_SRC = "https://www.motenvillas.com/assets/motenVillas-kibytujh.png";

export function Logo({ tone = "dark", showTagline = false, className = "" }: { tone?: "dark" | "light"; showTagline?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MARK_SRC}
        alt=""
        aria-hidden
        width={30}
        height={30}
        className={`h-[30px] w-[30px] shrink-0 transition-[filter] duration-500 ${tone === "light" ? "invert mix-blend-screen" : "mix-blend-multiply"}`}
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[0.14em] uppercase">Moten Villas</span>
        {showTagline && <span className="mt-1.5 text-[0.55rem] tracking-[0.32em] uppercase opacity-60">Concrete plans for your home</span>}
      </span>
    </span>
  );
}
