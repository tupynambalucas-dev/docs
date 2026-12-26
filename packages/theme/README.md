# Corporate Docusaurus Theme (`@tupynambalucas-dev/corporate-theme`)

Publishable Docusaurus v3 theme plugin implementing the Thin Orchestrator pattern over `@docusaurus/theme-classic`, `@docusaurus/theme-live-codeblock`, and `@docusaurus/theme-mermaid`, with targeted component shadowing in `src/theme/`.

---

## 1. Architectural Principles

1. **Thin Orchestrator**: Unmodified components are resolved directly from `@docusaurus/theme-classic`. Avoid cloning or maintaining full upstream theme forks.
2. **Component Shadowing**: Place component replacements inside `src/theme/` (for example, `src/theme/Footer/index.tsx`).
3. **Swizzle Workflow**: Execute `pnpm --filter @tupynambalucas-dev/corporate-portal swizzle`, then relocate the generated file into `packages/theme/src/theme/` to centralize UI changes.
4. **Validation Chaining**: The theme entrypoint chains configuration validators across all underlying sub-themes.

---

## 2. Usage

This theme is automatically registered and configured by `@tupynambalucas-dev/corporate-preset` and published to GitHub Packages (`https://npm.pkg.github.com`) for reuse across public and private documentation portals.

---

## 3. Development & Verification

Run commands from the monorepo root:

```bash
# Validate TypeScript type safety
pnpm --filter @tupynambalucas-dev/corporate-theme typecheck

# Lint theme component source code
pnpm --filter @tupynambalucas-dev/corporate-theme lint

# Build compiled dist/ outputs
pnpm --filter @tupynambalucas-dev/corporate-theme build
```

- [Package Context Router](./AGENTS.md)
- [Docs Root Documentation](../../README.md)
