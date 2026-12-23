
import { useId, useRef, useState, type PointerEvent } from "react";
import "./ChessArtifact.css";
import art from "../../../assets/art/objects/horological-sketch.webp";

const king =
  "M389 198 Q412 194 430 208 L429 227 L459 236 L460 269 Q458 280 429 285 L429 299 Q476 306 483 333 Q484 351 468 377 L432 446 Q437 456 429 469 Q445 476 455 494 Q462 517 421 536 L407 537 Q383 625 394 705 Q415 715 413 739 Q412 764 432 792 Q451 816 443 864 Q441 913 399 923 Q263 938 190 874 Q168 852 177 827 L191 789 Q205 772 240 744 L251 708 Q255 694 271 686 Q304 603 307 538 Q268 524 272 500 Q271 485 290 474 Q287 456 309 448 L311 428 Q301 380 297 338 Q283 302 353 286 Q355 277 363 270 L345 268 Q337 268 341 248 L344 224 Q346 215 381 219 L383 204Z";

const upper =
  "M550 5C623 4 683 65 683 134S627 264 553 264 424 205 424 135 478 5 550 5Z";

const middle =
  "M468 219Q537 234 546 313Q549 360 506 409Q540 448 535 513Q534 581 476 621L418 676Q376 704 313 676Q253 658 250 610Q242 560 287 518L389 416Z";

const lower =
  "M208 951C207 903 244 869 291 869S378 906 378 954 337 1040 290 1040 207 1000 208 951Z";

const layers = [
  {
    key: "draft",
    shape: "",
    cutouts: [king, upper, middle, lower],
    restX: 0,
    restY: 0,
    restZ: -5,
    moveX: 1.2,
    moveY: 0.8,
    crossX: 0.5,
    crossY: -0.4,
    moveZ: 1,
    turn: 0.5,
    tilt: -0.3,
    duration: 850,
    delay: 0,
    pivot: "50% 50%",
  },
  {
    key: "train",
    shape: middle,
    cutouts: [king, upper, lower],
    restX: -3,
    restY: 2,
    restZ: 5,
    moveX: -2.2,
    moveY: 1.4,
    crossX: -0.8,
    crossY: 1.1,
    moveZ: 7,
    turn: 2.2,
    tilt: -1.4,
    duration: 1100,
    delay: 35,
    pivot: "57% 45%",
  },
  {
    key: "pinion",
    shape: lower,
    cutouts: [king, upper],
    restX: 3,
    restY: 5,
    restZ: 12,
    moveX: 3.5,
    moveY: 2.8,
    crossX: -1.4,
    crossY: 1.8,
    moveZ: 11,
    turn: -3.5,
    tilt: 2.1,
    duration: 700,
    delay: 70,
    pivot: "39.5% 86.3%",
  },
  {
    key: "wheel",
    shape: upper,
    cutouts: [king],
    restX: 5,
    restY: -4,
    restZ: 18,
    moveX: 4.5,
    moveY: -3.5,
    crossX: 1.8,
    crossY: 2.2,
    moveZ: 16,
    turn: 4.2,
    tilt: -2.5,
    duration: 950,
    delay: 15,
    pivot: "75.3% 12%",
  },
  {
    key: "king",
    shape: king,
    cutouts: [],
    restX: -2,
    restY: -3,
    restZ: 26,
    moveX: -5.5,
    moveY: -4.2,
    crossX: 2.4,
    crossY: -1.8,
    moveZ: 20,
    turn: -1.8,
    tilt: 2.8,
    duration: 600,
    delay: 0,
    pivot: "47% 51%",
  },
];
type Layer = (typeof layers)[number];

