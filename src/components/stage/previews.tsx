import Image from "next/image";
import { site } from "@/content/site";
import { education } from "@/content/about";
import { roles } from "@/content/experience";
import { projects } from "@/content/projects";

/*
 * What each panel shows while collapsed. Previews adapt to the panel's own
 * width with container queries, so they hold up at every panel size.
 */

export function AboutPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3.5">
        <Image
          src={site.headshot}
          alt=""
          width={128}
          height={128}
          priority
          className="size-14 shrink-0 rounded-full object-cover shadow-[0_0_0_3px_var(--inner-highlight),0_6px_16px_-6px_var(--shadow-color)] @xs:size-16"
        />
        <div className="min-w-0">
          <p className="text-title-3 font-semibold">{site.name}</p>
          <p className="text-caption text-fg-2">Software developer · IT at USF</p>
        </div>
      </div>

      <p className="hide-tiny mt-4 line-clamp-3 text-callout text-fg-2">
        I build the practical kind of software: pipelines that run on their own, infrastructure
        you can rebuild from a file, and automation that hands a team its time back.
      </p>

      <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2.5 pt-4">
        <Fact label="Studying" value="B.S. IT" />
        <Fact label="Graduating" value="May 2027" />
        <Fact label="GPA" value={education.gpa} className="hide-short" />
        <Fact label="Certified" value="AWS Cloud" className="hide-short" />
      </dl>
    </div>
  );
}

function Fact({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={"min-w-0 " + (className ?? "")}>
      <dt className="eyebrow text-fg-3">{label}</dt>
      <dd className="mt-0.5 truncate text-callout font-medium">{value}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------------- */

const PIPELINE = ["S3", "Glue", "RDS", "Streamlit"];

export function ProjectsPreview() {
  const pulse = projects.find((p) => p.slug === "market-pulse")!;
  const others = projects.filter((p) => p !== pulse);
  return (
    <div className="flex h-full flex-col">
      <div className="hide-tiny mb-4 rounded-2xl border border-hairline bg-[light-dark(rgb(255_255_255/0.5),rgb(255_255_255/0.04))] p-3.5">
        <MiniPipeline />
        <Sparkline className="mt-3 h-12 w-full @xs:h-14" />
      </div>

      <p className="text-title-3 font-semibold">{pulse.title}</p>
      <p className="mt-1 line-clamp-2 text-callout text-fg-2">
        4M+ Bitcoin data points, with market shocks flagged by an Isolation Forest.
      </p>

      <div className="hide-short mt-auto flex items-baseline gap-2 pt-4 text-caption text-fg-2">
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent-dot" />
        <span className="line-clamp-2">
          Also:{" "}
          {others.map((p, i) => (
            <span key={p.slug}>
              {i > 0 && " and "}
              <span className="font-medium text-fg">{p.title}</span>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

/** Four services joined by a line; a packet runs along it while the panel is previewed. */
function MiniPipeline() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-between">
      <span className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-[linear-gradient(90deg,var(--hairline),var(--accent-dot),var(--hairline))]" />
      <span className="pipeline-packet absolute top-1/2 left-3 size-1.5 -translate-y-1/2 rounded-full bg-accent-dot shadow-[0_0_8px_var(--accent-dot)]" />
      {PIPELINE.map((node) => (
        <span
          key={node}
          className="relative rounded-full border border-hairline bg-solid px-2 py-0.5 font-mono text-[0.625rem] font-medium tracking-wide text-fg-2 @xs:px-2.5 @xs:text-micro"
        >
          {node}
        </span>
      ))}
    </div>
  );
}

/*
 * An illustrative price line with a few points ringed as anomalies. Seeded,
 * so it's identical on the server and the client. Not real data.
 */
const SPARK = (() => {
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const n = 64;
  const spikes = new Map([
    [19, -15],
    [41, 17],
    [53, -11],
  ]);
  let v = 50;
  const ys = Array.from({ length: n }, (_, i) => {
    v += (rand() - 0.48) * 6 + (spikes.get(i) ?? 0);
    v += (52 - v) * 0.06;
    return v;
  });
  const min = Math.min(...ys);
  const max = Math.max(...ys);
  const pts = ys.map((y, i) => ({
    x: (i / (n - 1)) * 300,
    y: 6 + (1 - (y - min) / (max - min)) * 52,
  }));
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  return {
    line,
    area: `${line} L300 64 L0 64 Z`,
    anomalies: [...spikes.keys()].map((i) => pts[i]),
  };
})();

function Sparkline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path d={SPARK.area} style={{ fill: "var(--accent-dot)", fillOpacity: 0.13 }} />
      <path
        d={SPARK.line}
        vectorEffect="non-scaling-stroke"
        style={{ fill: "none", stroke: "var(--accent)", strokeWidth: 1.5, strokeLinejoin: "round" }}
      />
      {SPARK.anomalies.map((p) => (
        <ellipse
          key={p.x}
          cx={p.x}
          cy={p.y}
          rx="6"
          ry="6"
          vectorEffect="non-scaling-stroke"
          style={{ fill: "none", stroke: "var(--anomaly)", strokeWidth: 1.5 }}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------------- */

export function ExperiencePreview() {
  const [dtcc] = roles;
  return (
    <div className="flex h-full flex-col">
      <div className="hide-tiny mb-5 flex items-end gap-3">
        <span className="font-sans text-[2.75rem] leading-none font-semibold tracking-[-0.04em] text-accent @xs:text-[3.25rem]">
          {dtcc.metric.value}
        </span>
        <span className="pb-1 text-caption text-fg-2">
          less compute for disaster-recovery automation at {dtcc.company}
        </span>
      </div>

      <ol className="relative grid gap-3 pl-5 before:absolute before:top-2 before:bottom-2 before:left-[0.21875rem] before:w-px before:bg-[linear-gradient(var(--accent-dot),var(--hairline))]">
        {roles.map((role, i) => (
          <li key={role.company} className="relative min-w-0">
            <span
              aria-hidden="true"
              className={
                "absolute top-[0.45rem] -left-5 size-[0.4375rem] rounded-full " +
                (i === 0 ? "bg-accent-dot" : "border border-accent-dot bg-solid")
              }
            />
            <span className="flex flex-col @xs:flex-row @xs:items-baseline @xs:justify-between @xs:gap-3">
              <span className="truncate text-callout font-semibold">{role.company}</span>
              <span className="shrink-0 font-mono text-[0.6875rem] text-fg-3">{role.period}</span>
            </span>
            <span className="hide-short hidden truncate text-caption text-fg-2 @xs:block">{role.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
