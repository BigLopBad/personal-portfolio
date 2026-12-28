export type AsciiMode =
  | "specimen"
  | "computational"
  | "bloom"
  | "koi"
  | "figure"
  | "archive"
  | "field"
  | "rain"
  | "glyph";

export interface AsciiSample {
  /** 0 is empty paper; 1 is the densest character. */
  density: number;
  /** 0 bone, 1 botanical blue, 2 gold, 3 cinnabar. */
  tone: 0 | 1 | 2 | 3;
}

export interface AsciiContext {
  u: number;
  v: number;
  t: number;
  aspect: number;
  seed: number;
  pointerX: number;
  pointerY: number;
  pointerActive: boolean;
}

const STANDARD_RAMP = " .·:-=+*#%@";
const DIGITAL_RAMP = " .·:-=+*#%@01<>[]{}";

export function asciiRamp(mode: AsciiMode): string {
  return mode === "archive" || mode === "glyph"
    ? DIGITAL_RAMP
    : STANDARD_RAMP;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

const band = (value: number, width: number) =>
  clamp(1 - Math.abs(value) / width);

const hash = (x: number, y: number, seed: number) => {
  const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
};

const makeSample = (density: number, tone: 0 | 1 | 2 | 3 = 0): AsciiSample => ({
  density: clamp(density),
  tone,
});

const segmentDistance = (
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
) => {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSquared = dx * dx + dy * dy;
  const amount = lengthSquared
    ? clamp(((px - ax) * dx + (py - ay) * dy) / lengthSquared)
    : 0;
  return Math.hypot(px - (ax + dx * amount), py - (ay + dy * amount));
};

function leafField(c: AsciiContext, x: number, y: number, angle: number, flip = 1) {
  const dx = (c.u - x) * c.aspect;
  const dy = c.v - y;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const lx = dx * cos - dy * sin;
  const ly = (dx * sin + dy * cos) * flip;
  const q = (lx / 0.115) ** 2 + (ly / 0.038) ** 2;
  const inside = q < 1 ? 0.22 + 0.35 * (1 - q) : 0;
  const vein = q < 1 ? band(ly, 0.004) * 0.55 : 0;
  return Math.max(inside, band(q - 1, 0.09) * 0.8, vein);
}

/** A flower drawn as an implicit, breathing petal field. */
function flowerField(c: AsciiContext, specimen: boolean): AsciiSample {
  const cx = specimen ? 0.5 : 0.52;
  const cy = specimen ? 0.385 : 0.405;
  const dx = (c.u - cx) * c.aspect;
  const dy = c.v - cy;
  const radiusFromCenter = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);
  const petalCount = specimen ? 5 : 7;
  const phase = specimen ? 0.4 : 1.3;
  const baseRadius = specimen ? 0.31 : 0.275;
  const petalDepth = specimen ? 0.085 : 0.07;
  const breathe = 1 + Math.sin(c.t * 0.55 + phase) * 0.025;
  const petalRadius =
    (baseRadius +
      petalDepth * Math.sin(angle * petalCount + phase + Math.sin(c.t * 0.32) * 0.22) +
      0.012 * Math.sin(angle * 14 + c.t * 0.4)) *
    breathe;
  const r = radiusFromCenter / breathe;
  const inside = r < petalRadius;
  const veins = inside
    ? Math.pow(0.5 + 0.5 * Math.sin(angle * petalCount * 2 + r * 48 - c.t * 0.28), 10) * 0.4
    : 0;
  const coreRadius = specimen ? 0.08 : 0.065;
  let petalShape = 0;
  let petalAxis = 0;
  for (let i = 0; i < petalCount; i++) {
    const petalAngle =
      (i / petalCount) * Math.PI * 2 + phase * 0.15 + Math.sin(c.t * 0.22) * 0.035;
    const cos = Math.cos(petalAngle);
    const sin = Math.sin(petalAngle);
    const along = dx * cos + dy * sin - (specimen ? 0.14 : 0.12);
    const across = -dx * sin + dy * cos;
    const q =
      (along / (specimen ? 0.19 : 0.17)) ** 2 +
      (across / (specimen ? 0.065 : 0.058)) ** 2;
    if (q < 1) petalShape = Math.max(petalShape, 0.18 + 0.38 * (1 - q));
    petalShape = Math.max(petalShape, band(q - 1, 0.08) * 0.85);
    if (q < 1.25) petalAxis = Math.max(petalAxis, band(across, 0.004) * 0.45);
  }
  const core = band(r - coreRadius, 0.011) * 0.88 + (r < coreRadius ? 0.32 * (1 - r / coreRadius) : 0);
  const stamens =
    r > coreRadius && r < coreRadius * 2.4
      ? Math.pow(0.5 + 0.5 * Math.sin(angle * 18 + r * 28), 18) * 0.42
      : 0;

  const stemCenter = cx + Math.sin((c.v - 0.4) * 5 + c.t * 0.16) * 0.045;
  const stem =
    c.v > 0.48 && c.v < 0.96 ? band(c.u - stemCenter, 0.006) * 0.72 : 0;
  const leaves = Math.max(
    leafField(c, cx - 0.075, 0.68, -0.55),
    leafField(c, cx + 0.085, 0.79, 0.55, -1)
  );

  let density = Math.max(
    petalShape,
    petalAxis,
    veins * 0.35,
    core,
    stamens,
    stem,
    leaves
  );
  let tone: 0 | 1 | 2 | 3 = 1;
  if (core > 0.25 || stamens > 0.25) tone = 3;
  if (stem > 0.2 || leaves > 0.25) tone = 2;

  if (specimen) {
    // A second, offset orbital contour makes this home exhibit a different
    // composition from the archive's seven-petal bloom.
    const orbit = Math.sqrt((dx / 0.39) ** 2 + ((c.v - cy) / 0.31) ** 2);
    density = Math.max(density, band(orbit - 1, 0.012) * 0.34);
    const satelliteAngle = c.t * 0.12 + c.seed;
    const satelliteX = cx + Math.cos(satelliteAngle) * 0.39 / c.aspect;
    const satelliteY = cy + Math.sin(satelliteAngle) * 0.31;
    const satellite = band(Math.hypot((c.u - satelliteX) * c.aspect, c.v - satelliteY), 0.009) * 0.85;
    density = Math.max(density, satellite);
    if (satellite > 0.3) tone = 2;
  }

  return makeSample(density, tone);
}

