<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in @tupynambalucas-dev/docs-ecosystem (docs/apps/ecosystem). If you have not read "../../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# Ecosystem Docs Portal Agent Context Router (`@tupynambalucas-dev/docs-ecosystem`)

Layer-3 context router for the Ecosystem Documentation Portal (`tupynambalucas-docs-ecosystem` -> `https://docs-ecosystem.tupynambalucas.dev`), built with Docusaurus v3 and deployed to Cloudflare Workers Static Assets.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/docs-ecosystem typecheck
pnpm --filter @tupynambalucas-dev/docs-ecosystem build
```

## Navigation & Entrypoints

| Structural Unit | Path | Responsibility |
| :--- | :--- | :--- |
| **Package Docs** | [`README.md`](./README.md) | Portal setup, environment variables, and deployment runbook. |
| **Docusaurus Config** | [`docusaurus.config.ts`](./docusaurus.config.ts) | Multi-locale (`en`, `pt-BR`) preset wiring and ecosystem collection mounts. |
| **Worker Config** | [`wrangler.jsonc`](./wrangler.jsonc) | Cloudflare Workers Static Assets (`tupynambalucas-docs-ecosystem`). |

## Operational Guardrails

- Deploy strictly with `CLOUDFLARE_DOCS_ECOSYSTEM_API_TOKEN` (`ci-docs-ecosystem-deploy`); never reuse Core Portal tokens.
- Keep `wrangler.jsonc` `name` pinned to `tupynambalucas-docs-ecosystem`.

## Required Skills

- `docusaurus-architect`, `docusaurus-auditor`, `wrangler`, `workers-best-practices`.
