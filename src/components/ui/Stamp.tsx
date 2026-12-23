/**
 * Cinnabar museum seal — slow-rotating outer ring.
 */
export default function Stamp({
  text = "PERSONAL ARCHIVE · EST. MMXXVI · ",
  center = "№",
  className = "",
}: {
  text?: string;
  center?: string;
  className?: string;
}) {
  return (
    <div className={`stamp ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id="stamp-circle"
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
            fill="none"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.9"
        />
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.7"
        />
        <g className="stamp-rot">
          <text
            fill="currentColor"
            fontSize="9.4"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="2.6"
          >
            <textPath href="#stamp-circle" startOffset="0">
              {text.repeat(2).slice(0, 64)}
            </textPath>
          </text>
        </g>
        <text
          x="60"
          y="66"
          textAnchor="middle"
          fill="currentColor"
          fontSize="20"
          fontFamily="Playfair Display, serif"
        >
          {center}
        </text>
        <line
          x1="49"
          y1="76"
          x2="71"
          y2="76"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
