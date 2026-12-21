import type { EcosystemProject } from "@/data/ecosystem";

type ProjectCardProps = {
  project: EcosystemProject;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const headingId = `project-${project.id}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className="relative flex h-full flex-col rounded-lg border border-border bg-card p-6 text-card-foreground transition-transform duration-200 ease-out motion-safe:[ul:has(article:hover)_article:not(:hover)&]:scale-95 motion-reduce:transition-none"
    >
      <p className="font-mono text-xs text-muted-foreground">
        {String(index + 1).padStart(2, "0")} · {project.category}
      </p>
      <h2
        id={headingId}
        className="mt-1 font-mono text-base font-semibold sm:text-lg"
      >
        {project.name}
      </h2>

      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        {project.description}
      </p>

      {project.snippet ? (
        <pre className="mt-4 overflow-x-auto rounded-md bg-muted px-3 py-2 font-mono text-xs text-foreground">
          <code>{project.snippet}</code>
        </pre>
      ) : null}

      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        {project.facts.join(" · ")}
      </p>

      <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm">
        {project.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {link.label} <span className="sr-only">for {project.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
