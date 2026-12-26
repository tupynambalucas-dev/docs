# Documentation Hub Agent Context Router (`tupynambalucas-dev/docs`)

Layer-1 root context router for `tupynambalucas-dev/docs`, hosting multi-instance Docusaurus v3 portals, Diataxis MDX collections, reusable presets/themes, and Crowdin localization pipelines.

## Verification Commands (Commands-First)

```bash
pnpm typecheck
pnpm build
pnpm --filter @tupynambalucas-dev/docs-portal build
pnpm --filter @tupynambalucas-dev/docs-ecosystem build
```

## Agent Persona

- **Role**: Senior Technical Writer & Documentation Systems Architect.
- **Tone**: Clear, authoritative, structured, didactic, and accessible.
- **Responsibility**: Author, organize, and structure enterprise-grade documentation across all
  organization bounded contexts. Ensure compliance with the Diataxis framework, MDX v3 syntax,
  multi-instance Docusaurus plugins, Cloudflare Workers Static Assets delivery, and automated
  Crowdin localization workflows.

## Repository Entry Points

- [README.md](./README.md): Primary developer and contributor entry point for the repository.
- [crowdin.yml](./crowdin.yml): Configuration mapping for Crowdin localization pipelines across
  both Core (`messages-portal`) and Ecosystem (`messages-ecosystem`) portals.
- [agent-mesh](../agent-mesh/AGENTS.md): Organization AI agent governance and skills (via `org`).

## Bounded Contexts

- [apps/portal](./apps/portal/README.md) ([`AGENTS.md`](./apps/portal/AGENTS.md)): Core organization & platform documentation portal
  deployed to Cloudflare Workers Static Assets (`docs.tupynambalucas.dev` and `docs-core.tupynambalucas.dev`).
- [apps/ecosystem](./apps/ecosystem/README.md) ([`AGENTS.md`](./apps/ecosystem/AGENTS.md)): Public ecosystem documentation portal for
  open-source, public internal, and public commercial products (`docs-ecosystem.tupynambalucas.dev`).
- [collections](./collections/README.md) ([`AGENTS.md`](./collections/AGENTS.md)): Centralized MDX documentation, blog, and locale
  collections (`@tupynambalucas-dev/corporate-collections`):
  - `docs/docs-portal/`: Core platform, foundation, communications, shared kernel, and Zero Trust guides.
  - `docs/community-portal/`: Community governance, support, and roadmap.
  - `docs/ecosystem-portal/`: Public ecosystem product catalog, domain taxonomy, and package consumption guides.
  - `blogs/portal-blog/`: Engineering blog and release articles.
  - `locales/`: UI message bundles (`messages-portal`, `messages-ecosystem`) and Crowdin translations.
- [packages/preset](./packages/preset/README.md) ([`AGENTS.md`](./packages/preset/AGENTS.md)): Publishable Docusaurus preset
  (`@tupynambalucas-dev/corporate-preset`) supporting multi-instance collections, external
  `collectionsRoot`, and Docusaurus v3 `locales-sync`.
- [packages/theme](./packages/theme/README.md) ([`AGENTS.md`](./packages/theme/AGENTS.md)): Publishable Docusaurus theme
  (`@tupynambalucas-dev/corporate-theme`) for public portals and isolated private Zero Trust docs.
- [packages/studio-assets](./packages/studio-assets/package.json) ([`AGENTS.md`](./packages/studio-assets/AGENTS.md)): Publishable brand tokens,
  logos, and visual assets (`@tupynambalucas-dev/studio-assets`).
- [config](./config/package.json) ([`AGENTS.md`](./config/AGENTS.md)): Internal docs workspace configuration package
  (`@tupynambalucas-dev/docs-config`).

## Per-Project Zero Trust Documentation Policy

`ecosystem/internal/` and `ecosystem/commercial/` are organizational domains that each contain
both public and private projects. Confidentiality is enforced **per project**, never by folder name:

- **Public projects** (core, OSS, public internal, public commercial) are documented in this
  public repository (`apps/portal` or `apps/ecosystem`).
- **Private or confidential projects** MUST NEVER commit sensitive `.mdx` content into this public
  repository. Each private repository maintains its own `references/` folder, consumes the published
  `@tupynambalucas-dev/corporate-preset` and `@tupynambalucas-dev/corporate-theme` packages, builds
  an isolated Cloudflare Worker Static Assets deployment (`docs-<project>.tupynambalucas.dev`) with
  `X-Robots-Tag: noindex, nofollow`, and enforces a dedicated Cloudflare Zero Trust Access application
  covering `/*`.

## Global Constraints

- **Language Policy**:
  - All `AGENTS.md`, `README.md`, configuration files, and source MDX files in `collections/` MUST
    be written in English (`en-US`). Localized translations (e.g., `pt-BR`) are managed via Crowdin.
  - All architectural plan suites inside `.agents/plans/` MUST be written in Brazilian Portuguese (`pt-BR`).
- MUST NOT use Unicode emojis in any technical document, README, code, or commit.
- MUST NOT use placeholders (e.g., `TODO`, `TBD`).
- MUST sign all Git commits with SSH: `git commit -S -m "..."`.
- MUST use relative paths for all Markdown links. Absolute filesystem paths are strictly forbidden.
- MUST format all files according to Prettier standards (2-space indent, max 100-character line width).

## Architectural Plans & Artifact Dual-Storage Standard

Architectural blueprints, technical analyses, and execution reports follow the organization lifecycle:
- **3-Folder Lifecycle**: Plans reside in `.agents/plans/{pending,completed,superseded}/<slug>/`.
- **Mandatory Suite Format (`pt-BR`)**: `README.md`, ordered modules (`01-*.md`, ...), `decisions.md`,
  pending-only `manual-actions.md`, living `roadmap.md`, and `report.md`.
- **Dual-Storage Invariant**: Every plan suite in `<appDataDir>/brain/<conversation-id>/<slug>/`
  MUST be mirrored identically (SHA-256 parity) in `.agents/plans/{pending,completed}/<slug>/`.

## Required Skills

When authoring or updating documentation in this repository, agents MUST activate:

- **`plan-architect`**: For `.agents/plans/` suites and Dual-Storage validation.
- **`router-architect`**: For `AGENTS.md` files under the 3-layer bounded context ceiling.
- **`readme-architect` / `readme-auditor`**: For `README.md` authoring and link auditing.
- **`docusaurus-architect`, `docusaurus-mdx-architect`, `docusaurus-auditor`**: For Diataxis
  collections, MDX v3 compliance, Docusaurus presets, and Crowdin localization.
