<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Corporate Theme Agent Context Router (`@tupynambalucas-dev/corporate-theme`)

Layer-3 context router for `@tupynambalucas-dev/corporate-theme` (`docs/packages/theme/`), the publishable Docusaurus v3 theme plugin implementing the Thin Orchestrator pattern over `@docusaurus/theme-classic`, `@docusaurus/theme-live-codeblock`, and `@docusaurus/theme-mermaid`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/corporate-theme typecheck
pnpm --filter @tupynambalucas-dev/corporate-theme lint
pnpm --filter @tupynambalucas-dev/corporate-theme build
```

## Architectural Boundaries & Ubiquitous Language

- **Thin Orchestrator Pattern**: Dynamically resolves unmodified components from `@docusaurus/theme-classic` and shadows only targeted overrides inside `src/theme/`. Never fork entire upstream themes.
- **Validation Chaining**: `validateThemeConfig` in `src/index.ts` MUST chain validators across `theme-classic`, `theme-live-codeblock`, and `theme-mermaid`.
- **Swizzle Workflow**: Run `pnpm --filter @tupynambalucas-dev/corporate-portal swizzle` from the portal workspace, then relocate the swizzled component into `packages/theme/src/theme/` for reuse.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Architectural principles, swizzle workflow, and scripts. |
| **Cfg** | **Package Manifest** | [`package.json`](./package.json) | Public exports (`.`, `./src/css/*`) and peer dependencies. |
| **Src** | **Theme Source** | [`src/`](./src/) | Plugin entrypoint, CSS tokens, and shadowed `src/theme/` components. |

## Operational & Security Guardrails

- **Publish Contract**: Keep `publishConfig.registry` pinned to `https://npm.pkg.github.com` and maintain compatibility with `@tupynambalucas-dev/corporate-preset` and external private doc portals.
- **Asset Sourcing**: Consume brand tokens and icons from `@tupynambalucas-dev/studio-assets`; never hardcode duplicated hex palettes or inline private assets.

## Required Skills

- **Docusaurus**: `docusaurus-architect`, `docusaurus-auditor`.
- **Packaging**: `pnpm-workspace-architect`, `package-publish-operator`.
