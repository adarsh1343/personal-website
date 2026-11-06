"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { id: string; number: string; title: string; short: string; kicker: string };

/**
 * The project explorer's index: stays pinned at the top of the window while
 * you read, highlights the case study in view, and jumps between them.
 *
 * Plain anchors without JavaScript. With it, clicks scroll inside the window
 * instead of changing the URL (the URL hash is reserved for which window is open).
 */
export function ProjectIndex({ items }: { items: Item[] }) {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const root = nav.closest<HTMLElement>(".window-body");
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setCurrent(visible[visible.length - 1].target.id);
      },
      { root, rootMargin: "-20% 0px -70% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      ref={ref}
      aria-label="Case studies"
      className="sticky top-0 z-10 -mx-5 mb-2 px-5 py-3 sm:-mx-8 sm:px-8"
    >
      {/* Frosted like a toolbar: text scrolling underneath blurs away instead of colliding. */}
      <div aria-hidden="true" className="index-backing absolute inset-0" />
      <ul className="relative flex justify-between gap-1 @lg:grid @lg:grid-cols-3 @lg:gap-2">
        {items.map((item) => {
          const selected = item.id === current;
          return (
            <li key={item.id} className="min-w-0 @lg:min-w-auto">
              <a
                href={`#${item.id}`}
                aria-current={selected ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrent(item.id);
                  const target = document.getElementById(item.id);
                  const nav = ref.current;
                  const scroller = nav?.closest<HTMLElement>(".window-body");
                  if (!target || !nav || !scroller) return;
                  // Scroll only the window body (never the locked page behind it),
                  // landing the case study just below this pinned index.
                  const top =
                    scroller.scrollTop +
                    target.getBoundingClientRect().top -
                    scroller.getBoundingClientRect().top -
                    nav.offsetHeight +
                    8;
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  scroller.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
                }}
                className={cn(
                  "pressable flex h-full items-baseline justify-center gap-3 rounded-2xl border px-2.5 py-2.5 transition-colors @lg:justify-start @lg:px-3.5",
                  selected
                    ? "border-hairline bg-solid shadow-[0_1px_3px_var(--shadow-soft),0_6px_16px_-10px_var(--shadow-color)]"
                    : "border-transparent hover:bg-fill",
                )}
              >
                <span className={cn("hidden font-mono text-caption @lg:inline", selected ? "text-accent" : "text-fg-3")}>
                  {item.number}
                </span>
                <span className="min-w-0">
                  {/* Short names on phones, so three fit side by side without truncating */}
                  <span className="block truncate text-caption font-semibold @lg:hidden">{item.short}</span>
                  <span className="hidden truncate text-callout font-semibold @lg:block">{item.title}</span>
                  <span className="hidden truncate text-caption text-fg-2 @xl:block">{item.kicker}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
