# Collections Workspace

The `@tupynambalucas-dev/corporate-collections` package serves as the modular content repository
for documentation, blog articles, and localization bundles across the `tupynambalucas-dev/docs`
multi-portal monorepo.

## Overview

This workspace decouples technical content from Docusaurus application runtimes. Portals under
`apps/` (`apps/portal` and `apps/ecosystem`) mount specific collections through
`@tupynambalucas-dev/corporate-preset`, while Crowdin synchronizes translations automatically
against `collections/locales/`.

## Structure

- [docs/](./docs/): Technical documentation collections organized around the Diataxis framework:
  - [docs/docs-portal/](./docs/docs-portal/): Core platform, foundation, communications, shared
    kernel, principles, and Zero Trust documentation guides (`docs.tupynambalucas.dev`).
  - [docs/community-portal/](./docs/community-portal/): Community governance, support channels,
    and public roadmap.
  - [docs/ecosystem-portal/](./docs/ecosystem-portal/): Public ecosystem domain taxonomy, product
    catalog, and shared package consumption guides (`docs-ecosystem.tupynambalucas.dev`).
- [blogs/](./blogs/): Chronological engineering articles and release announcements:
  - [blogs/portal-blog/](./blogs/portal-blog/): Core engineering blog with author and tag metadata.
- [locales/](./locales/): Source UI message catalogs (`messages-portal/`, `messages-ecosystem/`)
  and Crowdin-synced localized directories.

## Authoring Standards

1. **Extension Policy**: All documentation and blog content files MUST use the `.mdx` extension
   and conform strictly to MDX v3 syntax.
2. **Language Standard**: Source content in `docs/` and `blogs/` MUST be authored in English
   (`en-US`). Translations (such as `pt-BR`) are synchronized via Crowdin into `locales/<locale>/`.
3. **Confidentiality Boundary**: Never store private or secret project documentation inside this
   public collections workspace. Confidential projects maintain isolated `references/` directories
   inside their own private repositories.
