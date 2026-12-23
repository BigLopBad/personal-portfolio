import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Editorial reveal — adds .is-in when the element enters the viewport.
 * variant: default (rise) | mask (clip reveal) | left (slide in)
 */
export default function Reveal({
  children,
  variant = "default",
  delay = 0,
  as,
  className = "",
  style,
}: {
  children: ReactNode;
  variant?: "default" | "mask" | "left";
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = (as ?? "div") as ElementType;
  const revealAttr = variant === "default" ? "" : variant;

  return (
    <Tag
      ref={ref as never}
      data-reveal={revealAttr}
      className={[className, inView ? "is-in" : ""].filter(Boolean).join(" ")}
      style={{ ...style, "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {variant === "mask" ? (
        <span className="reveal-mask">{children}</span>
      ) : (
        children
      )}
    </Tag>
  );
}
