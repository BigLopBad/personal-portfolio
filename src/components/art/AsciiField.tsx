import {
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  asciiRamp,
  sampleAscii,
  type AsciiMode,
} from "./asciiSamplers";
import "./AsciiField.css";

export type { AsciiMode } from "./asciiSamplers";

const DARK_PALETTES = [
  ["#4b463e", "#6f685c", "#858078", "#b8b0a2", "#e6dfd0"],
  ["#263b47", "#536d80", "#7892a2", "#a9bdc4", "#d4dedf"],
  ["#6f5838", "#c5a46d", "#d5bd8e", "#e6dfd0", "#f0e9d9"],
  ["#71251f", "#a33a35", "#c26458", "#d98a77", "#e6dfd0"],
];

const PAPER_PALETTES = [
  ["#8a8173", "#6f685c", "#554d40", "#3d372e", "#1d1a16"],
  ["#8798a0", "#536d80", "#3e5664", "#2f4655", "#1e303b"],
  ["#a58b5e", "#c5a46d", "#8a6d3e", "#6f5838", "#4d3d27"],
  ["#b76a5d", "#a33a35", "#71251f", "#551b18", "#351110"],
];

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

/**
 * AsciiField — a live character-grid drawing on one canvas.
 *
 * The grid is calculated from the actual element size and the font's measured
 * monospace advance, so cells keep their aspect ratio at every breakpoint.
 * There is no per-character DOM and no random frame replacement: every
 * composition is a continuous function of time and pointer position.
 */
