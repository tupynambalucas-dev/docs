<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Docs Studio Assets Agent Context Router (`@tupynambalucas-dev/studio-assets`)

Layer-3 context router for `@tupynambalucas-dev/studio-assets` (`docs/packages/studio-assets/`), the publishable design tokens (`tokens.css`, `theme.css`), React icons, and brand SVG package consumed by `@tupynambalucas-dev/corporate-theme` and organizational Docusaurus v3 portals.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/studio-assets typecheck
pnpm --filter @tupynambalucas-dev/studio-assets lint
```

## Architectural Boundaries & Ubiquitous Language

- **Build-Time Brand Contract**: Delivers canonical CSS custom properties, SVG brand marks, and typed React icons into static documentation builds without runtime CDN coupling.
- **Public Subpath Exports**: Exposes `./tokens.css`, `./theme.css`, `./logos/*`, `./icons`, and `./assets-manifest.json` via [`package.json`](./package.json).
- **Creative Source Boundary**: Raw source files (`.psd`, `.ai`, `.blend`) reside exclusively in R2 `tupynambalucas-studio-creative`, never in this package.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Subpath exports, CSS tokens, and GitHub Packages consumption. |
| **Cfg** | **Package Manifest** | [`package.json`](./package.json) | Public exports and GitHub Packages publish config. |
| **Src** | **Source Assets** | [`src/`](./src/) | CSS custom properties, SVG brand marks, and TypeScript declarations. |

## Operational & Security Guardrails

- **Publish Contract**: Keep `publishConfig.registry` pinned to `https://npm.pkg.github.com` and preserve subpath export backward compatibility for `corporate-theme` and external private doc portals.
- **Public Package Hygiene**: Never embed secrets, private client logos, or raw creative source files in this public package.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `readme-architect`.
- **Packaging**: `pnpm-workspace-architect`, `package-publish-operator`.
