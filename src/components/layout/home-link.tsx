"use client";

import Link from "next/link";
import { site } from "@/content/site";

/**
 * The name in the corner: always returns to the opening view. It scrolls to
 * the top and clears any window from the URL (a window can't be open while
 * this is reachable, since the page behind a window is inert).
 */
export function HomeLink() {
  return (
    <Link
      href="/"
      data-trail-mask=""
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      }}
      className="glass lit-edge pressable inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full pr-4 pl-1.5 text-callout font-semibold whitespace-nowrap"
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-full bg-fg font-serif text-[0.95rem] font-normal tracking-tight text-[var(--solid)] italic"
      >
        ak
      </span>
      {site.name}
    </Link>
  );
}