function ArtLayer({
  layer,
  x,
  y,
  strength,
  onError,
}: {
  layer: Layer;
  x: number;
  y: number;
  strength: number;
  onError: () => void;
}) {
  const maskId = useId();

  // Independent movement for each layer
  const localX =
    layer.restX +
    x * layer.moveX +
    y * layer.crossX;

  const localY =
    layer.restY +
    y * layer.moveY +
    x * layer.crossY;

  const localZ =
    layer.restZ +
    strength * layer.moveZ;

  const rotation =
    x * layer.turn +
    y * layer.tilt;

  return (
    <span
      className={`chess-art-layer chess-art-layer--${layer.key}`}
      style={{
        transformOrigin: layer.pivot,

        transform: `
          translate3d(
            ${localX}px,
            ${localY}px,
            ${localZ}px
          )
          rotate(${rotation}deg)
        `,

        transitionDuration: `${layer.duration}ms`,
        transitionDelay: `${layer.delay}ms`,
      }}
    >
      <svg
        viewBox="0 0 736 1104"
        className="chess-art-svg"
        aria-hidden="true"
      >
        <defs>
          <mask
            id={maskId}
            x="0"
            y="0"
            width="736"
            height="1104"
            maskUnits="userSpaceOnUse"
          >
            {layer.shape ? (
              <path d={layer.shape} fill="white" />
            ) : (
              <rect
                width="736"
                height="1104"
                fill="white"
              />
            )}

            {layer.cutouts.map((path) => (
              <path
                key={path}
                d={path}
                fill="black"
              />
            ))}
          </mask>
        </defs>

        <image
          href={art}
          width="736"
          height="1104"
          mask={`url(#${maskId})`}
          onError={onError}
        />
      </svg>
    </span>
  );
}

export default function ChessArtifact() {
  const [failed, setFailed] = useState(false);
  const [held, setHeld] = useState(false);

  const [aim, setAim] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const gesture = useRef<{
    x: number;
    y: number;
    moved: boolean;
  } | null>(null);

  const { x, y } =
    aim ??
    (held
      ? { x: 0.72, y: -0.45 }
      : { x: 0, y: 0 });

  const strength = Math.min(1, Math.hypot(x, y));

  function aimAt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse" && !gesture.current) {
      return;
    }

    if (
      gesture.current &&
      Math.hypot(
        event.clientX - gesture.current.x,
        event.clientY - gesture.current.y
      ) > 7
    ) {
      gesture.current.moved = true;
    }

    const bounds = event.currentTarget.getBoundingClientRect();

    const normalize = (value: number) =>
      Math.max(-1, Math.min(1, value));

    setAim({
      x: normalize(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      ),
      y: normalize(
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1
      ),
    });
  }

  if (failed) {
    return (
      <div className="chess-art-fallback">
        <img
          src={art}
          alt="Engraved mechanical chess king"
        />
      </div>
    );
  }

  return (
    <div className="chess-artifact">
      <button
        type="button"
        className="chess-art-interaction"
        aria-label="Interactive mechanical chess king illustration"
        aria-pressed={held}
        onPointerMove={aimAt}
        onPointerDown={(event) => {
          gesture.current = {
            x: event.clientX,
            y: event.clientY,
            moved: false,
          };

          if (event.pointerType !== "mouse") {
            event.currentTarget.setPointerCapture(
              event.pointerId
            );
          }

          aimAt(event);
        }}
        onPointerUp={() => {
          setAim(null);
        }}
        onPointerLeave={() => {
          setAim(null);
        }}
        onPointerCancel={() => {
          gesture.current = null;
          setAim(null);
        }}
        onClick={(event) => {
          if (
            event.detail === 0 ||
            !gesture.current?.moved
          ) {
            setAim(null);
            setHeld((value) => !value);
          }

          gesture.current = null;
        }}
        onKeyDown={(event) => {
          const directions: Record<
            string,
            [number, number]
          > = {
            ArrowLeft: [-1, 0],
            ArrowRight: [1, 0],
            ArrowUp: [0, -1],
            ArrowDown: [0, 1],
          };

          const direction = directions[event.key];

          if (event.key === "Escape") {
            setAim(null);
            setHeld(false);
            return;
          }

          if (!direction) return;

          event.preventDefault();

          setAim({
            x: direction[0] * 0.8,
            y: direction[1] * 0.8,
          });
        }}
        onBlur={() => {
          setAim(null);
        }}
      >
        <span
          className="chess-art-depth"
          style={{
            transform: `
              rotateX(${-y * 2.5}deg)
              rotateY(${x * 3.5}deg)
            `,
          }}
        >
          {layers.map((layer) => (
            <ArtLayer
              key={layer.key}
              layer={layer}
              x={x}
              y={y}
              strength={strength}
              onError={() => setFailed(true)}
            />
          ))}
        </span>
      </button>

      <img
        className="chess-art-static"
        src={art}
        alt="Engraved mechanical chess king"
      />
    </div>
  );
}
