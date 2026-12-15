import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: "line" | "solid" | "outline";
  tone?: "dark" | "light";
  className?: string;
  external?: boolean;
}

function Arrow() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden className="transition-transform duration-500 ease-[var(--ease-arch)] group-hover:translate-x-1.5">
      <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function ArrowLink({ href, children, variant = "line", tone = "dark", className = "", external }: Props) {
  const base = "group inline-flex items-center gap-4 whitespace-nowrap text-[0.8rem] tracking-[0.16em] uppercase font-medium transition-colors duration-500";
  const styles = {
    line: `${base} pb-2 border-b ${tone === "dark" ? "border-ink/30 hover:border-ink" : "border-ivory/40 hover:border-ivory"}`,
    solid: `${base} px-7 py-4 ${tone === "dark" ? "bg-ink text-ivory hover:bg-walnut" : "bg-ivory text-ink hover:bg-sand"}`,
    outline: `${base} px-7 py-4 border ${tone === "dark" ? "border-ink/40 hover:bg-ink hover:text-ivory" : "border-ivory/50 hover:bg-ivory hover:text-ink"}`,
  }[variant];
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link href={href} className={`${styles} ${className}`} {...props}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
