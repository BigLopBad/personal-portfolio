import { useEffect, useRef } from "react";

/**
 * A small, local pointer physics loop for a single piece of paper.
 * Each instance has its own depth and phase, so layers never inherit one
 * parent's transform. The loop only runs while the element is in view and
 * the visitor has not requested reduced motion.
 */
export function useIndependentPaperMotion<T extends HTMLElement>(
  depth = 12,
  phase = 0
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let visible = false;
    let frame = 0;
    let running = false;
    let last = 0;
    const current = { x: 0, y: 0, r: 0 };
    const target = { x: 0, y: 0, r: 0 };

    const write = () => {
      el.style.setProperty("--paper-x", `${current.x.toFixed(2)}px`);
      el.style.setProperty("--paper-y", `${current.y.toFixed(2)}px`);
      el.style.setProperty(
        "--paper-rotate",
        `${(current.r + phase * 0.035).toFixed(3)}deg`
      );
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible || motionQuery.matches) {
        running = false;
        return;
      }
      const delta = Math.min(40, now - (last || now));
      last = now;
      const ease = 1 - Math.pow(0.001, delta / 1000);
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      current.r += (target.r - current.r) * ease;
      write();

      const settled =
        Math.abs(target.x - current.x) < 0.015 &&
        Math.abs(target.y - current.y) < 0.015 &&
        Math.abs(target.r - current.r) < 0.015;
      if (settled) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const ensureFrame = () => {
      if (!running && visible) {
        running = true;
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!visible || event.pointerType === "touch") return;
      const x = event.clientX / Math.max(1, window.innerWidth) - 0.5;
      const y = event.clientY / Math.max(1, window.innerHeight) - 0.5;
      const direction = Math.cos(phase * 1.7) >= 0 ? 1 : -1;
      target.x = x * depth * direction;
      target.y = y * depth * 0.62 * direction;
      target.r = x * depth * 0.12 * direction + Math.sin(phase) * 0.22;
      ensureFrame();
    };

    const reset = () => {
      target.x = 0;
      target.y = 0;
      target.r = 0;
      ensureFrame();
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        current.x = 0;
        current.y = 0;
        current.r = 0;
        target.x = 0;
        target.y = 0;
        target.r = 0;
        write();
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        running = false;
      } else {
        ensureFrame();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) {
          if (frame) cancelAnimationFrame(frame);
          frame = 0;
          running = false;
        } else {
          ensureFrame();
        }
      },
      { rootMargin: "80px" }
    );
    observer.observe(el);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motionQuery.addEventListener("change", onMotionChange);
    write();

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motionQuery.removeEventListener("change", onMotionChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [depth, phase]);

  return ref;
}
