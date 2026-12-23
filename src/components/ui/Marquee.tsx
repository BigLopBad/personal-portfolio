/**
 * Endless ticker band. Content is duplicated for a seamless -50% loop.
 */
export default function Marquee({
  items,
  duration = 46,
  separator = "✳",
}: {
  items: string[];
  duration?: number;
  separator?: string;
}) {
  const group = (
    <span className="marquee-group" aria-hidden="true">
      {items.map((item, i) => (
        <span key={i} style={{ display: "inline-flex", gap: 44, alignItems: "center" }}>
          {item}
          <span className="sep">{separator}</span>
        </span>
      ))}
    </span>
  );

  return (
    <div
      className="marquee"
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      aria-label={items.join(". ")}
    >
      <div className="marquee-track">
        {group}
        {group}
      </div>
    </div>
  );
}