export default function AsciiField({
  mode = "specimen",
  cols = 72,
  rows = 28,
  className = "",
  label,
  interactive = false,
  seed = 1,
  paper = false,
}: {
  mode?: AsciiMode;
  /** target grid density; the renderer clamps it to the available space */
  cols?: number;
  rows?: number;
  className?: string;
  label?: string;
  /** enables keyboard/pointer exploration and a visible interaction hint */
  interactive?: boolean;
  seed?: number;
  /** use ink colours for an aged-paper plate */
  paper?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0.5, y: 0.5 });
  const pointerInside = useRef(false);
  const keyVector = useRef({ x: 0, y: 0 });
  const inkOnPaper = paper || className.includes("ascii-field--paper");

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let visible = true;
    let width = 0;
    let height = 0;
    let gridCols = 1;
    let gridRows = 1;
    let cellW = 1;
    let cellH = 1;
    let fontSize = 10;
    let offsetX = 0;
    let offsetY = 0;
    let raf = 0;
    let last = 0;
    let disposed = false;
    const start = performance.now();
    const pointerCurrent = { x: 0.5, y: 0.5 };

    const colorFor = (tone: 0 | 1 | 2 | 3, density: number) => {
      const palettes = inkOnPaper ? PAPER_PALETTES : DARK_PALETTES;
      const palette = palettes[tone];
      const index = Math.min(
        palette.length - 1,
        Math.floor(density * (palette.length - 1))
      );
      return palette[index];
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);

      const keyboardActive = Math.abs(keyVector.current.x) + Math.abs(keyVector.current.y) > 0;
      const targetX = keyboardActive
        ? clamp(0.5 + keyVector.current.x * 0.24)
        : pointerTarget.current.x;
      const targetY = keyboardActive
        ? clamp(0.5 + keyVector.current.y * 0.24)
        : pointerTarget.current.y;
      pointerCurrent.x += (targetX - pointerCurrent.x) * 0.075;
      pointerCurrent.y += (targetY - pointerCurrent.y) * 0.075;

      const ramp = asciiRamp(mode);
      context.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let row = 0; row < gridRows; row++) {
        for (let col = 0; col < gridCols; col++) {
          const sample = sampleAscii(mode, {
            u: (col + 0.5) / gridCols,
            v: (row + 0.5) / gridRows,
            t: time,
            aspect: width / Math.max(1, height),
            seed,
            pointerX: pointerCurrent.x,
            pointerY: pointerCurrent.y,
            pointerActive: pointerInside.current || keyboardActive,
          });
          if (sample.density < 0.035) continue;
          const charIndex = Math.min(
            ramp.length - 1,
            Math.max(1, Math.floor(sample.density * (ramp.length - 1)))
          );
          const character = ramp[charIndex];
          if (!character || character === " ") continue;
          context.fillStyle = colorFor(sample.tone, sample.density);
          context.fillText(
            character,
            offsetX + (col + 0.5) * cellW,
            offsetY + (row + 0.5) * cellH
          );
        }
      }
    };

    const resize = () => {
      const bounds = wrap.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Measure the actual font rather than assuming a character width.
      context.font = `500 10px "IBM Plex Mono", monospace`;
      const measured = context.measureText("M").width;
      fontSize = clamp((width / Math.max(24, cols)) / 0.62, 6.5, 15);
      context.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      cellW = context.measureText("M").width || measured || fontSize * 0.62;
      cellH = fontSize * 1.12;
      gridCols = Math.max(1, Math.min(cols, Math.floor(width / cellW)));
      gridRows = Math.max(1, Math.min(rows, Math.floor(height / cellH)));
      offsetX = (width - gridCols * cellW) / 2;
      offsetY = (height - gridRows * cellH) / 2;
      draw(reduced ? 0 : (performance.now() - start) / 1000);
    };

    const loop = (now: number) => {
      raf = 0;
      if (disposed || !visible || reduced) return;
      if (now - last >= 1000 / 24) {
        last = now;
        draw((now - start) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };

    const ensureFrame = () => {
      if (!raf && visible && !reduced && !disposed) {
        raf = requestAnimationFrame(loop);
      }
    };

    const stopFrame = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = wrap.getBoundingClientRect();
      pointerTarget.current = {
        x: clamp((event.clientX - bounds.left) / Math.max(1, bounds.width)),
        y: clamp((event.clientY - bounds.top) / Math.max(1, bounds.height)),
      };
      pointerInside.current = true;
    };
    const onPointerLeave = () => {
      pointerInside.current = false;
      pointerTarget.current = { x: 0.5, y: 0.5 };
    };
    const onMotionChange = () => {
      reduced = motionQuery.matches;
      if (reduced) {
        stopFrame();
        draw(0);
      } else {
        ensureFrame();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          ensureFrame();
          if (reduced) draw(0);
        } else {
          stopFrame();
        }
      },
      { rootMargin: "100px" }
    );
    observer.observe(wrap);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);
    wrap.addEventListener("pointermove", onPointerMove, { passive: true });
    wrap.addEventListener("pointerleave", onPointerLeave);
    motionQuery.addEventListener("change", onMotionChange);
    resize();
    ensureFrame();

    // Re-measure once the self-hosted monospace font is ready.
    document.fonts.ready.then(() => {
      if (!disposed) resize();
    });

    return () => {
      disposed = true;
      stopFrame();
      observer.disconnect();
      resizeObserver.disconnect();
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [mode, cols, rows, seed, inkOnPaper]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const directions: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    keyVector.current = { x: direction[0], y: direction[1] };
  };

  const releaseKeys = () => {
    keyVector.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={wrapRef}
      className={`ascii-field ascii-field--${mode} ${
        inkOnPaper ? "ascii-field--paper" : ""
      } ${className}`.trim()}
      style={{
        // Monospace cells are roughly 1.8× taller than their advance width.
        "--ascii-ratio": `${cols} / ${rows * 1.8}`,
      } as CSSProperties}
      role="img"
      aria-label={label ?? `Animated ASCII ${mode} exhibit`}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={interactive ? onKeyDown : undefined}
      onKeyUp={interactive ? releaseKeys : undefined}
      onBlur={interactive ? releaseKeys : undefined}
      data-ascii-mode={mode}
    >
      <canvas ref={canvasRef} className="ascii-field__canvas" aria-hidden="true" />
      {interactive && (
        <span className="ascii-field__hint mono" aria-hidden="true">
          pointer / arrow keys
        </span>
      )}
    </div>
  );
}
