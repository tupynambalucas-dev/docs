# Core Documentation Portal (`@tupynambalucas-dev/corporate-portal`)

Central Docusaurus v3 documentation portal for `tupynambalucas.dev`, providing static site generation for technical documentation, community guides, and engineering releases at `https://docs.tupynambalucas.dev`.

---

## 1. Architecture & Content Ingestion

This workspace acts purely as a presentation and compilation engine. All raw documentation, community guides, and blog articles are consumed dynamically from `@tupynambalucas-dev/corporate-collections` (`collections/docs/docs-portal/`, `collections/docs/community-portal/`, and `collections/blogs/portal-blog/`).

- [`src/pages/`](./src/pages/): Interactive landing pages, custom layouts, and MDX entrypoints.
- [`scripts/`](./scripts/): Scripts managing dev server execution and production build routines.
- [`docusaurus.config.ts`](./docusaurus.config.ts): Primary configuration module wiring presets, content instances, and aliases.
- [`AGENTS.md`](./AGENTS.md): Package-scoped AI agent context router.

---

## 2. AST Project Variables

This workspace utilizes the `remark-project-variables` plugin (injected by `@tupynambalucas-dev/corporate-preset`) to avoid hardcoded brand names.

- Authors MUST use agnostic tokens like `tupynambalucas.dev` and `Tupynambalucas` in all `.mdx` files.
- The plugin intercepts the AST during compilation and resolves tokens against `@tupynambalucas-dev/docs-config/project.config`.
- This preserves content portability across environments and repositories.

---

## 3. Localization & L10n Integration

Localization is managed through Crowdin:

1. **Source Content**: Authored in English (`en`) inside `collections/docs/` and `collections/blogs/`.
2. **Translation Sync**: Translations are synced via Crowdin into `collections/locales/`. The preset plugin bridges these files into the transient local `i18n/` directory at build time.
3. **CI/CD Workflow**: GitHub Actions builds documentation statelessly from the Git commit, decoupling builds from the Crowdin API.

---

## 4. Local Development

Execute commands from the monorepo root using pnpm:

```bash
# Start development server on port 3002 (English)
pnpm portal:dev

# Start development server in Brazilian Portuguese (pt-BR)
pnpm portal:dev:pt

# Clear Docusaurus cache
pnpm portal:clear
```

---

## 5. Build & Verification

```bash
# Production static site compilation for all locales (en, pt-BR)
pnpm portal:build

# Build and preview production output locally
pnpm portal:preview

# TypeScript type safety check
pnpm portal:typecheck

# ESLint quality checks
pnpm portal:lint
```

---

## 6. Deployment

The portal documentation is compiled and deployed to Cloudflare Workers Static Assets via GitHub Actions:

- **Public Domain**: `https://docs.tupynambalucas.dev`
- [Docs Root Documentation](../../README.md)
