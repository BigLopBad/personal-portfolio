import type { CSSProperties } from "react";
import { useIndependentPaperMotion } from "./useIndependentPaperMotion";

/**
 * Museum specimen figure — image + catalog label + tape + gentle sway.
 * The outer figure has independent pointer depth; the inner frame sways.
 */
export default function SpecimenPlate({
  src,
  alt,
  catalog,
  caption,
  rotate = 0,
  sway = true,
  className = "",
  imgClassName = "",
  depth = 8,
  phase = 0,
}: {
  src: string;
  alt: string;
  catalog: string;
  caption: string;
  rotate?: number;
  sway?: boolean;
  className?: string;
  imgClassName?: string;
  depth?: number;
  phase?: number;
}) {
  const ref = useIndependentPaperMotion<HTMLElement>(depth, phase);

  return (
    <figure
      ref={ref}
      className={`specimen ${sway ? "specimen--sway" : ""} ${className}`.trim()}
      style={{ "--tilt": `${rotate}deg` } as CSSProperties}
    >
      <span className="tape tape--tl" aria-hidden="true" />
      <span className="tape tape--br" aria-hidden="true" />
      <div className="specimen__frame">
        <img src={src} alt={alt} loading="lazy" className={imgClassName} />
      </div>
      <figcaption className="specimen__cap">
        <span className="specimen__cat">{catalog}</span>
        <span className="specimen__text">{caption}</span>
      </figcaption>
    </figure>
  );
}
