"use client";

import { panels } from "@/content/panels";
import { requestPanel } from "@/components/stage/panel-stage";

/**
 * On phones: a compact bar that opens any of the three windows directly, or
 * jumps to contact. Plain links without JavaScript.
 */
export function MobileBar() {
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <ul data-trail-mask="" className="glass lit-edge mx-auto flex max-w-md items-center rounded-full p-1.5">
        {panels.map((p) => (
          <li key={p.id} className="flex-1">
            <a
              href={`#${p.id}`}
              onClick={(e) => {
                e.preventDefault();
                requestPanel(p.id);
              }}
              className="hued pressable flex h-11 items-center justify-center gap-1.5 rounded-full text-caption font-semibold"
              style={{ "--hue": p.hue } as React.CSSProperties}
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-dot" />
              {p.label}
            </a>
          </li>
        ))}
        <li className="flex-1">
          <a
            href="#contact"
            className="pressable flex h-11 items-center justify-center rounded-full bg-fg text-caption font-semibold text-[var(--solid)]"
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
