"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { panels, type PanelId } from "@/content/panels";
import { CloseIcon } from "@/components/ui/icons";
import { PanelFace } from "./panel-face";

type Content = Record<PanelId, React.ReactNode>;
type Rect = { left: number; top: number; width: number; height: number; radius: number };

/** The morph. Critically damped, so it never overshoots the panel or the window. */
const morph = { type: "spring", bounce: 0, duration: 0.62 } satisfies Transition;
/** Reduced motion: the window cross-fades in place instead of travelling. */
const crossfade = { duration: 0.22, ease: "easeOut" } satisfies Transition;

/**
 * The open window. It grows out of the panel that opened it and shrinks back
 * into whichever panel is active when it closes.
 *
 * One spring, `progress`, runs from 0 (sitting exactly on the panel) to 1
 * (centered window). Geometry, corner radius, the panel's face fading out,
 * the window's content fading in, the thicker glass and the scrim are all
 * derived from it, so every part stays in step, and closing mid-open (or
 * reopening mid-close) simply re-targets the spring from where it is.
 *
 * Modal: the page behind is inert and can't scroll, focus moves into the
 * window, Escape / the close button / the scrim close it, and focus returns
 * to the panel.
 */
export function ExpandedWindow({
  active,
  closing,
  getOrigin,
  previews,
  windows,
  onClose,
  onSwitch,
  onClosed,
}: {
  active: PanelId;
  closing: boolean;
  /** The collapsed panel the window grows from and returns to. */
  getOrigin: (id: PanelId) => HTMLElement | null;
  previews: Content;
  windows: Content;
  onClose: () => void;
  onSwitch: (id: PanelId) => void;
  onClosed: () => void;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useMotionValue(0);

  const overlayRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const strongRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const index = panels.findIndex((p) => p.id === active);
  const panel = panels[index];

  // Latest values for listeners that are registered once.
  const live = useRef({ active, reduceMotion, getOrigin, onClose, onClosed });
  useEffect(() => {
    live.current = { active, reduceMotion, getOrigin, onClose, onClosed };
  });

  const geometry = useRef<{ from: Rect & { scale: number; baseW: number; baseH: number }; to: Rect } | null>(null);

  // Mount: measure both ends, place the window on the panel before the first paint, lock the page.
  useLayoutEffect(() => {
    const overlay = overlayRef.current!;
    const measure = () => {
      const origin = live.current.getOrigin(live.current.active);
      const ghost = ghostRef.current!;
      const g = ghost.getBoundingClientRect();
      const to = {
        left: g.left,
        top: g.top,
        width: g.width,
        height: g.height,
        radius: parseFloat(getComputedStyle(ghost).borderTopLeftRadius) || 0,
      };
      if (!origin) {
        // No panel to grow from (shouldn't happen): open in place.
        geometry.current = { from: { ...to, scale: 1, baseW: to.width, baseH: to.height }, to };
        return;
      }
      const r = origin.getBoundingClientRect();
      const baseW = origin.offsetWidth || r.width;
      const scale = r.width / baseW;
      geometry.current = {
        from: {
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
          radius: (parseFloat(getComputedStyle(origin).borderTopLeftRadius) || 0) * scale,
          scale,
          baseW,
          baseH: origin.offsetHeight || r.height,
        },
        to,
      };
    };

    const apply = (p: number) => {
      const geo = geometry.current;
      const shell = shellRef.current;
      if (!geo || !shell) return;
      const { from: f, to: t } = geo;
      const travel = !live.current.reduceMotion;
      const at = (a: number, b: number) => (travel ? a + (b - a) * p : b);

      shell.style.left = `${at(f.left, t.left)}px`;
      shell.style.top = `${at(f.top, t.top)}px`;
      shell.style.width = `${at(f.width, t.width)}px`;
      shell.style.height = `${at(f.height, t.height)}px`;
      shell.style.borderRadius = `${at(f.radius, t.radius)}px`;
      shell.style.opacity = travel ? "1" : String(clamp(p));

      const face = faceRef.current!;
      face.style.width = `${f.baseW}px`;
      face.style.height = `${f.baseH}px`;
      face.style.transform = `scale(${f.scale})`;
      face.style.opacity = travel ? String(clamp(1 - p / 0.35)) : "0";

      const shown = travel ? clamp((p - 0.5) / 0.45) : 1;
      contentRef.current!.style.opacity = String(shown);
      contentRef.current!.style.transform = travel ? `translateY(${(1 - shown) * 14}px)` : "";
      strongRef.current!.style.opacity = travel ? String(clamp(p / 0.55)) : "1";
      scrimRef.current!.style.opacity = String(clamp(p));
    };

    measure();
    apply(progress.get());
    const unsubscribe = progress.on("change", apply);

    const onResize = () => {
      measure();
      apply(progress.get());
    };
    window.addEventListener("resize", onResize);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        e.preventDefault();
        live.current.onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // Modal: everything else becomes inert, and the page stops scrolling.
    const background = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el !== overlay && el instanceof HTMLElement && !el.inert,
    );
    background.forEach((el) => (el.inert = true));
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    // Focus the scrolling body so arrow keys and Space scroll right away. No
    // ring for this programmatic focus; tabbing back to it shows one.
    bodyRef.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKeyDown);
      background.forEach((el) => (el.inert = false));
      html.style.overflow = previousOverflow;
      live.current.getOrigin(live.current.active)?.focus({ preventScroll: true });
    };
  }, [progress]);

  // Open, close, or reverse mid-flight. The spring always starts from the
  // current progress (and velocity), so there's never a jump.
  useEffect(() => {
    if (closing) {
      // Land on the panel where it rests now, not where it was when opened.
      const origin = getOrigin(active);
      const geo = geometry.current;
      if (origin && geo) {
        const r = origin.getBoundingClientRect();
        const baseW = origin.offsetWidth || r.width;
        geo.from = {
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
          radius: (parseFloat(getComputedStyle(origin).borderTopLeftRadius) || 0) * (r.width / baseW),
          scale: r.width / baseW,
          baseW,
          baseH: origin.offsetHeight || r.height,
        };
      }
    }
    const controls = animate(progress, closing ? 0 : 1, {
      ...(reduceMotion ? crossfade : morph),
      onComplete: () => closing && live.current.onClosed(),
    });
    return () => controls.stop();
    // `active` is read for the landing spot only when closing starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing, progress, reduceMotion]);

  // A different window was chosen: start it from the top.
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [active]);

  const titleId = "window-title";
  const subtitleId = "window-subtitle";
  const bodyId = "window-body";

  return createPortal(
    <div ref={overlayRef} className="overlay">
      <div ref={ghostRef} aria-hidden="true" className="window-geometry" style={{ borderRadius: "var(--radius-window)" }} />
      <div
        ref={scrimRef}
        className="scrim"
        style={{ opacity: 0, pointerEvents: closing ? "none" : undefined }}
        onClick={onClose}
      />

      <div
        ref={shellRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitleId}
        data-trail-mask=""
        className="window hued lit-edge"
        style={{ "--hue": panel.hue } as React.CSSProperties}
      >
        <div ref={strongRef} aria-hidden="true" className="window-fill-strong" />

        {/* The collapsed panel's face, which dissolves as the window grows (and returns as it shrinks). */}
        <div ref={faceRef} aria-hidden="true" inert className="absolute top-0 left-0 origin-top-left">
          <PanelFace panel={panel} index={index}>
            {previews[active]}
          </PanelFace>
        </div>

        <div ref={contentRef} className="window-content" style={{ opacity: 0 }}>
          <header className="flex flex-wrap items-start gap-x-6 gap-y-4 px-5 pt-5 pb-4 sm:px-8 sm:pt-7 sm:pb-5">
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-fg-3">
                {String(index + 1).padStart(2, "0")}
                <span className="mx-1.5 opacity-50">/</span>
                {panel.label}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  <h2 id={titleId} className="mt-1.5 text-title-1 font-semibold">
                    {panel.heading}
                  </h2>
                  <p id={subtitleId} className="mt-1 text-callout text-fg-2">
                    {panel.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <Switcher active={active} controls={bodyId} onSwitch={onSwitch} />

            <button
              type="button"
              aria-label="Close window"
              onClick={onClose}
              className="pressable grid size-11 shrink-0 place-items-center rounded-full bg-fill text-fg hover:bg-fill-hover"
            >
              <CloseIcon className="size-[1.125rem]" />
            </button>
          </header>

          <div
            ref={bodyRef}
            id={bodyId}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            tabIndex={0}
            className="window-body @container"
            onScroll={(e) => {
              e.currentTarget.dataset.scrolled = String(e.currentTarget.scrollTop > 4);
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="px-5 pt-2 pb-10 sm:px-8 sm:pb-14"
              >
                {windows[active]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/**
 * Moves between the three windows without closing. A tab list: arrow keys
 * move along it, Home/End jump to the ends.
 */
function Switcher({
  active,
  controls,
  onSwitch,
}: {
  active: PanelId;
  controls: string;
  onSwitch: (id: PanelId) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);

  function onKeyDown(e: React.KeyboardEvent) {
    const i = panels.findIndex((p) => p.id === active);
    const next =
      e.key === "ArrowRight" ? (i + 1) % panels.length
      : e.key === "ArrowLeft" ? (i - 1 + panels.length) % panels.length
      : e.key === "Home" ? 0
      : e.key === "End" ? panels.length - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    onSwitch(panels[next].id);
    listRef.current?.querySelector<HTMLElement>(`#tab-${panels[next].id}`)?.focus();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Windows"
      onKeyDown={onKeyDown}
      className="order-last flex w-full rounded-full bg-fill p-1 sm:order-none sm:w-auto"
    >
      {panels.map((p) => {
        const selected = p.id === active;
        return (
          <button
            key={p.id}
            id={`tab-${p.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={controls}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSwitch(p.id)}
            className="hued relative flex-1 rounded-full px-3.5 py-2 text-callout font-medium text-fg-2 transition-colors hover:text-fg aria-selected:text-fg sm:flex-none"
            style={{ "--hue": p.hue } as React.CSSProperties}
          >
            {selected && (
              <motion.span
                layoutId="switcher-pill"
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                className="absolute inset-0 rounded-full bg-solid shadow-[0_1px_3px_var(--shadow-soft),0_4px_12px_-6px_var(--shadow-color)]"
              />
            )}
            <span className="relative flex items-center justify-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-dot" />
              {p.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function clamp(n: number) {
  return Math.min(1, Math.max(0, n));
}
