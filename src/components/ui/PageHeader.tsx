import type { ReactNode } from "react";
import Reveal from "./Reveal";

/**
 * Shared editorial header for inner pages.
 */
export default function PageHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  intro,
  meta,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  intro: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-header container">
      <Reveal className="page-header__top" variant="mask">
        <span className="label">
          <span className="idx">{index}</span> — {eyebrow}
        </span>
        {meta && <span className="label page-header__meta">{meta}</span>}
      </Reveal>

      <Reveal variant="mask" delay={0.05}>
        <h1 className="page-header__title display">
          {title}
          {titleAccent && (
            <>
              {" "}
              <em className="page-header__accent">{titleAccent}</em>
            </>
          )}
        </h1>
      </Reveal>

      <div className="page-header__bottom">
        <Reveal className="page-header__intro" delay={0.15}>
          <p>{intro}</p>
        </Reveal>
        {children && (
          <Reveal className="page-header__aside" delay={0.25}>
            {children}
          </Reveal>
        )}
      </div>
    </header>
  );
}
