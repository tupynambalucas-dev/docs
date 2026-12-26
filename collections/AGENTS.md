<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Collections Bounded Context Agent Context Router (`@tupynambalucas-dev/corporate-collections`)

Layer-2 context router for `@tupynambalucas-dev/corporate-collections` (`docs/collections/`), hosting modular Diataxis `.mdx` documentation collections, engineering blogs, and Crowdin locale bundles consumed by `apps/portal` and `apps/ecosystem`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/corporate-collections lint
pnpm --filter @tupynambalucas-dev/corporate-portal build
pnpm --filter @tupynambalucas-dev/ecosystem-portal build
```

## Architectural Boundaries & Ubiquitous Language

- **Content-Only Package**: Decouples Markdown/MDX documentation, blogs, and UI translation bundles from Docusaurus runtime shells via subpath exports in [`package.json`](./package.json).
- **Diataxis Quadrants**: Organize documentation strictly into `tutorials/`, `how-to-guides/`, `reference/`, and `explanation/` with explicit `_category_.json` metadata.
- **Localization Source**: Author all source `.mdx` files in `en-US`; Crowdin synchronizes `pt-BR` translations into `locales/`.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **2** | **Subsystem Docs** | [`README.md`](./README.md) | Collection layout, Diataxis authoring standards, and Crowdin flow. |
| **Content** | **Core Portal Docs** | [`docs/docs-portal/`](./docs/docs-portal/) | Core platform, foundation, and Zero Trust guides (`docs.tupynambalucas.dev`). |
| **Content** | **Community Docs** | [`docs/community-portal/`](./docs/community-portal/) | Community governance, support channels, and roadmap. |
| **Content** | **Ecosystem Docs** | [`docs/ecosystem-portal/`](./docs/ecosystem-portal/) | Public ecosystem catalog and package guides (`docs-ecosystem.tupynambalucas.dev`). |
| **Content** | **Engineering Blog** | [`blogs/portal-blog/`](./blogs/portal-blog/) | Chronological engineering articles and release notes. |
| **L10n** | **Locales** | [`locales/`](./locales/) | Crowdin localization bundles (`messages-portal`, `messages-ecosystem`). |

## Operational & Security Guardrails

- **MDX v3 Strictness**: Use `.mdx` extension, escape bare `<` / `{` outside code fences, and ensure unique `"key"` fields in `_category_.json` across sibling quadrants to prevent `pt-BR` sidebar collisions.
- **Per-Project Confidentiality**: Private commercial or client repositories MUST NOT store confidential `.mdx` content in this public repository.
- **Layer-4+ Prohibition**: Never create `AGENTS.md` inside Diataxis quadrants (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`).

## Architectural Plans & Dual-Storage Matrix

- Active plans reside under `../.agents/plans/{pending,backlog,completed,superseded}/` in `pt-BR` and stay mirrored in Dual-Storage.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `docusaurus-mdx-architect`, `docusaurus-auditor`.
