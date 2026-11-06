import type { Panel } from "@/content/panels";
import { ArrowRightIcon, ExpandIcon } from "@/components/ui/icons";

/**
 * The inside of a collapsed panel: its label, the preview, and a call to
 * action. Rendered both in the panel itself and inside the window while it
 * morphs out of (and back into) that panel, so the two match pixel for pixel.
 */
export function PanelFace({
  panel,
  index,
  children,
}: {
  panel: Panel;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <div className="@container relative z-[3] flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow text-fg-3">
          {String(index + 1).padStart(2, "0")}
          <span className="mx-1.5 opacity-50">/</span>
          {panel.label}
        </span>
        <span
          aria-hidden="true"
          className="panel-expand grid size-9 place-items-center rounded-full bg-fill text-fg-2"
        >
          <ExpandIcon className="size-4" />
        </span>
      </div>

      <div className="preview-body mt-4 flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

      <div className="panel-cta mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-3.5 text-callout font-medium text-fg">
        {panel.cta}
        <ArrowRightIcon className="panel-cta-arrow size-4 text-accent" />
      </div>
    </div>
  );
}
