import Image from "next/image";
import { site } from "@/content/site";
import { about, credentials, education, leadership } from "@/content/about";
import { skillGroups } from "@/content/skills";
import { Block, Chips, Pane } from "./parts";
import { ContactLinks } from "@/components/contact/contact-links";

/** "A little about me": who I am, what I'm into, how I work, and my background. */
export function AboutWindow() {
  return (
    <div>
      <Block label="Introduction">
        <div className="grid gap-7 @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:items-start">
          <div className="max-w-prose">
            <p className="font-serif text-[1.75rem] leading-[1.2] tracking-[-0.01em] text-fg italic @2xl:text-[2rem]">
              Hi, I&rsquo;m {site.firstName}.
            </p>
            <div className="mt-4 grid gap-4 text-lead text-fg-2">
              {about.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <figure className="order-first flex items-center gap-4 @2xl:order-none @2xl:flex-col @2xl:items-end @2xl:text-right">
            <Image
              src={site.headshot}
              alt={`Portrait of ${site.name}`}
              width={256}
              height={256}
              className="size-20 rounded-full object-cover shadow-[0_0_0_4px_var(--inner-highlight),0_12px_28px_-12px_var(--shadow-color)] @2xl:size-32"
            />
            <figcaption>
              <span className="block font-semibold">{site.name}</span>
              <span className="block text-caption text-fg-2">
                {site.role} · {site.location}
              </span>
            </figcaption>
          </figure>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hairline bg-hairline @2xl:grid-cols-4">
          {[
            ["Studying", "B.S. Information Technology"],
            ["Graduating", "May 2027"],
            ["GPA", `${education.gpa} / 4.0`],
            ["Based in", site.location],
          ].map(([label, value]) => (
            <div key={label} className="bg-[light-dark(rgb(255_255_255/0.7),rgb(30_31_35/0.9))] px-4 py-3.5">
              <dt className="eyebrow text-fg-3">{label}</dt>
              <dd className="mt-1 text-callout font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block label="Toolkit">
        <dl className="grid gap-5 @xl:grid-cols-2 @xl:gap-x-10">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt className="font-semibold">{group.title}</dt>
              <dd className="mt-2">
                <Chips items={group.items} />
              </dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block label="How I work">
        <ol className="grid gap-6 @xl:grid-cols-2 @xl:gap-x-10">
          {about.approach.map((item, i) => (
            <li key={item.title} className="flex gap-4">
              <span className="font-mono text-caption font-medium text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h4 className="font-semibold">{item.title}</h4>
                <p className="mt-1 text-callout text-fg-2">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block label="Education">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h4 className="text-title-3 font-semibold">{education.school}</h4>
          <p className="font-mono text-caption text-fg-3">{education.graduation}</p>
        </div>
        <p className="mt-1 text-fg-2">
          {education.degree} · GPA {education.gpa} · {education.location}
        </p>
        <Chips items={education.coursework} label="Relevant coursework" className="mt-4" />
      </Block>

      <Block label="Credentials">
        <ul className="grid gap-3 @xl:grid-cols-2">
          {credentials.map((c) => (
            <li key={c.name}>
              <Pane className="flex h-full items-center gap-4">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2.5l2.2 1.6 2.7-.1.8 2.6 2.2 1.6-.9 2.6.9 2.6-2.2 1.6-.8 2.6-2.7-.1L10 17.5l-2.2-1.6-2.7.1-.8-2.6-2.2-1.6.9-2.6-.9-2.6 2.2-1.6.8-2.6 2.7.1z" />
                    <path d="M7 10l2 2 4-4" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold">{c.name}</span>
                  <span className="block text-caption text-fg-2">{c.issuer}</span>
                </span>
              </Pane>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Leadership">
        <h4 className="font-semibold">
          {leadership.role}, {leadership.org}
        </h4>
        <p className="mt-0.5 font-mono text-caption text-fg-3">{leadership.period}</p>
        <p className="mt-3 max-w-prose text-fg-2">
          I lead USF&rsquo;s Pakistan Student Association. I brought the chapter into a
          partnership with the United Pakistan Student Association for nationwide collaboration,
          and raised {leadership.metric.value} in funding by reaching out to sponsors and
          supporters myself.
        </p>
      </Block>

      <Block label="What I'm into">
        <ul className="grid gap-3 @xl:grid-cols-2">
          {about.interests.map((item) => (
            <li key={item.title}>
              <Pane className="h-full">
                <h4 className="font-semibold">{item.title}</h4>
                <p className="mt-1.5 text-callout text-fg-2">{item.text}</p>
              </Pane>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Say hello">
        <p className="max-w-prose text-fg-2">
          The quickest way to reach me is email. I&rsquo;m also on LinkedIn and GitHub.
        </p>
        <ContactLinks className="mt-5" />
      </Block>
    </div>
  );
}