/** An intricate koi with a continuous swimming undulation and flowing tail. */
function koiField(c: AsciiContext): AsciiSample {
  const pointerX = c.pointerActive ? (c.pointerX - 0.5) * 0.035 : 0;
  const pointerY = c.pointerActive ? (c.pointerY - 0.5) * 0.025 : 0;
  const cx = 0.5 + Math.sin(c.t * 0.28) * 0.018 + pointerX;
  const cy = 0.49 + Math.sin(c.t * 0.42) * 0.025 + pointerY;
  const angle = -0.1 + Math.sin(c.t * 0.27) * 0.075;
  const ux = (c.u - cx) * c.aspect;
  const uy = c.v - cy;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const lx = ux * cos - uy * sin;
  const ly = ux * sin + uy * cos;
  const halfLength = 0.32 * c.aspect;
  const nx = lx / halfLength;
  const centerLine = Math.sin(nx * 4.5 - c.t * 0.85) * 0.035 * (1 - Math.min(1, Math.abs(nx)));
  const dy = ly - centerLine;
  const taper = 1 - 0.22 * nx;
  const width = Math.max(0.018, 0.105 * taper * Math.sqrt(Math.max(0.04, 1 - Math.min(1, nx * nx))));
  const q = nx * nx + (dy / width) ** 2;
  const body = Math.abs(nx) <= 1 ? clamp(1 - q) * 0.7 : 0;
  const outline = Math.abs(nx) <= 1.08 ? band(q - 1, 0.075) * 0.96 : 0;
  const scales =
    body > 0
      ? Math.pow(0.5 + 0.5 * Math.sin(nx * 52 + Math.sin(dy * 40) * 1.4), 8) * 0.3
      : 0;

  const headQ = ((nx - 0.72) / 0.28) ** 2 + (dy / 0.105) ** 2;
  const head = headQ < 1 ? clamp(1 - headQ) * 0.68 : 0;
  const headOutline = band(headQ - 1, 0.08) * 0.9;

  const tailP = clamp((-nx - 0.82) / 0.5);
  const tailCenter = centerLine + Math.sin(tailP * 5 - c.t * 1.1) * 0.055 * tailP;
  const tailSpread = 0.025 + tailP * 0.115;
  const tail =
    tailP > 0 && tailP < 1
      ? clamp(1 - Math.abs(dy - tailCenter) / tailSpread) * (1 - tailP * 0.25) * 0.72
      : 0;
  const tailEdge =
    tailP > 0 && tailP < 1
      ? band(Math.abs(dy - tailCenter) - tailSpread, 0.012) * 0.85
      : 0;

  const topFinQ = ((nx + 0.02) / 0.23) ** 2 + ((dy + 0.145) / 0.06) ** 2;
  const bottomFinQ = ((nx + 0.08) / 0.2) ** 2 + ((dy - 0.13) / 0.052) ** 2;
  const fins = Math.max(
    topFinQ < 1 ? (1 - topFinQ) * 0.58 : 0,
    bottomFinQ < 1 ? (1 - bottomFinQ) * 0.5 : 0,
    band(topFinQ - 1, 0.09) * 0.65,
    band(bottomFinQ - 1, 0.09) * 0.6
  );

  const eyeDistance = Math.hypot((nx - 0.74) / 0.045, (dy + 0.025) / 0.035);
  const eye = band(eyeDistance - 1, 0.18) * 0.95 + (eyeDistance < 0.35 ? 0.95 : 0);
  const whisker =
    nx > 0.78 && nx < 1.18
      ? band(dy - Math.sin(nx * 18 + c.t * 0.5) * 0.018, 0.0035) * 0.55
      : 0;

  const water =
    Math.pow(0.5 + 0.5 * Math.sin((c.v + Math.sin(c.u * 9 + c.t * 0.3) * 0.015) * 70 + c.t * 0.4), 24) * 0.045;
  const density = Math.max(body, outline, scales, head, headOutline, tail, tailEdge, fins, eye, whisker, water);
  let tone: 0 | 1 | 2 | 3 = 2;
  if (fins > 0.2 || tail > 0.2 || water > 0.03) tone = 1;
  if (eye > 0.3) tone = 3;
  if (body > 0.35 && scales < 0.15) tone = 0;
  return makeSample(density, tone);
}

