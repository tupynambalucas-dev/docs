<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Corporate Preset Agent Context Router (`@tupynambalucas-dev/corporate-preset`)

Layer-3 context router for `@tupynambalucas-dev/corporate-preset` (`docs/packages/preset/`), the publishable Docusaurus v3 preset encapsulating multi-instance docs/blog plugins, sidebars, AST transformers, and Crowdin locale synchronization.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/corporate-preset typecheck
pnpm --filter @tupynambalucas-dev/corporate-preset lint
pnpm --filter @tupynambalucas-dev/corporate-preset build
```

## Architectural Boundaries & Ubiquitous Language

- **Plugin & Peer Dependency Ownership**: Encapsulates `@docusaurus/plugin-*` and `@docusaurus/theme-*` wiring so consuming portals stay lean and consistent.
- **Sidebar Resolution**: Because `sidebarPath` resolves relative to the consuming portal root, ALWAYS resolve exported sidebars via `require.resolve()`.
- **External Consumer Compatibility**: Published to GitHub Packages (`https://npm.pkg.github.com`) for both public portals and isolated private Zero Trust documentation workers; MUST NOT assume hardcoded monorepo-only paths unless configurable via `MonorepoPresetOptions`.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Preset features, `MonorepoPresetOptions` usage, and scripts. |
| **Cfg** | **Package Manifest** | [`package.json`](./package.json) | Public ESM exports (`.`, `./themeConfig`, `./options`, `./sidebars`). |
| **Src** | **Preset Source** | [`src/`](./src/) | Preset entrypoint, remark plugins, Crowdin bridge, and sidebars. |

## Operational & Security Guardrails

- **Publish Contract**: Keep `publishConfig.registry` pinned to `https://npm.pkg.github.com` and maintain backward compatibility across exported subpaths (`dist/`).
- **L10n Bridge Safety**: The Crowdin plugin copies locale bundles from `collections/locales/` into consuming portal `i18n/` at build time; never mutate source `locales/` during build.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `docusaurus-auditor`.
- **Packaging**: `pnpm-workspace-architect`, `package-publish-operator`.
