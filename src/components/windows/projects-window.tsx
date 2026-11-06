import { projects, type CaseStudy } from "@/content/projects";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/ui/icons";
import { Block, Bullets, Chips, ExternalLink, Pane } from "./parts";
import { MarketPulseDiagram, UrlShortenerDiagram, WardgoDiagram } from "./diagrams";
import { ProjectIndex } from "./project-index";

const diagrams: Record<CaseStudy["slug"], React.ReactNode> = {
  wardgo: <WardgoDiagram />,
  "market-pulse": <MarketPulseDiagram />,
  "url-shortener": <UrlShortenerDiagram />,
};

/**
 * "Things I've built": a project explorer with a full case study per project.
 * `idPrefix` keeps anchor targets unique when this also renders as the no-JS page.
 */
export function ProjectsWindow({ idPrefix = "" }: { idPrefix?: string }) {
  const items = projects.map((p, i) => ({
    id: `${idPrefix}case-${p.slug}`,
    number: String(i + 1).padStart(2, "0"),
    title: p.title,
    short: p.title.replace(/ Service$/, ""),
    kicker: p.kicker,
  }));

  return (
    <div>
      <ProjectIndex items={items} />
      {projects.map((p, i) => (
        <CaseStudyView key={p.slug} project={p} id={items[i].id} number={items[i].number} />
      ))}
    </div>
  );
}

function CaseStudyView({ project: p, id, number }: { project: CaseStudy; id: string; number: string }) {
  const headingId = `${id}-title`;
  return (
    <article
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-t border-hairline pt-10 pb-6 first-of-type:border-t-0 first-of-type:pt-6"
    >
      <header className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_auto] @3xl:items-end">
        <div className="max-w-prose">
          <p className="eyebrow text-fg-3">
            Case study {number} · {p.period}
          </p>
          <h3 id={headingId} className="mt-2 text-title-1 font-semibold">
            {p.title}
            <span className="block font-serif text-[0.8em] font-normal tracking-normal text-fg-2 italic">
              {p.kicker}
            </span>
          </h3>
          <p className="mt-4 text-lead text-fg-2">{p.summary}</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {p.links.map((link) => (
            <li key={link.href}>
              <ExternalLink
                href={link.href}
                className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-fg px-4 text-callout font-medium text-[var(--solid)] hover:opacity-90"
              >
                <GitHubIcon className="size-4" />
                {link.label}
                <ArrowUpRightIcon className="size-4 opacity-70" />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </header>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-card border border-hairline bg-hairline @xl:grid-cols-3">
        {p.stats.map((s) => (
          <div key={s.label} className="flex flex-row-reverse items-baseline justify-end gap-3 bg-[light-dark(rgb(255_255_255/0.7),rgb(30_31_35/0.9))] px-5 py-4 @xl:flex-col-reverse @xl:items-start @xl:justify-start @xl:gap-1">
            {/* dt before dd in the markup; shown number-first */}
            <dt className="text-caption text-fg-2">{s.label}</dt>
            <dd className="text-title-1 font-semibold tracking-[-0.03em] text-accent">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">{diagrams[p.slug]}</div>

      <div className="mt-4">
        <Block label="The problem" level={4}>
          <p className="max-w-prose text-fg-2">{p.problem}</p>
        </Block>

        <Block label="What I built" level={4}>
          <Bullets items={p.built} className="max-w-prose" />
        </Block>

        <Block label="How it works" level={4}>
          <ul className="grid gap-3 @2xl:grid-cols-2">
            {p.approach.map((a) => (
              <li key={a.title}>
                <Pane className="h-full">
                  <h5 className="font-semibold">{a.title}</h5>
                  <p className="mt-1.5 text-callout text-fg-2">{a.text}</p>
                </Pane>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Stack" level={4}>
          <dl className="grid gap-4 @xl:grid-cols-3">
            {p.stack.map((g) => (
              <div key={g.group}>
                <dt className="text-caption font-semibold text-fg-2">{g.group}</dt>
                <dd className="mt-2">
                  <Chips items={g.items} />
                </dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block label="Outcomes" level={4}>
          <ul className="grid max-w-prose gap-2.5">
            {p.outcomes.map((o) => (
              <li key={o} className="flex gap-3">
                <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-[0.2em] size-[1.125rem] shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                </svg>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </article>
  );
}
