<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Ecosystem Docs Portal Agent Context Router (`@tupynambalucas-dev/ecosystem-portal`)

Layer-3 context router for `@tupynambalucas-dev/ecosystem-portal` (`docs/apps/ecosystem/`), the public Ecosystem Documentation Portal (`tupynambalucas-docs-ecosystem` -> `https://docs-ecosystem.tupynambalucas.dev`) built with Docusaurus v3 and deployed to Cloudflare Workers Static Assets.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/ecosystem-portal typecheck
pnpm --filter @tupynambalucas-dev/ecosystem-portal lint
pnpm --filter @tupynambalucas-dev/ecosystem-portal build
pnpm --filter @tupynambalucas-dev/ecosystem-portal deploy:dry-run
```

## Architectural Boundaries & Ubiquitous Language

- **Presentation Shell Only**: Never create raw documentation content inside this package; all `.mdx` content and locales are mounted from `@tupynambalucas-dev/corporate-collections` (`collections/docs/ecosystem-portal/`).
- **Build & Locale Bridge**: `scripts/docs-build.ts` orchestrates Docusaurus compilation and Crowdin locale synchronization into transient `i18n/` directories.
- **Worker Binding**: Deployed as Cloudflare Workers Static Assets under Worker name `tupynambalucas-docs-ecosystem`.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Portal setup, environment variables, and deployment runbook. |
| **Cfg** | **Docusaurus Config** | [`docusaurus.config.ts`](./docusaurus.config.ts) | Multi-locale (`en`, `pt-BR`) preset wiring and ecosystem collection mounts. |
| **Cfg** | **Worker Config** | [`wrangler.jsonc`](./wrangler.jsonc) | Cloudflare Workers Static Assets (`tupynambalucas-docs-ecosystem`). |
| **Cfg** | **Package Manifest** | [`package.json`](./package.json) | Workspace dependencies and portal scripts. |

## Operational & Security Guardrails

- **Token Isolation**: Deploy strictly with `CLOUDFLARE_DOCS_ECOSYSTEM_API_TOKEN` (`ci-docs-ecosystem-deploy`); never reuse Core Portal tokens.
- **Worker Name Invariant**: Keep `wrangler.jsonc` `name` pinned to `tupynambalucas-docs-ecosystem`.
- **Public-Only Scope**: Private or confidential ecosystem projects MUST NOT be mounted in this portal.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `docusaurus-auditor`.
- **Cloudflare**: `wrangler`, `workers-best-practices`.
