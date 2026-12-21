import { useEffect, useRef, useState } from "react";
import type { EcosystemProject } from "@/data/ecosystem";

type ProjectCardProps = {
  project: EcosystemProject;
  index: number;
};

function CopyButton({ text, name }: { text: string; name: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard access can be denied by the browser; leave the button unchanged.
      return;
    }

    setCopied(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${name}` : `Copy ${name}`}
      className="absolute top-2 right-2 inline-flex rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3.5"
      >
        {copied ? (
          <path d="M20 6 9 17l-5-5" />
        ) : (
          <>
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </>
        )}
      </svg>
    </button>
  );
}

function LinkIcon({ label }: { label: string }) {
  if (label === "Catalog") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4">
      <path
        fill="currentColor"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
      />
    </svg>
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const headingId = `project-${project.id}-title`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-labelledby={headingId}
      className="relative h-full overflow-hidden rounded-lg border border-border bg-card p-6 text-card-foreground"
    >
      <div className="flex h-full flex-col motion-safe:transition-opacity motion-safe:duration-200 [ul:has(article:hover)>li:not(:hover)_&]:opacity-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2
            id={headingId}
            className="font-mono text-base font-semibold sm:text-lg"
          >
            {project.name}
          </h2>
          <ul className="ml-auto flex shrink-0 gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-sm p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <LinkIcon label={link.label} />
                  <span className="sr-only">
                    {link.label} for {project.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>

        {project.snippet ? (
          <div className="relative mt-4">
            <pre className="overflow-x-auto rounded-md bg-muted py-2 pr-10 pl-3 font-mono text-xs text-foreground">
              <code>{project.snippet}</code>
            </pre>
            <CopyButton text={project.snippet} name={project.name} />
          </div>
        ) : null}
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
