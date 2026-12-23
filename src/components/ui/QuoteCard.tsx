import type { CSSProperties } from "react";

/**
 * Paper fragment card — Persian (RTL) + English + attribution.
 */
export default function QuoteCard({
  fa,
  en,
  attribution,
  rotate = -1.2,
  className = "",
  tape = true,
}: {
  fa?: string;
  en: string;
  attribution?: string;
  rotate?: number;
  className?: string;
  tape?: boolean;
}) {
  return (
    <figure
      className={`quote-card paper ${className}`.trim()}
      style={{ "--tilt": `${rotate}deg` } as CSSProperties}
    >
      {tape && <span className="tape tape--tl" aria-hidden="true" />}
      {tape && <span className="tape tape--tr" aria-hidden="true" />}

      {fa && (
        <blockquote className="quote-card__fa fa" lang="fa">
          {fa}
        </blockquote>
      )}
      <blockquote
        className={`quote-card__en ${fa ? "quote-card__en--under" : ""}`}
      >
        {en}
      </blockquote>
      {attribution && (
        <figcaption className="quote-card__attr">— {attribution}</figcaption>
      )}
    </figure>
  );
}
