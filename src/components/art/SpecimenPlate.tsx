import type { CSSProperties } from "react";

/**
 * Museum specimen figure — image + catalog label + tape + gentle sway.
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
}: {
  src: string;
  alt: string;
  catalog: string;
  caption: string;
  rotate?: number;
  sway?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <figure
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
