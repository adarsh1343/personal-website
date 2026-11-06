import { roles } from "@/content/experience";
import { credentials, education, leadership } from "@/content/about";
import { Block, Bullets, Chips, Pane } from "./parts";

/** "Where I've made an impact": a timeline of roles, then leadership and education. */
export function ExperienceWindow() {
  return (
    <div>
      {/* The timeline uses the same two columns as the sections below: dates
          where their labels sit, roles where their content sits. */}
      <section className="pt-2 pb-9 @3xl:pb-11">
        <h3 className="sr-only">Timeline</h3>
        <ol>
          {roles.map((role, i) => (
            <li
              key={role.company}
              className="grid gap-x-10 pb-12 pl-8 last:pb-0 @3xl:grid-cols-[10.5rem_minmax(0,1fr)] @3xl:pl-0"
            >
              <div className="mb-2 @3xl:mb-0 @3xl:pt-1.5">
                <p className="font-mono text-caption font-medium text-fg">{role.period}</p>
                {role.dates !== role.period && (
                  <p className="font-mono text-caption text-fg-3">{role.dates}</p>
                )}
              </div>

              <div className="relative min-w-0 @3xl:pl-9">
                {/* The rail down to the next role, and this role's node */}
                {i < roles.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-3 -bottom-14 left-[-1.6875rem] w-px bg-[linear-gradient(var(--accent-dot),var(--hairline))] @3xl:left-[0.3125rem]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={
                    "absolute top-[0.55rem] left-[-2rem] size-[0.6875rem] rounded-full ring-4 ring-[var(--accent-soft)] @3xl:left-0 " +
                    (i === 0 ? "bg-accent-dot" : "border-2 border-accent-dot bg-solid")
                  }
                />

                <h4 className="text-title-2 font-semibold">
                  {role.company}
                  <span className="text-fg-3"> · </span>
                  <span className="font-normal text-fg-2">{role.title}</span>
                </h4>
                <p className="mt-0.5 text-caption text-fg-3">
                  {role.companyFull ? `${role.companyFull} · ` : ""}
                  {role.location}
                </p>

                <div className="mt-4 flex items-baseline gap-3 rounded-2xl bg-accent-soft px-4 py-3">
                  <span className="text-title-1 leading-none font-semibold tracking-[-0.03em] text-accent">
                    {role.metric.value}
                  </span>
                  <span className="text-callout text-fg">{role.metric.label}</span>
                </div>

                <Bullets items={role.highlights} className="mt-5 max-w-prose" />
                <Chips items={role.tools} label="Tools" className="mt-4" />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Block label="Leadership">
        <Pane className="p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h4 className="text-title-3 font-semibold">
              {leadership.role}, {leadership.org}
            </h4>
            <p className="font-mono text-caption text-fg-3">{leadership.period}</p>
          </div>
          <p className="mt-0.5 text-caption text-fg-3">{leadership.location}</p>
          <div className="mt-5 grid gap-6 @2xl:grid-cols-[auto_minmax(0,1fr)] @2xl:items-start">
            <div className="rounded-2xl bg-accent-soft px-4 py-3">
              <p className="text-title-1 leading-none font-semibold tracking-[-0.03em] text-accent">
                {leadership.metric.value}
              </p>
              <p className="mt-1.5 max-w-[12rem] text-caption text-fg">{leadership.metric.label}</p>
            </div>
            <Bullets items={leadership.highlights} />
          </div>
        </Pane>
      </Block>

      <Block label="Education">
        <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h4 className="text-title-3 font-semibold">{education.school}</h4>
            <p className="mt-0.5 text-fg-2">
              {education.degree} · {education.location}
            </p>
          </div>
          <dl className="flex gap-6 @2xl:text-right">
            <div>
              <dt className="eyebrow text-fg-3">Graduation</dt>
              <dd className="mt-1 font-medium">May 2027</dd>
            </div>
            <div>
              <dt className="eyebrow text-fg-3">GPA</dt>
              <dd className="mt-1 font-medium">{education.gpa} / 4.0</dd>
            </div>
          </dl>
        </div>
        <h5 className="mt-6 text-caption font-semibold text-fg-2">Relevant coursework</h5>
        <Chips items={education.coursework} className="mt-2" />
        <h5 className="mt-6 text-caption font-semibold text-fg-2">Certifications</h5>
        <ul className="mt-2 grid gap-1.5">
          {credentials.map((c) => (
            <li key={c.name} className="text-callout">
              <span className="font-medium">{c.name}</span>
              <span className="text-fg-3"> · {c.issuer}</span>
            </li>
          ))}
        </ul>
      </Block>
    </div>
  );
}
