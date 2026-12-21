export type EcosystemProject = {
  id: string;
  name: string;
  description: string;
  install?: string;
  snippet?: string;
  links: { label: string; href: string }[];
};

export const ecosystemProjects: EcosystemProject[] = [
  {
    id: "plugins",
    name: "raulmoracode-plugins",
    description:
      "OpenCode plugins: skill gates for edits and git, plus desktop sidebar helpers.",
    install:
      "npm install @raulmoracode/opencode-require @raulmoracode/opencode-policy @raulmoracode/opencode-path @raulmoracode/opencode-doctor @raulmoracode/opencode-usage @raulmoracode/opencode-git @raulmoracode/opencode-terminal @raulmoracode/opencode-vscode @raulmoracode/opencode-links @raulmoracode/opencode-pull-requests @raulmoracode/opencode-issues @raulmoracode/opencode-repository @raulmoracode/opencode-desktop-sidebar",
    snippet: `{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "@raulmoracode/opencode-require",
    "@raulmoracode/opencode-policy",
    "@raulmoracode/opencode-path",
    "@raulmoracode/opencode-doctor",
    "@raulmoracode/opencode-usage",
    "@raulmoracode/opencode-git",
    "@raulmoracode/opencode-terminal",
    "@raulmoracode/opencode-vscode",
    "@raulmoracode/opencode-links",
    "@raulmoracode/opencode-pull-requests",
    "@raulmoracode/opencode-issues",
    "@raulmoracode/opencode-repository",
    "@raulmoracode/opencode-desktop-sidebar"
  ],
  "skills": ["https://raulmoracode.github.io/raulmoracode-skills/"]
}`,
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
    snippet: `{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["https://raulmoracode.github.io/raulmoracode-skills/"]
}`,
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
    snippet: "npm install -g @raulmoracode/create",
    links: [
      {
        label: "Repository",
        href: "https://github.com/raulmoracode/raulmoracode-create",
      },
    ],
  },
  {
    id: "icons",
    name: "raulmoracode-icons",
    description: "React icon library for RaulMoraCode projects.",
    snippet: "npm install @raulmoracode/icons",
    links: [
      {
        label: "Repository",
        href: "https://github.com/raulmoracode/raulmoracode-icons",
      },
    ],
  },
];
