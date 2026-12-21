import { Copy, CopyCheck, Github, Globe } from "@raulmoracode/icons";
import { useEffect, useRef, useState } from "react";
import type { EcosystemProject } from "@/data/ecosystem";

type ProjectCardProps = {
  project: EcosystemProject;
};

function CopyButton({ text, name }: { text: string; name: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);
  const isMultiline = text.includes("\n");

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
      className={`pointer-events-none absolute right-2 inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground opacity-0 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-[color,opacity] [ul[data-layout=accordion]:has(article:hover)>li:hover_&]:pointer-events-auto [ul[data-layout=accordion]:has(article:hover)>li:hover_&]:opacity-100 [ul[data-layout=grid]_&]:pointer-events-auto [ul[data-layout=grid]_&]:opacity-100 ${
        isMultiline ? "top-2" : "top-1/2 -translate-y-1/2"
      }`}
    >
      <span className="inline-flex">
        {copied ? <CopyCheck size={16} /> : <Copy size={16} />}
      </span>
    </button>
  );
}

function CodeBlock({
  code,
  caption,
  name,
}: {
  code: string;
  caption: string;
  name: string;
}) {
  return (
    <div className="mt-4">
      <p className="mb-1 font-mono text-[11px] text-muted-foreground">
        {caption}
      </p>
      <div className="relative">
        <pre className="overflow-x-auto rounded-md bg-muted py-2 pr-10 pl-3 font-mono text-xs text-foreground">
          <code>{code}</code>
        </pre>
        <CopyButton text={code} name={name} />
      </div>
    </div>
  );
}

function LinkIcon({ label }: { label: string }) {
  return label === "Catalog" ? <Globe size={16} /> : <Github size={16} />;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const headingId = `project-${project.id}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className="relative h-full overflow-hidden rounded-lg border border-border bg-card p-6 text-card-foreground"
    >
      <div className="flex h-full flex-col motion-safe:transition-opacity motion-safe:duration-200 [ul[data-layout=accordion]:has(article:hover)>li:not(:hover)_&]:opacity-0">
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

        {project.blocks?.map((block) => (
          <CodeBlock
            key={`${project.id}-${block.label}`}
            code={block.code}
            caption={block.label}
            name={`${project.name} ${block.label}`}
          />
        ))}
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs font-semibold tracking-widest whitespace-nowrap uppercase opacity-0 [writing-mode:vertical-rl] motion-safe:transition-opacity motion-safe:duration-200 [ul[data-layout=accordion]:has(article:hover)>li:not(:hover)_&]:opacity-100"
      >
        {project.name}
      </p>
    </article>
  );
}
