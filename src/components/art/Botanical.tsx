import { useId, useRef, type PointerEvent } from "react";
import "./Botanical.css";

type BotanicalVariant = "blue" | "engraving" | "pressed" | "fragment";

/** Original botanical plates: blue petals, engraved veins and pressed fragments. */
export function Botanical({
  variant = "blue",
  className = "",
  label,
  sway = false,
}: {
  variant?: BotanicalVariant;
  className?: string;
  label?: string;
  sway?: boolean;
}) {
  const rawId = useId();
  const id = rawId.replace(/:/g, "");
  const blueId = `blue-${id}`;
  const paperId = `paper-${id}`;

  return (
    <svg
      className={`botanical botanical--${variant} ${
        sway ? "botanical--sway" : ""
      } ${className}`.trim()}
      viewBox="0 0 200 260"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={blueId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#91a8b5" />
          <stop offset="0.52" stopColor="#536d80" />
          <stop offset="1" stopColor="#2f4655" />
        </linearGradient>
        <linearGradient id={paperId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6dfd0" />
          <stop offset="1" stopColor="#cfc2aa" />
        </linearGradient>
      </defs>

      {variant === "blue" && (
        <>
          <path
            d="M 101 248 C 96 205 108 168 99 126 C 94 101 99 76 105 52"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M 101 190 C 76 174 57 177 42 190 C 62 205 83 207 101 190 Z"
            fill={`url(#${blueId})`}
            fillOpacity="0.42"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M 101 190 C 76 187 59 189 42 190 M 101 190 C 79 194 62 197 48 193"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.65"
            opacity="0.8"
          />
          <path
            d="M 103 155 C 126 137 148 140 164 153 C 143 170 123 172 103 155 Z"
            fill={`url(#${blueId})`}
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M 103 155 C 126 155 145 153 164 153 M 103 155 C 125 160 145 160 157 155"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.65"
            opacity="0.8"
          />
          <g transform="translate(103 62)">
            {[0, 72, 144, 216, 288].map((angle, i) => (
              <g key={angle} transform={`rotate(${angle}) scale(${1 - i * 0.035})`}>
                <path
                  d="M 0 4 C -25 -13 -34 -42 -18 -60 C -5 -48 9 -25 0 4 Z"
                  fill={`url(#${blueId})`}
                  fillOpacity="0.58"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M 0 1 C -7 -17 -10 -35 -18 -52 M -2 -12 C -13 -20 -21 -25 -27 -31 M -4 -25 C 4 -31 8 -37 10 -43"
                  fill="none"
                  stroke="#d4dedf"
                  strokeWidth="0.65"
                  opacity="0.72"
                />
              </g>
            ))}
            <circle r="13" fill="#090909" stroke="#c5a46d" strokeWidth="1.2" />
            <circle r="7" fill="none" stroke="#a33a35" strokeWidth="1" />
            <path
              d="M -17 0 H 17 M 0 -17 V 17 M -11 -11 L 11 11 M -11 11 L 11 -11"
              stroke="#c5a46d"
              strokeWidth="0.65"
              opacity="0.8"
            />
            <circle r="2.5" fill="#e6dfd0" />
          </g>
          <path
            d="M 57 235 C 74 229 89 231 103 239 M 111 239 C 128 230 145 231 157 237"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.55"
          />
        </>
      )}

      {variant === "engraving" && (
        <g fill="none" stroke="currentColor">
          <path d="M 100 250 C 96 206 108 167 99 126 C 94 100 99 76 105 52" strokeWidth="1.1" />
          <path
            d="M 101 190 C 76 174 57 177 42 190 C 62 205 83 207 101 190 Z M 103 155 C 126 137 148 140 164 153 C 143 170 123 172 103 155 Z"
            strokeWidth="0.9"
          />
          <path d="M 101 190 L 45 190 M 101 190 L 62 197 M 103 155 L 160 153 M 103 155 L 139 163" strokeWidth="0.55" />
          <g transform="translate(103 62)">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <path d="M 0 4 C -25 -13 -34 -42 -18 -60 C -5 -48 9 -25 0 4 Z" strokeWidth="1" />
                <path d="M 0 1 C -7 -17 -10 -35 -18 -52 M -2 -12 C -13 -20 -21 -25 -27 -31 M -4 -25 C 4 -31 8 -37 10 -43" strokeWidth="0.55" />
                <path d="M -12 -25 C -5 -31 1 -35 7 -39 M -16 -37 C -8 -40 -2 -43 3 -48" strokeWidth="0.45" opacity="0.75" />
              </g>
            ))}
            <circle r="14" strokeWidth="1" />
            <circle r="8" strokeWidth="0.7" />
            <path d="M -20 0 H 20 M 0 -20 V 20 M -14 -14 L 14 14 M -14 14 L 14 -14" strokeWidth="0.55" />
          </g>
          <path d="M 45 226 C 70 218 89 223 104 234 M 111 234 C 130 222 148 224 163 231" strokeWidth="0.6" opacity="0.65" />
        </g>
      )}

      {variant === "pressed" && (
        <g transform="rotate(-9 100 130)">
          <path d="M 100 247 C 96 205 107 168 99 126" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          <path d="M 101 190 C 76 174 57 177 42 190 C 62 205 83 207 101 190 Z" fill={`url(#${paperId})`} stroke="currentColor" strokeWidth="0.8" opacity="0.8" />
          <g transform="translate(101 73)">
            {[0, 67, 134, 201, 268, 335].map((angle, i) => (
              <path
                key={angle}
                d={i % 2 ? "M 0 5 C -30 -8 -43 -35 -22 -58 C -4 -49 14 -22 0 5 Z" : "M 0 5 C 25 -11 39 -37 20 -59 C 2 -47 -13 -22 0 5 Z"}
                transform={`rotate(${angle}) scale(${1 - i * 0.025} 0.72)`}
                fill={i === 2 ? "#a33a35" : `url(#${blueId})`}
                fillOpacity={i === 2 ? 0.5 : 0.48}
                stroke="currentColor"
                strokeWidth="0.9"
              />
            ))}
            <circle r="12" fill="none" stroke="#a33a35" strokeWidth="1.2" />
            <circle r="4" fill="#a33a35" fillOpacity="0.65" />
          </g>
          <path d="M 38 229 L 163 235 M 47 235 L 153 229" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
        </g>
      )}

      {variant === "fragment" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M 28 177 C 54 142 75 105 111 60 C 130 82 145 58 169 30" strokeWidth="1.2" />
          <path d="M 54 137 C 34 119 28 98 35 78 C 55 88 69 108 54 137 Z" fill={`url(#${blueId})`} fillOpacity="0.45" strokeWidth="0.9" />
          <path d="M 111 60 C 135 40 153 27 177 20" strokeWidth="0.8" />
          <path d="M 77 111 C 94 94 111 83 131 70 M 45 90 C 60 82 73 82 88 87" strokeWidth="0.6" opacity="0.7" />
          <circle cx="150" cy="105" r="3" fill="#a33a35" stroke="none" />
          <path d="M 23 207 L 48 201 M 31 215 L 57 209 M 137 183 L 172 174" strokeWidth="0.7" opacity="0.65" />
        </g>
      )}
    </svg>
  );
}

