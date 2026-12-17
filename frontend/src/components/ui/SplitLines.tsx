/**
 * Renders text as masked lines for the line-reveal animation.
 * Pass an array of lines (explicit breaks give typographic control
 * that automatic splitting can't).
 */
export function SplitLines({ lines, as: Tag = "h2", className = "" }: { lines: React.ReactNode[]; as?: "h1" | "h2" | "h3" | "p"; className?: string }) {
  return (
    <Tag className={className} data-lines>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
