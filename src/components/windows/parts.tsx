import { cn } from "@/lib/cn";

/*
 * Building blocks shared by the three windows. They size themselves with
 * container queries against the window body (or the page, without JS).
 */

/** An editorial row: a small label on the left, the content on the right. */
export function Block({
  label,
  level = 3,
  className,
  children,
}: {
  label: string;
  /** Heading level of the label: 3 directly under a window title, 4 inside a case study. */
  level?: 3 | 4;
  className?: string;
  children: React.ReactNode;
}) {
  const Heading = level === 3 ? "h3" : "h4";
  // No ids here: the same content renders in the window and in the no-JS fallback.
  return (
    <section
      className={cn(
        "grid gap-5 border-t border-hairline py-9 first:border-t-0 first:pt-2 @3xl:grid-cols-[10.5rem_minmax(0,1fr)] @3xl:gap-10 @3xl:py-11",
        className,
      )}
    >
      <Heading className="eyebrow text-fg-3 @3xl:pt-1.5">{label}</Heading>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function Chips({ items, label, className }: { items: string[]; label?: string; className?: string }) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-hairline bg-[light-dark(rgb(255_255_255/0.55),rgb(255_255_255/0.04))] px-2.5 py-1 text-caption font-medium text-fg-2"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A small card on the window's glass: a slightly brighter pane. */
export function Pane({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-card border border-hairline bg-[light-dark(rgb(255_255_255/0.6),rgb(255_255_255/0.035))] p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-accent-dot" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
