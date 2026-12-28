import type { CSSProperties } from "react";
import { useIndependentPaperMotion } from "../art/useIndependentPaperMotion";

/**
 * Paper fragment card — Persian (RTL) + English + attribution.
 * Each card owns its pointer depth and phase rather than sharing a parent motion.
 */
export default function QuoteCard({
  fa,
  en,
  attribution,
  rotate = -1.2,
  className = "",
  tape = true,
  depth = 11,
  phase = 0,
}: {
  fa?: string;
  en?: string;
  attribution?: string;
  rotate?: number;
  className?: string;
  tape?: boolean;
  depth?: number;
  phase?: number;
}) {
  const ref = useIndependentPaperMotion<HTMLElement>(depth, phase);

  return (
    <figure
      ref={ref}
      className={`quote-card paper quote-card--torn ${className}`.trim()}
      style={{ "--tilt": `${rotate}deg` } as CSSProperties}
    >
      {tape && <span className="tape tape--tl" aria-hidden="true" />}
      {tape && <span className="tape tape--tr" aria-hidden="true" />}

      {fa && (
        <blockquote className="quote-card__fa fa" lang="fa">
          {fa}
        </blockquote>
      )}
      {en && (
        <blockquote
          className={`quote-card__en ${fa ? "quote-card__en--under" : ""}`}
        >
          {en}
        </blockquote>
      )}
      {attribution && (
        <figcaption className="quote-card__attr">— {attribution}</figcaption>
      )}
    </figure>
  );
}