/** A figurative interference study: profile, shoulders and topographic contours. */
function figureField(c: AsciiContext): AsciiSample {
  const cx = 0.5;
  const cy = 0.35;
  const dx = (c.u - cx) * c.aspect;
  const dy = c.v - cy;
  const headQ = (dx / 0.19) ** 2 + (dy / 0.25) ** 2;
  const noseQ = ((dx - 0.18) / 0.07) ** 2 + ((dy - 0.015) / 0.05) ** 2;
  const neck = Math.abs(dx) < 0.078 && c.v > 0.49 && c.v < 0.68 ? 0.42 : 0;
  const shoulderQ = (dx / 0.36) ** 2 + ((c.v - 0.79) / 0.19) ** 2;
  const shoulder = shoulderQ < 1 ? 0.18 + (1 - shoulderQ) * 0.3 : 0;
  const head = headQ < 1 ? 0.16 + (1 - headQ) * 0.28 : 0;
  const nose = noseQ < 1 ? 0.35 : 0;
  const body = Math.max(head, nose, neck, shoulder);
  const outline = Math.max(
    band(headQ - 1, 0.075) * 0.92,
    band(noseQ - 1, 0.1) * 0.85,
    band(shoulderQ - 1, 0.06) * 0.72
  );
  const contour =
    body > 0
      ? Math.pow(0.5 + 0.5 * Math.sin(headQ * 15 + Math.atan2(dy, dx) * 3 - c.t * 0.35), 10) * 0.52
      : 0;
  const scan =
    Math.pow(0.5 + 0.5 * Math.sin(c.v * 95 + Math.sin(c.u * 8 + c.t * 0.2) * 2), 16) *
    0.16 *
    (body > 0 ? 1 : 0.06);
  const orbit = band(Math.hypot(dx / 0.3, (c.v - 0.4) / 0.36) - 1, 0.012) * 0.24;
  const pointerDistance = Math.hypot(dx - (c.pointerX - 0.5) * c.aspect, c.v - c.pointerY);
  const pointerRipple = c.pointerActive ? band(pointerDistance - (c.t * 0.07) % 0.35, 0.008) * 0.35 : 0;
  const density = Math.max(body, outline, contour, scan, orbit, pointerRipple);
  const tone: 0 | 1 | 2 | 3 = orbit > 0.15 || pointerRipple > 0.15 ? 1 : contour > 0.35 ? 2 : 0;
  return makeSample(density, tone);
}

