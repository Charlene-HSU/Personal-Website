import { ExternalLink } from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { ResponsiveImage } from "@/components/responsive-image";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { computeProjectBadgeStatus, getProjectCoverAsset, projects, site } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { BrandIcon } from "@/lib/icons";
import type { ProjectItem, ProjectStatus } from "@/types/content";

const statusVariantMap: Record<ProjectStatus, BadgeVariant> = {
  active: "green",
  wip: "yellow",
  archived: "red",
};

/** Version B: every project is a self-contained card in a grid, with no detail panel. */
function ProjectCard({
  project,
  isFirstProject,
}: {
  project: ProjectItem;
  isFirstProject: boolean;
}) {
  const { t, tf } = useI18n();
  const coverAsset = getProjectCoverAsset(project.cover);
  const badgeStatus = computeProjectBadgeStatus(project);
  const projectName = t(project.name);

  return (
    <article className="flex w-full flex-col gap-4 rounded-lg border border-rule bg-surface p-5 transition hover:border-green motion-safe:hover:-translate-y-1">
      {coverAsset ? (
        <ResponsiveImage
          image={coverAsset}
          alt={tf(site.ui.sections.projects.coverAltTemplate, { name: projectName })}
          sizes="(min-width: 960px) 460px, 100vw"
          loading={isFirstProject ? "eager" : "lazy"}
          fetchPriority={isFirstProject ? "high" : "auto"}
          className="aspect-video w-full rounded-md border border-rule"
        />
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <h2 className="font-mono text-h2 font-bold text-foreground">{projectName}</h2>
        <Badge variant={statusVariantMap[badgeStatus]}>
          {t(site.ui.sections.projects.statuses[badgeStatus])}
        </Badge>
      </div>

      <p className="font-sans text-body text-gray">{t(project.summary)}</p>

      {project.tags.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="default">
              {tag}
            </Badge>
          ))}
        </div>
      ) : null}

      {project.links.length > 0 ? (
        <div className="mt-auto flex flex-wrap gap-3">
          {project.links.map((link) => {
            const label = link.label
              ? t(link.label)
              : t(site.ui.sections.projects.linkTypes[link.type]);
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: link.type === "demo" ? "primary" : "outline",
                })}
              >
                {link.type === "github" ? <BrandIcon name="github" /> : null}
                <span>{label}</span>
                <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}

export function ProjectsSection() {
  const { t } = useI18n();

  const header = {
    id: "projects",
    comment: t(site.ui.sections.projects.comment),
    title: t(site.ui.sections.projects.title),
  };

  if (projects.items.length === 0) {
    return (
      <SectionShell {...header}>
        <p className="font-mono text-body text-gray">{t(site.ui.sections.projects.empty)}</p>
      </SectionShell>
    );
  }

  return (
    <SectionShell
      {...header}
      headerRight={
        <span className="font-mono text-body text-gray">{site.ui.sections.projects.prompt}</span>
      }
    >
      <div
        role="list"
        aria-label={t(site.ui.sections.projects.listAriaLabel)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {projects.items.map((item, idx) => (
          <div key={item.id} role="listitem" className="flex">
            <ProjectCard project={item} isFirstProject={idx === 0} />
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
