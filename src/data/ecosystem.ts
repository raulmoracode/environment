export type EcosystemProject = {
  id: string;
  name: string;
  description: string;
  snippet?: string;
  links: { label: string; href: string }[];
};

export const ecosystemProjects: EcosystemProject[] = [
  {
    id: "plugins",
    name: "raulmoracode-plugins",
    description:
      "OpenCode plugins: skill gates for edits and git, plus desktop sidebar helpers.",
    snippet: `{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "../plugins/require",
    "../plugins/policy",
    "../plugins/path",
    "../plugins/doctor",
    "../plugins/usage",
    "../plugins/git",
    "../plugins/terminal",
    "../plugins/vscode",
    "../plugins/links",
    "../plugins/pull-requests",
    "../plugins/issues",
    "../plugins/repository",
    "../plugins/desktop-sidebar"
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
];
