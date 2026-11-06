/*
 * The three windows on the landing page, in display order.
 * `hue` (an OKLCH hue angle) tints the panel's glass, its accents, and the
 * light it casts on the floor, so each window keeps its identity when open.
 */

export const panels = [
  {
    id: "about",
    label: "About",
    heading: "A little about me",
    subtitle: "The person behind the code",
    cta: "Read more about me",
    hue: 52,
  },
  {
    id: "projects",
    label: "Projects",
    heading: "Things I’ve built",
    subtitle: "From data pipelines to cloud infrastructure",
    cta: "Explore three case studies",
    hue: 252,
  },
  {
    id: "experience",
    label: "Experience",
    heading: "Where I’ve made an impact",
    subtitle: "Experience, collaboration, and execution",
    cta: "See the full timeline",
    hue: 168,
  },
] as const;

export type Panel = (typeof panels)[number];
export type PanelId = Panel["id"];

export const panelIds = panels.map((p) => p.id) as PanelId[];

export function isPanelId(value: string): value is PanelId {
  return (panelIds as string[]).includes(value);
}