/** Experimental digital archive: nested frames, scan bands and data streams. */
function archiveField(c: AsciiContext): AsciiSample {
  const dx = (c.u - 0.5) * c.aspect;
  const dy = c.v - 0.5;
  const square = Math.max(Math.abs(dx), Math.abs(dy));
  const ring = band(Math.sin(square * 28 - c.t * 0.35), 0.16) * 0.34;
  const radius = Math.hypot(dx, dy);
  const core = band(radius - 0.16, 0.008) * 0.85 + band(radius - 0.195, 0.004) * 0.38;
  const scanY = 0.5 + Math.sin(c.t * 0.18) * 0.25;
  const scan =
    band(c.v - scanY, 0.012) *
    (0.18 + 0.24 * Math.pow(0.5 + 0.5 * Math.sin(c.u * 42 + c.t * 0.4), 4));
  const cellX = Math.floor(c.u * 18);
  const cellY = Math.floor(c.v * 12);
  const blockNoise = hash(cellX, cellY, c.seed);
  const block =
    blockNoise > 0.82
      ? (0.18 + 0.18 * Math.sin(c.t * 0.45 + blockNoise * 8)) * (1 - Math.min(1, Math.hypot(dx, dy)))
      : 0;
  const streamColumn = Math.floor(c.u * 32);
  const stream =
    Math.pow(0.5 + 0.5 * Math.sin(c.v * 80 - c.t * 1.2 + hash(streamColumn, 4, c.seed) * 9), 16) * 0.34;
  const pointerDistance = Math.hypot(dx - (c.pointerX - 0.5) * c.aspect, c.v - c.pointerY);
  const ripple = c.pointerActive ? band(pointerDistance - (c.t * 0.09) % 0.4, 0.009) * 0.55 : 0;
  const density = Math.max(ring, core, scan, block, stream, ripple);
  const tone: 0 | 1 | 2 | 3 = core > 0.3 || ripple > 0.2 ? 2 : scan > 0.3 ? 3 : stream > 0.2 ? 1 : 0;
  return makeSample(density, tone);
}

