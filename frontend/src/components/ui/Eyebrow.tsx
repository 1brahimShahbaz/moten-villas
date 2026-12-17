export function Eyebrow({ index, children, className = "" }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${className}`} data-reveal>
      {index && <span className="tabular-nums">{index}</span>}
      {index && <span aria-hidden className="h-px w-10 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}
