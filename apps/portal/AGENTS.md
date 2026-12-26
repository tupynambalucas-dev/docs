<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Core Docs Portal Agent Context Router (`@tupynambalucas-dev/corporate-portal`)

Layer-3 context router for `@tupynambalucas-dev/corporate-portal` (`docs/apps/portal/`), the primary organization and platform Docusaurus v3 portal (`https://docs.tupynambalucas.dev`) deployed to Cloudflare Workers Static Assets.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/corporate-portal typecheck
pnpm --filter @tupynambalucas-dev/corporate-portal lint
pnpm --filter @tupynambalucas-dev/corporate-portal build
pnpm --filter @tupynambalucas-dev/corporate-portal deploy:dry-run
```

## Architectural Boundaries & Ubiquitous Language

- **Presentation Shell Only**: Never create `docs/`, `community/`, or `blog/` directories here; all `.mdx` content and locales are mounted dynamically from `@tupynambalucas-dev/corporate-collections` (`collections/docs/docs-portal/`, `collections/docs/community-portal/`, `collections/blogs/portal-blog/`).
- **AST Variable Transformer**: The preset injects `remark-project-variables`; author agnostic brand tokens resolved from `@tupynambalucas-dev/docs-config/project.config`.
- **Generated Files**: Transient `i18n/` translations are bridged from `collections/locales/` during build; NEVER edit `i18n/` manually.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Portal architecture, local dev commands, and deployment guide. |
| **Cfg** | **Docusaurus Config** | [`docusaurus.config.ts`](./docusaurus.config.ts) | Multi-instance preset wiring, locales (`en`, `pt-BR`), and aliases. |
| **Src** | **Pages & Components** | [`src/`](./src/) | Custom React layouts and landing pages (`src/pages/`). |
| **Ops** | **Build Scripts** | [`scripts/`](./scripts/) | Docusaurus build and asset orchestration scripts. |

## Operational & Security Guardrails

- **Token Isolation**: Deploy strictly with the scoped Core Portal Cloudflare API token via Infisical; never reuse Ecosystem Portal tokens.
- **No Direct Content Authoring**: All documentation updates belong in `../../collections/`; keep this package focused on presentation and compilation.
- **Changelog & Roadmap Generation**: Use `pnpm portal:generate:changelog` and `pnpm portal:generate:roadmap` rather than hand-editing generated release pages.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `docusaurus-mdx-architect`, `docusaurus-auditor`.
- **Cloudflare**: `wrangler`, `workers-best-practices`.
