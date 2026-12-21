export type EcosystemProject = {
  id: string;
  name: string;
  category: string;
  description: string;
  facts: string[];
  snippet?: string;
  links: { label: string; href: string }[];
};

export const ecosystemProjects: EcosystemProject[] = [
  {
    id: "plugins",
    name: "raulmoracode-plugins",
    category: "OpenCode plugins",
    description:
      "Plugins for OpenCode and OpenCode Desktop: skill gates that keep edits and git actions behind the right skills, plus a desktop sidebar and quick actions.",
    facts: [
      "13 plugins · 6 server, 7 Desktop",
      "Loaded from a directory listed in opencode.json",
      "TypeScript · pnpm workspace · MIT",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/raulmoracode/raulmoracode-plugins",
      },
    ],
  },
  {
    id: "skills",
    name: "raulmoracode-skills",
    category: "Skills catalog",
    description:
      "A versioned catalog of skills for OpenCode v2, served over HTTPS with no install step. OpenCode fetches the catalog and reloads a skill only when its version changes.",
    facts: [
      "70 skills across 9 categories",
      "Catalog v2.2.0 · static build on GitHub Pages",
      "MIT",
    ],
    snippet:
      '"skills": ["https://raulmoracode.github.io/raulmoracode-skills/"]',
    links: [
      {
        label: "Catalog",
        href: "https://raulmoracode.github.io/raulmoracode-skills/",
      },
      {
        label: "Repository",
        href: "https://github.com/raulmoracode/raulmoracode-skills",
      },
    ],
  },
  {
    id: "create",
    name: "raulmoracode-create",
    category: "Project generator",
    description:
      "A terminal CLI that scaffolds a ready-to-publish React + Vite or Next.js project with TypeScript, Tailwind v4, Biome, Vitest, Playwright, Husky and optional shadcn extras.",
    facts: [
      "v2.0.0 · React + Vite or Next.js",
      "Requires Node 24+, pnpm and Git",
      "MIT",
    ],
    snippet: "npm install -g @raulmoracode/create",
    links: [
      {
        label: "Repository",
        href: "https://github.com/raulmoracode/raulmoracode-create",
      },
    ],
  },
];
