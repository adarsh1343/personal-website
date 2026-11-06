"use client";

import { useEffect, useRef } from "react";
import { cancelFrame, frame } from "motion/react";

/*
 * The custom cursor and the rainbow trail it leaves on the background.
 *
 * The trail is drawn on one fixed canvas that sits between the room and the
 * interface. It belongs to the background only, enforced in two ways:
 *
 * 1. Every frame, after drawing, the canvas *erases* the current on-screen
 *    rectangle of every element marked `data-trail-mask` (the three panels,
 *    the open window, the dock…). The rectangles are read live, so they follow
 *    hover lifts, the window morph, scrolling and resizing. Each edge gets a
 *    margin wider than the canvas blur, plus extra room in the direction it's
 *    moving, so a panel that is growing or scrolling can never outrun its mask
 *    for a frame.
 * 2. The drawing runs in Motion's postRender step, after Motion has written
 *    this frame's transforms, so the rectangles match what is about to paint.
 *
 * New points are also not recorded while the pointer is over a panel, and a
 * stroke breaks when it crosses one, so nothing is waiting under the glass to
 * be revealed when a panel moves away.
 *
 * Only on devices with a fine, hovering pointer. The trail is off under
 * reduced motion; the cursor stays. The native cursor is only hidden once the
 * custom one is actually tracking a mouse, so a failure here leaves the
 * ordinary pointer in place.
 */

/** How long a point of the trail lives, in ms. */
const LIFETIME = 680;
/** Hard cap on stored points, however fast the pointer moves. */
const MAX_POINTS = 80;
/** Minimum travel before another point is recorded, in px. */
const MIN_STEP = 4;
/** Stroke width at the head of the trail, in px. */
const HEAD_WIDTH = 12;
/** Degrees of hue per ms: about one trip around the spectrum per trail lifetime. */
const HUE_SPEED = 0.5;
/** Clear margin around masked elements. ≥ 3× the canvas blur (5px) in globals.css. */
const MASK_PAD = 18;
/** A moving edge gets this many frames' worth of its own movement as extra margin. */
const LEAD_FRAMES = 3;

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const MASKED = "[data-trail-mask]";
const NO_TRAIL = "[data-trail-mask], [data-no-trail]";
const INTERACTIVE =
  "a[href], button:not(:disabled), [role='button'], [role='tab'], summary, label[for], [data-cursor='hover']";

type Point = { x: number; y: number; t: number; stroke: number };
type Edges = { left: number; top: number; right: number; bottom: number };

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!canvas || !cursor) return;

    const fine = window.matchMedia(FINE_POINTER);
    const reduce = window.matchMedia(REDUCED_MOTION);
    let stop: (() => void) | null = null;

    const setup = () => {
      stop?.();
      stop = fine.matches ? start(canvas, cursor, !reduce.matches) : null;
    };

    setup();
    fine.addEventListener("change", setup);
    reduce.addEventListener("change", setup);
    return () => {
      fine.removeEventListener("change", setup);
      reduce.removeEventListener("change", setup);
      stop?.();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="trail-canvas" aria-hidden="true" />
      <div ref={cursorRef} className="cursor" aria-hidden="true">
        <span className="cursor-ring" />
        <span className="cursor-dot" />
      </div>
    </>
  );
}

