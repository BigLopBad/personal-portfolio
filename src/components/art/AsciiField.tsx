import { useEffect, useRef } from "react";
import "./AsciiField.css";

/**
 * AsciiField — a live character-grid renderer.
 * Modes: 'koi' (shy fish), 'field' (signal noise), 'rain' (glyph fall), 'glyph' (orbit dial).
 * Runs at ~12 fps; renders a single static frame under prefers-reduced-motion.
 */

type Mode = "koi" | "field" | "rain" | "glyph";

const RAMP = " .·:-=+*#%@";
const KOI_CHARS = { body: "@%#*+=-:.", fin: "»«/><" };

interface Fish {
  x: number;
  y: number;
  dir: number;
  speed: number;
  len: number;
  phase: number;
}

function makeFish(cols: number, rows: number): Fish[] {
  return [
    { x: cols * 0.2, y: rows * 0.3, dir: 0.35, speed: 0.14, len: 16, phase: 0 },
    { x: cols * 0.7, y: rows * 0.62, dir: Math.PI + 0.2, speed: 0.11, len: 12, phase: 2.1 },
    { x: cols * 0.45, y: rows * 0.8, dir: -0.4, speed: 0.09, len: 9, phase: 4.4 },
  ];
}

export default function AsciiField({
  mode = "koi",
  cols = 72,
  rows = 28,
  className = "",
  label,
}: {
  mode?: Mode;
  cols?: number;
  rows?: number;
  className?: string;
  label?: string;
}) {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const fish = mode === "koi" ? makeFish(cols, rows) : [];
    const pointer = { x: -999, y: -999, active: false };
    const rainCols: { y: number; speed: number; chars: string[] }[] = [];
    if (mode === "rain") {
      for (let i = 0; i < cols; i++) {
        rainCols.push({
          y: Math.random() * rows,
          speed: 0.25 + Math.random() * 0.5,
          chars: Array.from({ length: 8 }, () => randomGlyph()),
        });
      }
    }

    const onMove = (e: PointerEvent) => {
      const rect = pre.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * cols;
      pointer.y = ((e.clientY - rect.top) / rect.height) * rows;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    pre.parentElement?.addEventListener("pointermove", onMove);
    pre.parentElement?.addEventListener("pointerleave", onLeave);

    let t = 0;
    let raf = 0;
    let last = 0;
    const FPS = 12;

    const draw = () => {
      t += 1;
      let out = "";

      if (mode === "koi") {
        const grid = new Float32Array(cols * rows);

        // water shimmer
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const v =
              0.06 +
              0.05 * Math.sin(x * 0.31 + t * 0.21) * Math.cos(y * 0.43 - t * 0.17);
            grid[y * cols + x] = v;
          }
        }

        for (const f of fish) {
          // swim + avoid pointer
          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = (f.y - pointer.y) * 1.6;
            const d = Math.hypot(dx, dy);
            if (d < 10 && d > 0.01) {
              const away = Math.atan2(dy, dx);
              let diff = away - f.dir;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              f.dir += diff * 0.06;
            }
          }
          f.x += Math.cos(f.dir) * f.speed;
          f.y += Math.sin(f.dir) * f.speed * 0.55;
          f.dir += 0.008 * Math.sin(t * 0.05 + f.phase);

          // wrap
          if (f.x > cols + f.len) f.x = -f.len;
          if (f.x < -f.len) f.x = cols + f.len;
          if (f.y > rows - 1) f.y = 1;
          if (f.y < 0) f.y = rows - 2;

          const cos = Math.cos(f.dir);
          const sin = Math.sin(f.dir);
          const wiggle = 0.35 * Math.sin(t * 0.35 + f.phase);

          // rasterise fish body as an oriented ellipse + tapering tail
          const reach = Math.ceil(f.len + 4);
          for (let oy = -5; oy <= 5; oy++) {
            for (let ox = -reach; ox <= reach; ox++) {
              // local coords
              const lx = ox * cos + oy * sin;
              const ly = -ox * sin + oy * cos;
              const gx = Math.round(f.x + ox);
              const gy = Math.round(f.y + oy);
              if (gx < 0 || gx >= cols || gy < 0 || gy >= rows) continue;

              let v = 0;
              const half = f.len / 2;
              const wigY = wiggle * (lx / half);
              const bodyD =
                ((lx - wigY) / half) ** 2 + (ly / (2.1 + f.len * 0.06)) ** 2;
              if (bodyD < 1) v = 1.15 - bodyD * 0.55;

              // tail
              const tailStart = -half - 1;
              if (lx < tailStart && lx > tailStart - f.len * 0.45) {
                const p = (tailStart - lx) / (f.len * 0.45);
                const spread = 0.4 + p * 2.6;
                if (Math.abs(ly - wigY * (1 + p)) < spread * (1 - p * 0.3))
                  v = Math.max(v, 0.95 - p * 0.35);
              }

              if (v > grid[gy * cols + gx]) grid[gy * cols + gx] = v;
            }
          }
        }

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const v = grid[y * cols + x];
            if (v > 0.6) {
              const idx = Math.min(
                KOI_CHARS.body.length - 1,
                Math.floor((v - 0.6) / 0.6 * KOI_CHARS.body.length)
              );
              out += KOI_CHARS.body[idx];
            } else if (v > 0.08) {
              out += RAMP[Math.min(RAMP.length - 1, Math.floor(v * 10))];
            } else {
              out += Math.random() < 0.004 ? "·" : " ";
            }
          }
          out += "\n";
        }
      } else if (mode === "field") {
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const v =
              0.5 +
              0.28 * Math.sin(x * 0.22 + t * 0.07) * Math.cos(y * 0.35 - t * 0.05) +
              0.16 * Math.sin((x + y) * 0.14 - t * 0.045);
            const i = Math.max(0, Math.min(RAMP.length - 1, Math.floor(v * RAMP.length)));
            out += v < 0.24 ? " " : RAMP[i];
          }
          out += "\n";
        }
      } else if (mode === "rain") {
        for (const c of rainCols) {
          c.y += c.speed;
          if (c.y - 8 > rows) {
            c.y = -2;
            c.chars = Array.from({ length: 8 }, () => randomGlyph());
          }
        }
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const c = rainCols[x];
            const head = Math.floor(c.y);
            const d = head - y;
            if (d >= 0 && d < 8) {
              out += d === 0 ? "@" : c.chars[d - 1];
            } else if (Math.random() < 0.012) {
              out += randomGlyph();
            } else {
              out += " ";
            }
          }
          out += "\n";
        }
      } else {
        // glyph — concentric dial
        const cx = cols / 2;
        const cy = rows / 2;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const dx = (x - cx) / 2.1;
            const dy = y - cy;
            const r = Math.hypot(dx, dy);
            const a = Math.atan2(dy, dx);
            const wave =
              0.5 +
              0.5 * Math.sin(r * 0.9 - t * 0.11 + Math.sin(a * 3 + t * 0.04) * 1.4);
            const ring = Math.abs(((r + t * 0.06) % 7) - 3.5);
            const v = wave * (1 - ring / 4.2);
            const i = Math.max(0, Math.min(RAMP.length - 1, Math.floor(v * RAMP.length)));
            out += v < 0.2 ? " " : RAMP[i];
          }
          out += "\n";
        }
      }

      pre.textContent = out;
    };

    if (reduceMotion) {
      draw();
      return () => {
        pre.parentElement?.removeEventListener("pointermove", onMove);
        pre.parentElement?.removeEventListener("pointerleave", onLeave);
      };
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS) return;
      last = now;
      draw();
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      pre.parentElement?.removeEventListener("pointermove", onMove);
      pre.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, [mode, cols, rows]);

  return (
    <div
      className={`ascii-field ascii-field--${mode} ${className}`.trim()}
      role="img"
      aria-label={label ?? `Animated ASCII ${mode} exhibit`}
    >
      <pre ref={preRef} className="ascii-field__pre" aria-hidden="true" />
    </div>
  );
}

function randomGlyph(): string {
  const pool = "01<>/\\{}[]#*+-.:;";
  return pool[(Math.random() * pool.length) | 0];
}
