# Documentation Hub Agent Context Router

Layer-1 root context router for `tupynambalucas-dev/docs` (`@tupynambalucas-dev/docs`), hosting multi-instance Docusaurus v3 portals, Diataxis MDX collections, reusable presets/themes, brand tokens, and Crowdin localization pipelines.
When operating inside the `org` umbrella workspace, also inherit root organizational policies from [`../AGENTS.md`](../AGENTS.md).

## Verification Commands (Commands-First)

```bash
# Workspace-wide typecheck, lint, and build
pnpm typecheck
pnpm lint
pnpm build

# Portal-scoped builds and Cloudflare Workers dry-runs
pnpm portal:build
pnpm ecosystem:build
```

## Architectural Boundaries & Ubiquitous Language

- **Repository Slug**: `tupynambalucas-dev/docs` (`@tupynambalucas-dev/docs`).
- **Workspace Orchestrator**: [`package.json`](./package.json), [`pnpm-workspace.yaml`](./pnpm-workspace.yaml), [`turbo.json`](./turbo.json), and [`crowdin.yml`](./crowdin.yml).
- **Decoupled Collections Architecture**: Source `.mdx` docs, blogs, and Crowdin locales live strictly in `collections/` (`@tupynambalucas-dev/corporate-collections`); portal apps (`apps/portal`, `apps/ecosystem`) are pure compilation and Cloudflare Workers Static Assets delivery shells.
- **Per-Project Zero Trust Confidentiality**: `ecosystem/internal/` and `ecosystem/commercial/` contain both public and private projects. Confidentiality is enforced per project: private projects NEVER commit `.mdx` content here; they consume published `@tupynambalucas-dev/corporate-preset` and `@tupynambalucas-dev/corporate-theme` from GitHub Packages and deploy isolated Cloudflare Zero Trust Workers (`X-Robots-Tag: noindex, nofollow`).

## Bounded Context Navigation

| Layer | Bounded Context / Package | Context Router | Documentation | Responsibility |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Monorepo Root (`.`)** | [`AGENTS.md`](./AGENTS.md) | [`README.md`](./README.md) | Workspace orchestration, Crowdin config, and CI/CD pipelines. |
| **2** | **Collections (`collections/`)** | [`collections/AGENTS.md`](./collections/AGENTS.md) | [`collections/README.md`](./collections/README.md) | Diataxis `.mdx` collections (`docs/`, `blogs/`) and Crowdin `locales/`. |
| **2** | **Config (`config/`)** | [`config/AGENTS.md`](./config/AGENTS.md) | [`config/README.md`](./config/README.md) | Shared `project.config.ts`, Prettier, and base TypeScript settings. |
| **3** | **Core Portal (`apps/portal/`)** | [`apps/portal/AGENTS.md`](./apps/portal/AGENTS.md) | [`apps/portal/README.md`](./apps/portal/README.md) | Core & community portal (`docs.tupynambalucas.dev`). |
| **3** | **Ecosystem Portal (`apps/ecosystem/`)** | [`apps/ecosystem/AGENTS.md`](./apps/ecosystem/AGENTS.md) | [`apps/ecosystem/README.md`](./apps/ecosystem/README.md) | Public ecosystem portal (`docs-ecosystem.tupynambalucas.dev`). |
| **3** | **Preset (`packages/preset/`)** | [`packages/preset/AGENTS.md`](./packages/preset/AGENTS.md) | [`packages/preset/README.md`](./packages/preset/README.md) | Publishable multi-instance Docusaurus v3 preset and Crowdin sync. |
| **3** | **Theme (`packages/theme/`)** | [`packages/theme/AGENTS.md`](./packages/theme/AGENTS.md) | [`packages/theme/README.md`](./packages/theme/README.md) | Publishable Thin Orchestrator Docusaurus theme. |
| **3** | **Studio Assets (`packages/studio-assets/`)** | [`packages/studio-assets/AGENTS.md`](./packages/studio-assets/AGENTS.md) | [`packages/studio-assets/README.md`](./packages/studio-assets/README.md) | Publishable CSS design tokens, React icons, and SVG brand marks. |

## Operational & Security Guardrails

- **3-Layer Ceiling**: Never create `AGENTS.md` inside empty grouping folders (`apps/`, `packages/`) or Layer-4+ Diataxis quadrants (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`).
- **Crowdin Localization Barrier**: Never edit generated `i18n/` directories manually; author source content in `en-US` inside `collections/` and let Crowdin sync `pt-BR`.
- **MDX v3 Compliance**: Use `.mdx` extensions, self-closing HTML tags (`<br />`), and explicit language tags on all fenced code blocks.
- **Secret Hygiene**: Never commit `.env*`, `.dev.vars`, or tokens; deploy portals with scoped per-Worker Cloudflare API tokens via Infisical.

## Architectural Plans & Dual-Storage Matrix

- Plans reside under `.agents/plans/{pending,backlog,completed,superseded}/<slug>/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `docusaurus-mdx-architect`, `docusaurus-auditor`.
- **Cloudflare**: `wrangler`, `workers-best-practices`.
- **Governance**: `router-architect`, `readme-architect`, `readme-auditor`, `plan-architect`.
