"use client";

import { motion, type Transition } from "motion/react";
import type { Panel } from "@/content/panels";
import { PanelFace } from "./panel-face";

/**
 * Where a panel sits in the composition, and how it's behaving:
 * - rest      floating in place
 * - preview   hovered or keyboard-focused: lifts, grows a little and leans
 *             toward the center, hinting at the window it opens into
 * - dimmed    another panel is being previewed
 * - receded   a window is open; pushed back behind the scrim
 * - hidden    this panel *is* the open window (the window covers its place)
 */
export type SlotState = "rest" | "preview" | "dimmed" | "receded" | "hidden";

const variants = {
  rest: { x: 0, y: 0, scale: 1, opacity: 1 },
  preview: (lean: number) => ({ x: lean * 14, y: -10, scale: 1.03, opacity: 1 }),
  dimmed: { x: 0, y: 3, scale: 0.98, opacity: 0.72 },
  receded: { x: 0, y: 10, scale: 0.95, opacity: 0.5 },
  hidden: { x: 0, y: 0, scale: 1, opacity: 0 },
};

/** Critically damped: the lift settles without overshoot and can be re-targeted mid-flight. */
const lift = { type: "spring", bounce: 0, duration: 0.55 } satisfies Transition;
const fade = { duration: 0.3, ease: "easeOut" } satisfies Transition;

export function PanelSlot({
  panel,
  index,
  state,
  lean,
  instant,
  anchorRef,
  onOpen,
  onPreview,
  children,
}: {
  panel: Panel;
  index: number;
  state: SlotState;
  /** -1, 0 or 1: which way "toward the center" is in the current layout. */
  lean: number;
  /** Swap opacity without a fade: the window is covering this panel exactly. */
  instant: boolean;
  anchorRef: (el: HTMLAnchorElement | null) => void;
  onOpen: () => void;
  onPreview: (on: boolean) => void;
  children: React.ReactNode;
}) {
  const headingId = `${panel.id}-panel-heading`;
  const subtitleId = `${panel.id}-panel-subtitle`;

  return (
    <section
      aria-labelledby={headingId}
      className="hued rise flex min-w-0 flex-col md:row-span-2 md:grid md:grid-rows-subgrid"
      style={{ "--hue": panel.hue, "--i": index } as React.CSSProperties}
    >
      <div className="mb-4 px-1 sm:mb-5">
        <h2 id={headingId} className="flex items-center gap-2.5 text-title-2 font-semibold md:max-lg:text-title-3">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent-dot shadow-[0_0_0_4px_var(--accent-soft)]" />
          {panel.heading}
        </h2>
        <p id={subtitleId} className="mt-1 pl-[1.125rem] text-callout text-fg-2 md:max-lg:text-caption">
          {panel.subtitle}
        </p>
      </div>

      {/* The hover area never moves, so a panel leaning away can't flicker out from under the pointer. */}
      <div
        data-no-trail
        data-state={state}
        className="slot relative"
        onPointerEnter={(e) => e.pointerType === "mouse" && onPreview(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && onPreview(false)}
      >
        <motion.div
          custom={lean}
          variants={variants}
          initial={false}
          animate={state}
          transition={{ ...lift, opacity: instant ? { duration: 0 } : fade }}
          className="relative h-full"
        >
          <a
            ref={anchorRef}
            href={`#${panel.id}`}
            role="button"
            aria-haspopup="dialog"
            aria-labelledby={headingId}
            aria-describedby={subtitleId}
            data-trail-mask={state === "hidden" ? "off" : ""}
            data-preview={state === "preview"}
            className="panel glass lit-edge"
            onClick={(e) => {
              // Let modified clicks open the deep link in a new tab as usual.
              if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onOpen();
            }}
            onKeyDown={(e) => {
              if (e.key === " ") {
                e.preventDefault();
                onOpen();
              }
            }}
            // Keyboard focus previews like hover does; focus that follows a click doesn't.
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && onPreview(true)}
            onBlur={() => onPreview(false)}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const el = e.currentTarget;
              const r = el.getBoundingClientRect();
              el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
              el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
            }}
          >
            <PanelFace panel={panel} index={index}>
              {children}
            </PanelFace>
          </a>
        </motion.div>
        <div aria-hidden="true" className="panel-floor" />
      </div>
    </section>
  );
}
