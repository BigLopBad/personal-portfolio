/**
 * A deterministic abstract index plate for a project row / case-file header.
 * It is a visual identifier, not a screenshot or a claim about project output.
 */
export default function ProjectPlate({
  slug,
  number,
  name,
  accent = "var(--brass)",
  className = "",
}: {
  slug: string;
  number: string;
  name: string;
  accent?: string;
  className?: string;
}) {
  let seed = 0;
  for (const character of slug) seed = (seed * 31 + character.charCodeAt(0)) >>> 0;
  const random = (index: number) => {
    const value = Math.sin((seed + index * 97) * 12.9898) * 43758.5453;
    return value - Math.floor(value);
  };

  const lines = Array.from({ length: 8 }, (_, line) => {
    const base = 64 + line * 30;
    const points = Array.from({ length: 9 }, (_, point) => {
      const x = 28 + point * 30;
      const y = base + Math.sin(point * 0.9 + line * 0.7 + random(line) * 4) * (8 + random(point + line) * 12);
      return `${point === 0 ? "M" : "L"} ${x} ${y}`;
    });
    return points.join(" ");
  });

  return (
    <div className={`project-plate ${className}`.trim()}>
      <svg
        viewBox="0 0 300 300"
        role="img"
        aria-label={`Abstract index plate for ${name}; not project imagery`}
      >
        <rect x="1" y="1" width="298" height="298" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
        <path d="M 28 28 H 272 M 28 272 H 272 M 28 28 V 272 M 272 28 V 272" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
        <g fill="none" stroke="currentColor" strokeWidth="1" style={{ color: accent }}>
          {lines.map((path, index) => (
            <path key={index} d={path} opacity={0.3 + index * 0.07} />
          ))}
        </g>
        <circle cx={70 + random(2) * 160} cy={70 + random(3) * 150} r="22" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.7" style={{ color: accent }} />
        <circle cx={70 + random(4) * 160} cy={70 + random(5) * 160} r="4" fill="currentColor" opacity="0.8" style={{ color: accent }} />
        <path d="M 42 246 L 258 54 M 42 54 L 258 246" stroke="currentColor" strokeWidth="0.45" strokeDasharray="2 8" opacity="0.35" />
        <text x="28" y="20" fill="currentColor" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2">
          {number} / {slug.toUpperCase()}
        </text>
        <text x="28" y="286" fill="currentColor" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1.5" opacity="0.65">
          INDEX PLATE · ABSTRACT
        </text>
      </svg>
    </div>
  );
}
