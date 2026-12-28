import type { CSSProperties, ReactNode } from "react";
import { useIndependentPaperMotion } from "./useIndependentPaperMotion";
import "./PaperFragment.css";

/**
 * A torn, aged-paper object with its own pointer physics.
 * The outer element carries parallax; the inner sheet carries the tactile
 * hover response, so the two motions never fight one another.
 */
export default function PaperFragment({
  children,
  className = "",
  rotate = -1.2,
  depth = 13,
  phase = 0,
  tape = false,
  torn = true,
  handwriting = false,
  label,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  depth?: number;
  phase?: number;
  tape?: boolean;
  torn?: boolean;
  handwriting?: boolean;
  label?: string;
}) {
  const ref = useIndependentPaperMotion<HTMLDivElement>(depth, phase);

  return (
    <div
      ref={ref}
      className={`paper-fragment ${className}`.trim()}
      style={{ "--tilt": `${rotate}deg` } as CSSProperties}
    >
      <div
        className={`paper-fragment__sheet paper ${
          torn ? "paper-fragment__sheet--torn" : ""
        }`.trim()}
      >
        {tape && (
          <>
            <span className="tape tape--tl" aria-hidden="true" />
            <span className="tape tape--br" aria-hidden="true" />
          </>
        )}
        {label && <span className="paper-fragment__label mono">{label}</span>}
        <div
          className={`paper-fragment__content ${
            handwriting ? "handwriting" : ""
          }`.trim()}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