/** Employer-facing computational exhibit: interference, nodes and pointer field. */
function computationalField(c: AsciiContext, glyph = false): AsciiSample {
  const dx = (c.u - 0.5) * c.aspect;
  const dy = c.v - 0.5;
  const pointerDX = (c.pointerX - 0.5) * c.aspect;
  const pointerDY = c.pointerY - 0.5;
  const distance = Math.hypot(dx, dy);
  const pointerDistance = Math.hypot(dx - pointerDX, dy - pointerDY);
  const waveA = Math.sin(distance * 22 - c.t * 1.1);
  const waveB = Math.sin((dx + dy) * 13 + c.t * 0.7);
  const interference = (waveA + waveB) * 0.25 + 0.5;
  const contours =
    band(Math.sin(distance * 14 - c.t * 0.8 + interference * 0.08), 0.38) * 0.65;
  const directional =
    band(Math.sin(dx * 6 + dy * 5 + c.t * 0.45), 0.28) * 0.18;
  const grid =
    band((c.u * 24) % 1, 0.025) * band((c.v * 16) % 1, 0.025) * 0.18;
  const coreRing =
    band(distance - 0.12 - Math.sin(c.t * 0.4) * 0.015, 0.009) * 0.72 +
    band(distance - 0.25, 0.007) * 0.38;
  const nodes = [
    [-0.22, -0.18],
    [0.18, -0.22],
    [0.25, 0.17],
    [-0.16, 0.23],
  ];
  let nodeDensity = 0;
  for (let i = 0; i < nodes.length; i++) {
    const [nx, ny] = nodes[i];
    const nodeDistance = Math.hypot(dx - nx, dy - ny);
    nodeDensity = Math.max(
      nodeDensity,
      band(nodeDistance - 0.024 - Math.sin(c.t * 0.5 + i) * 0.003, 0.012) * 0.85
    );
    const [nextX, nextY] = nodes[(i + 1) % nodes.length];
    const connection = segmentDistance(dx, dy, nx, ny, nextX, nextY);
    nodeDensity = Math.max(nodeDensity, band(connection, 0.004) * 0.28);
  }
  const pointerHalo = c.pointerActive ? band(pointerDistance, 0.065) * 0.28 : 0;
  const ripple = c.pointerActive ? band(pointerDistance - (c.t * 0.11) % 0.45, 0.008) * 0.62 : 0;
  const density = Math.max(contours, directional, coreRing, grid, nodeDensity, pointerHalo, ripple);
  const tone: 0 | 1 | 2 | 3 = ripple > 0.2 || nodeDensity > 0.4 || coreRing > 0.3 ? 2 : pointerHalo > 0.1 ? 1 : glyph ? 3 : 0;
  return makeSample(density, tone);
}

/** A quiet glyph-rain experiment with continuous, deterministic streams. */
function rainField(c: AsciiContext): AsciiSample {
  const column = Math.floor(c.u * 36);
  const speed = 0.07 + hash(column, 2, c.seed) * 0.08;
  const head = (c.t * speed + hash(column, 3, c.seed)) % 1.25;
  const distance = head - c.v;
  const stream = distance >= 0 && distance < 0.2 ? (1 - distance / 0.2) * 0.85 : 0;
  const headGlyph = distance >= 0 && distance < 0.018 ? 0.95 : 0;
  const dust = hash(Math.floor(c.u * 70), Math.floor(c.v * 30), c.seed) > 0.985 ? 0.22 : 0;
  return makeSample(Math.max(stream, headGlyph, dust), stream > 0.2 ? 1 : 0);
}

export function sampleAscii(mode: AsciiMode, context: AsciiContext): AsciiSample {
  switch (mode) {
    case "specimen":
      return flowerField(context, true);
    case "bloom":
      return flowerField(context, false);
    case "koi":
      return koiField(context);
    case "figure":
      return figureField(context);
    case "archive":
      return archiveField(context);
    case "computational":
      return computationalField(context);
    case "glyph":
      return computationalField(context, true);
    case "field":
      return computationalField(context);
    case "rain":
      return rainField(context);
    default:
      return computationalField(context);
  }
}
