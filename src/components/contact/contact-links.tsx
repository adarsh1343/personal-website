import { site } from "@/content/site";
import { DocumentIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import { ExternalLink } from "@/components/windows/parts";
import { cn } from "@/lib/cn";
import { CopyEmail } from "./copy-email";

const pill =
  "pressable inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-callout font-medium";

/** Email (open or copy), LinkedIn and GitHub. Used in the windows and the contact section. */
export function ContactLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      <a href={`mailto:${site.email}`} className={cn(pill, "bg-fg text-[var(--solid)] hover:opacity-90")}>
        <MailIcon className="size-[1.125rem]" />
        Email me
      </a>
      <CopyEmail email={site.email} />
      <ExternalLink href={site.links.linkedin} className={cn(pill, "bg-fill text-fg hover:bg-fill-hover")}>
        <LinkedInIcon className="size-4" />
        LinkedIn
      </ExternalLink>
      <ExternalLink href={site.links.github} className={cn(pill, "bg-fill text-fg hover:bg-fill-hover")}>
        <GitHubIcon className="size-4" />
        GitHub
      </ExternalLink>
      {site.resume && (
        <ExternalLink href={site.resume} className={cn(pill, "bg-fill text-fg hover:bg-fill-hover")}>
          <DocumentIcon className="size-[1.125rem]" />
          Résumé (PDF)
        </ExternalLink>
      )}
    </div>
  );
}
