<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in @tupynambalucas-dev/studio-assets (docs/packages/studio-assets). If you have not read "../../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# Docs Studio Assets Package Agent Context Router (`@tupynambalucas-dev/studio-assets`)

Layer-3 context router for `@tupynambalucas-dev/studio-assets` (`docs/packages/studio-assets/`), the publishable design tokens (`tokens.css`, `theme.css`), React icons, and brand SVG package consumed by `@tupynambalucas-dev/corporate-theme` and both Docusaurus portals.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/studio-assets typecheck
pnpm --filter @tupynambalucas-dev/studio-assets lint
```

## Navigation & Exports

| Structural Unit | Path | Responsibility |
| :--- | :--- | :--- |
| **Package Docs** | [`README.md`](./README.md) | Subpath exports, CSS tokens, and GitHub Packages consumption. |
| **Package Manifest** | [`package.json`](./package.json) | Public exports (`./tokens.css`, `./theme.css`, `./logos/*`, `./icons`, `./assets-manifest.json`). |
| **Source Assets** | [`src/`](./src/) | CSS custom properties, SVG brand marks, and TypeScript declarations. |

## Operational Guardrails

- Keep `publishConfig.registry` pinned to `https://npm.pkg.github.com` and subpath exports backward-compatible with `corporate-theme` and external private doc portals.
- Never embed secrets or private creative source files (`.psd`, `.ai`, `.blend`) in this public build-time package; raw creative sources reside exclusively in R2 `tupynambalucas-studio-creative`.

## Required Skills

- `docusaurus-architect`, `readme-architect`, `pnpm-workspace-architect`.
