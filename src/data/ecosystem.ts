export type EcosystemProject = {
  id: string;
  name: string;
  description: string;
  meta: string;
  snippet?: string;
  links: { label: string; href: string }[];
};

export const ecosystemProjects: EcosystemProject[] = [
  {
    id: "plugins",
    name: "raulmoracode-plugins",
    description:
      "OpenCode plugins: skill gates for edits and git, plus desktop sidebar helpers.",
    meta: "13 plugins · MIT",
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
    description: "Skills catalog for OpenCode v2, served over HTTPS.",
    meta: "70 skills · v2.2.0 · MIT",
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
    description: "Scaffold React + Vite or Next.js projects from the terminal.",
    meta: "v2.0.0 · MIT",
    snippet: "npm install -g @raulmoracode/create",
    links: [
      {
        label: "Repository",
        href: "https://github.com/raulmoracode/raulmoracode-create",
      },
    ],
  },
];
