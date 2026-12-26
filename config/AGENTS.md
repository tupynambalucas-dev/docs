<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Docs Config Bounded Context Agent Context Router (`@tupynambalucas-dev/docs-config`)

Layer-2 context router for `@tupynambalucas-dev/docs-config` (`docs/config/`), the internal configuration single source of truth exporting shared project metadata, Prettier rules, and base TypeScript compiler settings across the `docs` monorepo.

## Verification Commands (Commands-First)

```bash
pnpm typecheck
pnpm lint
```

## Architectural Boundaries & Ubiquitous Language

- **Zero Internal Coupling**: Leaf configuration package consumed by `apps/*` and `packages/*`; MUST NOT depend on any other internal workspace package.
- **Typed Exports**: [`src/project.config.ts`](./src/project.config.ts) provides strongly typed site variables and brand metadata consumed by `remark-project-variables` and Docusaurus configs.
- **Subpath Contract**: Exports `./tsconfig.base.json`, `./prettierrc.json`, `./.prettierignore`, and `./project.config` via [`package.json`](./package.json).

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **2** | **Package Docs** | [`README.md`](./README.md) | Export map, configuration usage, and conventions. |
| **Src** | **Project Config** | [`src/project.config.ts`](./src/project.config.ts) | Centralized site variables, author metadata, and domain constants. |
| **Cfg** | **Prettier Config** | [`src/prettierrc.json`](./src/prettierrc.json) | Workspace-wide formatting rules (`2` spaces, `100` char width). |
| **Cfg** | **Base TSConfig** | [`src/tsconfig.base.json`](./src/tsconfig.base.json) | Shared TypeScript compiler options inherited by workspaces. |

## Operational & Security Guardrails

- **Backward-Compatible Exports**: Keep named and default exports in `src/project.config.ts` strongly typed and aligned with `tupynambalucas.dev` branding.
- **No Secrets**: Configuration files are public and bundled into static sites; never place tokens, API keys, or private URLs here.

## Architectural Plans & Dual-Storage Matrix

- Active plans reside under `../.agents/plans/{pending,backlog,completed,superseded}/` in `pt-BR` and stay mirrored in Dual-Storage.

## Required Skills

- **Repository Governance**: `tsconfig-project-refs`, `pnpm-workspace-architect`, `readme-architect`.
