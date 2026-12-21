import type { EcosystemProject } from "@/data/ecosystem";

type ProjectCardProps = {
  project: EcosystemProject;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const headingId = `project-${project.id}-title`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-labelledby={headingId}
      className="relative h-full overflow-hidden rounded-lg border border-border bg-card p-6 text-card-foreground"
    >
      <div className="flex h-full flex-col motion-safe:transition-opacity motion-safe:duration-200 [ul:has(article:hover)>li:not(:hover)_&]:opacity-0">
        <p className="font-mono text-xs text-muted-foreground">
          {number} · {project.category}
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
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs font-semibold tracking-widest whitespace-nowrap uppercase opacity-0 [writing-mode:vertical-rl] motion-safe:transition-opacity motion-safe:duration-200 [ul:has(article:hover)>li:not(:hover)_&]:opacity-100"
      >
        {number} · {project.name}
      </p>
    </article>
  );
}