/** Starts the cursor (and the trail, if enabled). Returns a cleanup function. */
function start(canvas: HTMLCanvasElement, cursor: HTMLDivElement, withTrail: boolean) {
  const root = document.documentElement;
  const ctx = withTrail ? canvas.getContext("2d") : null;

  let points: Point[] = [];
  let stroke = 0;
  let broken = true;
  let running = false;
  let lastEdges = new WeakMap<Element, Edges>();
  let radii = new WeakMap<Element, number>();

  // The trail is soft by design, so one canvas pixel per CSS pixel is plenty.
  // Sized to the canvas's own box (which excludes scrollbars), so canvas
  // coordinates and clientX/clientY line up exactly.
  const resize = () => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    radii = new WeakMap();
  };

  const draw = () => {
    if (!ctx) return;
    const now = performance.now();
    while (points.length && now - points[0].t > LIFETIME) points.shift();

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (points.length < 2) {
      if (!points.length) halt();
      return;
    }

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Each segment is a quadratic curve between midpoints, so the trail
    // stays smooth even when fast movement spaces the points far apart.
    // Two passes: a wide, faint bloom, then the brighter core.
    for (const pass of [
      { width: 2.4, alpha: 0.22 },
      { width: 1, alpha: 0.9 },
    ]) {
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        if (a.stroke !== b.stroke) continue;

        const before = points[i - 2];
        const from = before && before.stroke === a.stroke ? mid(before, a) : a;
        const to = mid(a, b);
        const life = Math.max(0, 1 - (now - b.t) / LIFETIME);

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(a.x, a.y, to.x, to.y);
        const after = points[i + 1];
        if (!after || after.stroke !== b.stroke) ctx.lineTo(b.x, b.y);

        // The tail thins and fades as it ages, like ink thinning on paper.
        ctx.lineWidth = HEAD_WIDTH * pass.width * (0.3 + 0.7 * life);
        ctx.strokeStyle = `hsl(${(b.t * HUE_SPEED) % 360} 92% 60% / ${pass.alpha * Math.pow(life, 1.2)})`;
        ctx.stroke();
      }
    }

    // Erase everything that sits under (or within reach of) a glass surface.
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000";
    const next = new WeakMap<Element, Edges>();
    for (const el of document.querySelectorAll(MASKED)) {
      if (el.getAttribute("data-trail-mask") === "off") continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;

      const prev = lastEdges.get(el);
      const lead = (d: number) => Math.max(0, d) * LEAD_FRAMES;
      const left = r.left - MASK_PAD - (prev ? lead(prev.left - r.left) : 0);
      const top = r.top - MASK_PAD - (prev ? lead(prev.top - r.top) : 0);
      const right = r.right + MASK_PAD + (prev ? lead(r.right - prev.right) : 0);
      const bottom = r.bottom + MASK_PAD + (prev ? lead(r.bottom - prev.bottom) : 0);
      next.set(el, { left: r.left, top: r.top, right: r.right, bottom: r.bottom });

      if (right < 0 || bottom < 0 || left > canvas.width || top > canvas.height) continue;
      ctx.beginPath();
      ctx.roundRect(left, top, right - left, bottom - top, radiusOf(el) + MASK_PAD);
      ctx.fill();
    }
    lastEdges = next;
  };

  const radiusOf = (el: Element) => {
    let r = radii.get(el);
    if (r === undefined) {
      r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      radii.set(el, r);
    }
    return r;
  };

  const run = () => {
    if (running || !ctx) return;
    running = true;
    frame.postRender(draw, true);
  };

  const halt = () => {
    running = false;
    cancelFrame(draw);
    lastEdges = new WeakMap();
  };

  const hide = () => {
    cursor.dataset.visible = "false";
    broken = true;
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    try {
      cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
      cursor.dataset.visible = "true";
      root.classList.add("cursor-on");

      const target = e.target instanceof Element ? e.target : null;
      cursor.dataset.hover = String(Boolean(target?.closest(INTERACTIVE)));

      if (!ctx) return;
      if (target?.closest(NO_TRAIL)) {
        broken = true;
        return;
      }
      if (broken) {
        stroke++;
        broken = false;
      }
      const last = points[points.length - 1];
      if (last && last.stroke === stroke && Math.hypot(e.clientX - last.x, e.clientY - last.y) < MIN_STEP) {
        return;
      }
      points.push({ x: e.clientX, y: e.clientY, t: performance.now(), stroke });
      if (points.length > MAX_POINTS) points = points.slice(-MAX_POINTS);
      run();
    } catch {
      // Never leave the visitor without a pointer.
      cleanup();
    }
  };

  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse") cursor.dataset.down = "true";
  };
  const onUp = () => {
    cursor.dataset.down = "false";
  };
  const onLeave = () => hide();
  // The canvas box can change without a window resize (a scrollbar appearing),
  // so watch the canvas itself.
  const observer = new ResizeObserver(() => {
    if (ctx) resize();
    points = [];
  });
  observer.observe(canvas);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  window.addEventListener("blur", onLeave);
  root.addEventListener("mouseleave", onLeave);

  function cleanup() {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("blur", onLeave);
    root.removeEventListener("mouseleave", onLeave);
    observer.disconnect();
    halt();
    points = [];
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    root.classList.remove("cursor-on");
    cursor.dataset.visible = "false";
  }

  return cleanup;
}

function mid(a: { x: number; y: number }, b: { x: number; y: number }) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