/** The Hero's original surreal botanical specimen and orbital chart. */
export function BotanicalSpecimen({ className = "" }: { className?: string }) {
  const rawId = useId();
  const id = rawId.replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const blueId = `hero-blue-${id}`;
  const goldId = `hero-gold-${id}`;
  const roughId = `hero-rough-${id}`;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = el.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5;
    const y = (event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5;
    el.style.setProperty("--specimen-x", `${(x * 13).toFixed(2)}px`);
    el.style.setProperty("--specimen-y", `${(y * 10).toFixed(2)}px`);
    el.style.setProperty("--specimen-x-far", `${(x * -7).toFixed(2)}px`);
    el.style.setProperty("--specimen-y-far", `${(y * -5).toFixed(2)}px`);
    el.style.setProperty("--specimen-rotate", `${(x * 1.8).toFixed(2)}deg`);
  };

  const resetPointer = () => {
    const el = ref.current;
    if (!el) return;
    ["--specimen-x", "--specimen-y", "--specimen-x-far", "--specimen-y-far", "--specimen-rotate"].forEach(
      (property) => el.style.removeProperty(property)
    );
  };

  const petals = [
    { angle: -8, scale: 1.04, d: "M 0 18 C -60 -28 -112 -112 -42 -176 C -4 -153 30 -70 0 18 Z" },
    { angle: 50, scale: 0.93, d: "M 0 18 C -42 -20 -75 -92 -30 -151 C 8 -139 30 -60 0 18 Z" },
    { angle: 108, scale: 1.08, d: "M 0 18 C -50 -28 -101 -109 -30 -169 C 12 -142 30 -60 0 18 Z" },
    { angle: 166, scale: 0.9, d: "M 0 18 C -30 -24 -70 -90 -20 -151 C 10 -125 20 -50 0 18 Z" },
    { angle: 224, scale: 1.02, d: "M 0 18 C -40 -24 -90 -90 -30 -163 C 8 -137 30 -60 0 18 Z" },
    { angle: 282, scale: 0.88, d: "M 0 18 C -30 -20 -70 -80 -18 -145 C 12 -119 20 -50 0 18 Z" },
  ];

  return (
    <div
      ref={ref}
      className={`botanical-specimen ${className}`.trim()}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
    >
      <svg
        viewBox="0 0 640 760"
        role="img"
        aria-label="Surreal botanical specimen: a blue flower opening into an engraved organic skeleton, suspended in fine orbital lines"
      >
        <defs>
          <linearGradient id={blueId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a9bdc4" />
            <stop offset="0.38" stopColor="#536d80" />
            <stop offset="1" stopColor="#1e303b" />
          </linearGradient>
          <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6dfd0" />
            <stop offset="0.35" stopColor="#c5a46d" />
            <stop offset="1" stopColor="#6f5838" />
          </linearGradient>
          <filter id={roughId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="8" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        <g className="specimen-back" fill="none" stroke="#858078">
          <circle cx="322" cy="318" r="244" strokeWidth="0.65" opacity="0.28" />
          <circle cx="322" cy="318" r="218" strokeWidth="0.45" strokeDasharray="2 11" opacity="0.45" />
          <ellipse cx="322" cy="318" rx="278" ry="90" transform="rotate(-18 322 318)" strokeWidth="0.6" opacity="0.38" />
          <path d="M 42 318 H 602 M 322 40 V 682 M 70 112 L 574 524 M 70 524 L 574 112" strokeWidth="0.45" strokeDasharray="1 12" opacity="0.32" />
          <path d="M 80 318 h 18 M 532 318 h 18 M 322 60 v 18 M 322 558 v 18" stroke="#c5a46d" strokeWidth="1" opacity="0.75" />
          <circle cx="322" cy="74" r="3" fill="#a33a35" stroke="none" />
          <circle cx="560" cy="318" r="2" fill="#536d80" stroke="none" />
        </g>

        <g className="specimen-main">
          <g fill="none" strokeLinecap="round">
            <path d="M 324 714 C 302 635 351 566 319 492 C 291 426 339 363 322 294" stroke={`url(#${goldId})`} strokeWidth="2.1" />
            <path d="M 329 714 C 307 635 356 566 324 492 C 296 426 344 363 327 294" stroke="#e6dfd0" strokeWidth="0.65" opacity="0.72" />
            <path d="M 319 492 C 280 458 245 454 211 468 C 240 503 278 514 319 492 Z" fill="#536d80" fillOpacity="0.26" stroke="#8ea5b2" strokeWidth="1.1" />
            <path d="M 319 492 C 275 483 241 474 211 468 M 319 492 C 273 496 239 488 211 468" stroke="#c5a46d" strokeWidth="0.65" opacity="0.8" />
            <path d="M 337 566 C 374 529 415 527 449 544 C 414 578 376 589 337 566 Z" fill="#536d80" fillOpacity="0.22" stroke="#8ea5b2" strokeWidth="1.1" />
            <path d="M 337 566 C 379 558 415 550 449 544 M 337 566 C 380 570 416 560 449 544" stroke="#c5a46d" strokeWidth="0.65" opacity="0.8" />
            <path d="M 309 633 C 277 608 249 609 224 623 C 250 649 279 654 309 633 Z" fill="#536d80" fillOpacity="0.18" stroke="#8ea5b2" strokeWidth="0.9" />
          </g>

          <g transform="translate(322 238)">
            <g className="specimen-petals" filter={`url(#${roughId})`}>
              {petals.map((petal, i) => (
                <g key={petal.angle} transform={`rotate(${petal.angle}) scale(${petal.scale})`}>
                  <path
                    d={petal.d}
                    fill={`url(#${blueId})`}
                    fillOpacity={i === 2 ? 0.34 : 0.5}
                    stroke={i === 4 ? "#a33a35" : "#a9bdc4"}
                    strokeWidth={i === 4 ? 1.5 : 1.15}
                  />
                  <path
                    d="M 0 12 C -8 -30 -12 -80 -30 -145 M -4 -30 C -20 -50 -30 -70 -40 -90 M -8 -60 C 4 -70 12 -80 18 -90"
                    fill="none"
                    stroke="#e6dfd0"
                    strokeWidth="0.7"
                    opacity="0.72"
                  />
                  <path
                    d="M -20 -70 C -8 -80 4 -90 16 -100 M -20 -100 C -10 -110 2 -120 12 -130"
                    fill="none"
                    stroke="#c5a46d"
                    strokeWidth="0.55"
                    opacity="0.7"
                  />
                </g>
              ))}
            </g>

            <g className="specimen-core" fill="none">
              <circle r="70" stroke="#c5a46d" strokeWidth="1.1" />
              <circle r="50" stroke="#e6dfd0" strokeWidth="0.65" strokeDasharray="2 5" />
              <circle r="28" fill="#090909" fillOpacity="0.72" stroke="#a33a35" strokeWidth="1.2" />
              {Array.from({ length: 18 }, (_, i) => {
                const angle = (i / 18) * Math.PI * 2;
                const x1 = Math.cos(angle) * 24;
                const y1 = Math.sin(angle) * 24;
                const x2 = Math.cos(angle + 0.08) * (50 + (i % 3) * 7);
                const y2 = Math.sin(angle + 0.08) * (50 + (i % 3) * 7);
                return <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={i % 4 === 0 ? "#a33a35" : "#c5a46d"} strokeWidth="0.75" />;
              })}
              <path d="M -18 -8 C -6 -20 6 -20 18 -8 M -18 8 C -6 20 6 20 18 8" stroke="#e6dfd0" strokeWidth="0.8" />
              <circle r="5" fill="#a33a35" stroke="none" />
            </g>
          </g>

          <g className="specimen-front" fill="none" strokeLinecap="round">
            <path d="M 107 202 C 70 181 40 170 18 184 C 30 204 60 217 107 202 Z" fill="#536d80" fillOpacity="0.32" stroke="#8ea5b2" strokeWidth="0.9" />
            <path d="M 502 336 C 535 314 560 316 582 331 C 554 350 529 352 502 336 Z" fill="#536d80" fillOpacity="0.26" stroke="#8ea5b2" strokeWidth="0.9" />
            <path d="M 474 90 C 493 70 512 60 533 60 C 520 80 499 90 474 90 Z" stroke="#c5a46d" strokeWidth="0.8" />
            <path d="M 90 412 L 121 405 M 102 422 L 135 414 M 507 598 L 544 588 M 517 608 L 553 599" stroke="#a33a35" strokeWidth="0.8" />
            <circle cx="104" cy="90" r="3" fill="#a33a35" stroke="none" />
            <circle cx="548" cy="214" r="2.5" fill="#c5a46d" stroke="none" />
          </g>
        </g>

        <g fill="#858078" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2">
          <text x="40" y="70">SPECIMEN / 001</text>
          <text x="454" y="680">BLUE · INK · MEMORY</text>
          <text x="40" y="700" fill="#a33a35">FIG. BOT—A</text>
        </g>
      </svg>
    </div>
  );
}
