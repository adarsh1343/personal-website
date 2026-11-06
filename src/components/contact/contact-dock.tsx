import { site } from "@/content/site";
import { DocumentIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import { ExternalLink } from "@/components/windows/parts";
import { CopyEmail } from "./copy-email";

const item =
  "pressable inline-flex h-10 min-w-9 items-center justify-center gap-2 rounded-full px-2 text-callout font-medium text-fg hover:bg-fill sm:min-w-10 sm:px-2.5 lg:px-3.5";

/**
 * A small floating dock in the top corner, so getting in touch is always one
 * click away. Labels collapse to icons on narrow screens (names stay for
 * screen readers).
 */
export function ContactDock() {
  return (
    <div data-trail-mask="" className="glass lit-edge inline-flex items-center gap-0.5 rounded-full p-1">
      <a href={`mailto:${site.email}`} className={item}>
        <MailIcon className="size-[1.125rem] text-fg-2" />
        <span className="sr-only lg:not-sr-only">Email</span>
        <span className="sr-only">{site.email}</span>
      </a>
      <span className="hidden lg:contents">
        <CopyEmail email={site.email} className="h-10 bg-transparent px-3.5 hover:bg-fill" />
      </span>
      <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-hairline lg:block" />
      <ExternalLink href={site.links.linkedin} className={item}>
        <LinkedInIcon className="size-4 text-fg-2" />
        <span className="sr-only lg:not-sr-only">LinkedIn</span>
      </ExternalLink>
      <ExternalLink href={site.links.github} className={item}>
        <GitHubIcon className="size-4 text-fg-2" />
        <span className="sr-only lg:not-sr-only">GitHub</span>
      </ExternalLink>
      {site.resume && (
        <ExternalLink href={site.resume} className={item}>
          <DocumentIcon className="size-[1.125rem] text-fg-2" />
          <span className="sr-only sm:not-sr-only">Résumé</span>
        </ExternalLink>
      )}
    </div>
  );
}
