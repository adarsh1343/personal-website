import { site } from "@/content/site";
import { credentials, education, leadership } from "@/content/about";
import { skillGroups } from "@/content/skills";
import { panels } from "@/content/panels";
import { ContactLinks } from "@/components/contact/contact-links";

/*
 * Below the three panels: the toolkit, credentials, and contact, in the same
 * glass as the panels so the whole page reads as one environment.
 */

function Surface({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-trail-mask=""
      className={"glass lit-edge scroll-mt-6 rounded-[2rem] p-6 sm:p-10 " + (className ?? "")}
    >
      {children}
    </section>
  );
}

export function ToolkitSection() {
  return (
    <Surface id="toolkit" labelledBy="toolkit-heading" className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
      <div>
        <p className="eyebrow text-fg-3">Toolkit</p>
        <h2 id="toolkit-heading" className="mt-2 text-title-1 font-semibold">
          What I reach for
        </h2>
        <p className="mt-3 text-fg-2">
          Grouped by the job each tool does, with where I&rsquo;ve put it to work.
        </p>
      </div>
      <dl className="divide-y divide-[var(--hairline)]">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-x-8 gap-y-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[12rem_minmax(0,1fr)]">
            <dt className="font-semibold">{group.title}</dt>
            <dd>
              <p className="text-fg-2">
                {group.items.map((item, i) => (
                  <span key={item}>
                    {/* Real spaces around the dot, so the list can wrap between items. */}
                    {i > 0 && (
                      <>
                        {" "}
                        <span aria-hidden="true" className="text-fg-3">·</span>{" "}
                      </>
                    )}
                    <span className="whitespace-nowrap">{item}</span>
                  </span>
                ))}
              </p>
              {group.usedIn && (
                <p className="mt-1 font-mono text-[0.75rem] text-fg-3">Used at: {group.usedIn}</p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Surface>
  );
}

export function CredentialsSection() {
  const hue = (id: string) => panels.find((p) => p.id === id)!.hue;
  const cards = [
    {
      eyebrow: "Education",
      title: education.school,
      body: `${education.degree} · GPA ${education.gpa}`,
      meta: education.graduation,
      hue: hue("about"),
    },
    ...credentials.map((c) => ({
      eyebrow: "Certification",
      title: c.name,
      body: c.issuer,
      meta: "",
      hue: hue("projects"),
    })),
    {
      eyebrow: "Leadership",
      title: `${leadership.role}, ${leadership.short}`,
      body: `Raised ${leadership.metric.value} and partnered nationally with the United Pakistan Student Association`,
      meta: leadership.period,
      hue: hue("experience"),
    },
  ];

  return (
    <section aria-labelledby="credentials-heading" id="credentials" className="scroll-mt-6">
      <h2 id="credentials-heading" className="sr-only">
        Education and credentials
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <li
            key={card.title}
            data-trail-mask=""
            className="hued glass lit-edge flex flex-col rounded-[1.5rem] bg-[radial-gradient(120%_80%_at_0%_0%,var(--tint),transparent_60%)] p-6"
            style={{ "--hue": card.hue } as React.CSSProperties}
          >
            <p className="eyebrow flex items-center gap-2 text-fg-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-dot" />
              {card.eyebrow}
            </p>
            <h3 className="mt-3 font-semibold">{card.title}</h3>
            <p className="mt-1 text-callout text-fg-2">{card.body}</p>
            {card.meta && <p className="mt-auto pt-4 font-mono text-caption text-fg-3">{card.meta}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContactSection() {
  return (
    <Surface id="contact" labelledBy="contact-heading" className="text-center">
      <p className="eyebrow text-fg-3">Contact</p>
      <h2 id="contact-heading" className="mt-2 text-title-1 font-semibold">
        Let&rsquo;s talk.
      </h2>
      <p className="mx-auto mt-3 max-w-prose text-lead text-fg-2">
        The quickest way to reach me is email at{" "}
        <a href={`mailto:${site.email}`} className="font-medium break-all text-fg underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-current">
          {site.email}
        </a>
        . I&rsquo;m also on LinkedIn and GitHub.
      </p>
      <ContactLinks className="mt-7 justify-center" />
    </Surface>
  );
}
