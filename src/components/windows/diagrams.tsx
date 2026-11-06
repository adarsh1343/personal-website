import { Fragment } from "react";
import { cn } from "@/lib/cn";

/*
 * Architecture diagrams for the case studies, built from HTML rather than
 * images so they stay sharp, readable at any width (horizontal when there's
 * room, vertical on phones) and readable by screen readers as ordered steps.
 * Every node maps to something in the project's code or résumé entry.
 */

type Step = { title: string; detail: string; note?: string; chips?: string[] };

/** Rendered as a hidden list item, so the list stays valid and screen readers count only the steps. */
function Arrow({ label }: { label?: string }) {
  return (
    <li
      aria-hidden="true"
      className="flex shrink-0 flex-col items-center justify-center gap-1 py-1 text-fg-3 @4xl:w-[4.5rem] @4xl:py-0"
    >
      <svg viewBox="0 0 24 24" className="size-4 rotate-90 @4xl:rotate-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h17M15 6.5l5.5 5.5-5.5 5.5" />
      </svg>
      {label && (
        <span className="max-w-[4.25rem] text-center font-mono text-[0.625rem] leading-tight tracking-wide">
          {label}
        </span>
      )}
    </li>
  );
}

function Node({ step, className }: { step: Step; className?: string }) {
  return (
    <div
      className={cn(
        "min-w-0 flex-1 rounded-xl border border-hairline bg-[light-dark(rgb(255_255_255/0.85),rgb(255_255_255/0.05))] px-3.5 py-3 shadow-[0_1px_2px_var(--shadow-soft)]",
        className,
      )}
    >
      <p className="text-callout leading-snug font-semibold">{step.title}</p>
      <p className="mt-0.5 text-caption text-fg-2">{step.detail}</p>
      {step.chips && (
        <ul className="mt-2 flex flex-wrap gap-1">
          {step.chips.map((c) => (
            <li key={c} className="rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-[0.6875rem] text-accent">
              {c}
            </li>
          ))}
        </ul>
      )}
      {step.note && <p className="mt-2 border-t border-hairline pt-2 text-caption text-fg-3">{step.note}</p>}
    </div>
  );
}

/** Steps in a row, joined by labeled arrows. */
function Flow({ steps, arrows, label }: { steps: Step[]; arrows: string[]; label: string }) {
  return (
    <ol aria-label={label} className="flex flex-col items-stretch @4xl:flex-row">
      {steps.map((step, i) => (
        <Fragment key={step.title}>
          {i > 0 && <Arrow label={arrows[i - 1]} />}
          <li className="flex min-w-0 flex-1">
            <Node step={step} />
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-card border border-hairline bg-[light-dark(rgb(240_241_243/0.7),rgb(0_0_0/0.18))] p-4 sm:p-5">
      <figcaption className="eyebrow mb-4 flex items-center gap-2 text-fg-3">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-dot" />
        {caption}
      </figcaption>
      {children}
    </figure>
  );
}

export function MarketPulseDiagram() {
  return (
    <Figure caption="Architecture · data flow">
      <Flow
        label="Market Pulse pipeline, in order"
        arrows={["ingest", "store", "analyze", "serve"]}
        steps={[
          { title: "Amazon S3", detail: "Historical Bitcoin market data" },
          { title: "AWS Glue", detail: "Ingests and processes 4M+ rows" },
          { title: "Amazon RDS", detail: "PostgreSQL, raw OHLC table" },
          {
            title: "Glue analysis job",
            detail: "pandas + scikit-learn",
            chips: ["volatility_by_day", "detected_anomalies"],
            note: "Writes result tables back to RDS",
          },
          {
            title: "Streamlit",
            detail: "Plotly dashboard",
            note: "Reads RDS over SSL; falls back to sample data",
          },
        ]}
      />
    </Figure>
  );
}

export function UrlShortenerDiagram() {
  return (
    <Figure caption="Architecture · delivery and infrastructure">
      <Flow
        label="Delivery pipeline, in order"
        arrows={["triggers", "docker push", "SSH deploy"]}
        steps={[
          { title: "git push", detail: "To the main branch" },
          {
            title: "GitHub Actions",
            detail: "Builds the Docker image",
            note: "SSH key and tokens in Actions Secrets",
          },
          { title: "Docker Hub", detail: "Image registry" },
          { title: "Amazon EC2", detail: "Pulls the image, replaces containers" },
        ]}
      />

      {/* What Terraform provisions, drawn as nested boundaries. */}
      <div className="mt-5 rounded-xl border border-dashed border-[color-mix(in_oklab,var(--accent)_45%,transparent)] p-3 sm:p-4">
        <p className="font-mono text-[0.6875rem] font-medium tracking-wide text-accent">
          AWS · provisioned by Terraform
        </p>
        <div className="mt-3 rounded-lg border border-hairline bg-[light-dark(rgb(255_255_255/0.45),rgb(255_255_255/0.02))] p-3">
          <p className="text-caption font-semibold">Custom VPC</p>
          <p className="text-caption text-fg-2">Public subnet · internet gateway · route tables</p>
          <div className="mt-3 rounded-lg border border-hairline p-3">
            <p className="text-caption font-semibold">Security group</p>
            <p className="text-caption text-fg-2">Only the traffic the app needs gets in</p>
            <div className="mt-3 rounded-lg border border-hairline bg-[light-dark(rgb(255_255_255/0.7),rgb(255_255_255/0.04))] p-3">
              <p className="text-caption font-semibold">EC2 instance · t2.micro</p>
              <ul aria-label="Containers on the instance" className="mt-2 flex flex-wrap items-center gap-2">
                <li className="rounded-md bg-accent-soft px-2 py-1 font-mono text-[0.6875rem] text-accent">
                  app · Node.js + Express
                </li>
                <li aria-hidden="true" className="text-fg-3">
                  ⇄
                </li>
                <li className="rounded-md bg-accent-soft px-2 py-1 font-mono text-[0.6875rem] text-accent">
                  db · PostgreSQL
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  );
}

export function WardgoDiagram() {
  return (
    <Figure caption="Architecture · on the phone">
      <Flow
        label="Wardgo, from photo to outfit"
        arrows={["save", "load", "suggest"]}
        steps={[
          { title: "Your clothes", detail: "Camera or photo library; resized and kept on the device" },
          {
            title: "SQLite",
            detail: "Items, outfits, albums, wear history",
            note: "Foreign keys on; versioned migrations",
          },
          {
            title: "Recommendation engine",
            detail: "Plain TypeScript, no AI service",
            chips: ["weather", "occasion", "color harmony", "wear history"],
          },
          { title: "Today\u2019s outfit", detail: "Locks, regenerate, undo, and a reason for each pick" },
        ]}
      />
      <p className="mt-4 rounded-xl border border-dashed border-[color-mix(in_oklab,var(--accent)_45%,transparent)] px-3.5 py-3 text-caption text-fg-2">
        <span className="font-mono text-[0.6875rem] font-medium tracking-wide text-accent">Only network call · </span>
        a location rounded to about 1 km goes to Open-Meteo for the forecast, and only if weather is
        turned on. Photos and wardrobe data never leave the phone.
      </p>
    </Figure>
  );
}
