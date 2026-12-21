# enviroment

[github.com/raulmoracode/environment](https://github.com/raulmoracode/environment)

Built with React + Vite, TypeScript, Tailwind CSS, Biome, Vitest, Playwright, and Husky + Commitlint.

## Requirements

- Node.js 24+
- pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

## Scripts

| Script           | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the development server         |
| `pnpm check`     | Run Biome checks                     |
| `pnpm format`    | Format files with Biome              |
| `pnpm lint`      | Lint files with Biome                |
| `pnpm typecheck` | Type-check the project               |
| `pnpm test`      | Run unit tests with Vitest           |
| `pnpm build`     | Build for production                 |
| `pnpm e2e`       | Run end-to-end tests with Playwright |

If the Playwright browser is not installed locally, run `pnpm exec playwright install`.
