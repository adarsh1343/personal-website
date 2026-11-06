import { site } from "@/content/site";
import { panels } from "@/content/panels";
import { HomeLink } from "@/components/layout/home-link";
import { MobileBar } from "@/components/layout/mobile-bar";
import { PanelStage } from "@/components/stage/panel-stage";
import { AboutPreview, ExperiencePreview, ProjectsPreview } from "@/components/stage/previews";
import { AboutWindow } from "@/components/windows/about-window";
import { ProjectsWindow } from "@/components/windows/projects-window";
import { ExperienceWindow } from "@/components/windows/experience-window";
import { ContactDock } from "@/components/contact/contact-dock";
import { ContactSection, CredentialsSection, ToolkitSection } from "@/components/sections/more-sections";
import { ArrowDownIcon } from "@/components/ui/icons";

const previews = {
  about: <AboutPreview />,
  projects: <ProjectsPreview />,
  experience: <ExperiencePreview />,
};

const windows = {
  about: <AboutWindow />,
  projects: <ProjectsWindow />,
  experience: <ExperienceWindow />,
};

export default function Home() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-page items-center justify-between gap-2 px-4 sm:gap-4 pt-4 sm:px-6 sm:pt-6 lg:px-10">
        <HomeLink />
        <ContactDock />
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        {/* The opening view: an introduction, the three windows, and a way to get in touch. */}
        <section
          aria-labelledby="intro-heading"
          className="mx-auto flex w-full max-w-page flex-col px-4 pt-8 pb-8 lg:min-h-[calc(100svh-4.75rem)] sm:px-6 lg:px-10 lg:pt-[clamp(1.25rem,4svh,3rem)]"
        >
          <div className="rise mx-auto max-w-3xl text-center" style={{ "--i": -1 } as React.CSSProperties}>
            <h1 id="intro-heading" className="text-title-1 font-semibold">
              <span className="font-serif text-[1.18em] font-normal tracking-[-0.01em] italic">{site.name}</span>
              <span className="text-fg-3">,</span> software developer
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-lead text-fg-2">
              IT student at USF, building cloud infrastructure, data pipelines and automation.
            </p>
            <p className="mt-3 font-mono text-caption text-fg-3">
              <span className="[@media(hover:hover)]:hidden">Tap a window to open it</span>
              <span className="hidden [@media(hover:hover)]:inline">
                Hover a window to preview it · click to open
              </span>
              <span className="hidden sm:inline"> · {site.location}</span>
            </p>
          </div>

          <div className="mt-10 flex flex-col md:mt-14 lg:mt-[clamp(1.5rem,4svh,3rem)] lg:flex-1 lg:justify-center">
            <PanelStage previews={previews} windows={windows} />
          </div>

          <div className="mt-14 flex justify-center md:mt-[clamp(2.75rem,5svh,4rem)]">
            <a
              href="#toolkit"
              className="pressable inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-caption text-fg-2 hover:bg-fill hover:text-fg"
            >
              Toolkit, credentials &amp; contact
              <ArrowDownIcon className="size-3.5" />
            </a>
          </div>
        </section>

        {/* Without JavaScript the panels link here, so every window's content is still reachable. */}
        <div className="nojs-content mx-auto w-full max-w-page px-4 sm:px-6 lg:px-10">
          {panels.map((panel) => (
            <section
              key={panel.id}
              id={panel.id}
              aria-labelledby={`${panel.id}-page-heading`}
              className="hued glass lit-edge @container mb-6 rounded-[2rem] p-6 sm:p-10"
              style={{ "--hue": panel.hue } as React.CSSProperties}
            >
              <h2 id={`${panel.id}-page-heading`} className="text-title-1 font-semibold">
                {panel.heading}
              </h2>
              <p className="mt-1 mb-6 text-fg-2">{panel.subtitle}</p>
              {panel.id === "about" && <AboutWindow />}
              {panel.id === "projects" && <ProjectsWindow idPrefix="page-" />}
              {panel.id === "experience" && <ExperienceWindow />}
            </section>
          ))}
        </div>

        <div className="mx-auto grid w-full max-w-page gap-6 px-4 pb-28 sm:px-6 md:pb-10 lg:px-10 [&>*]:min-w-0">
          <ToolkitSection />
          <CredentialsSection />
          <ContactSection />
          <footer className="flex flex-wrap items-center justify-between gap-3 px-2 pt-2 text-caption text-fg-3">
            <p>
              © {site.name} · {site.location}
            </p>
            <a href="#main" className="hover:text-fg">
              Back to top ↑
            </a>
          </footer>
        </div>
      </main>

      <MobileBar />
    </>
  );
}
