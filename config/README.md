# Docs Configuration Workspace (`@tupynambalucas-dev/docs-config`)

Centralized configuration package for `tupynambalucas-dev/docs`, providing the single source of truth for site variables, Prettier formatting rules, and shared TypeScript compiler settings.

---

## 1. Overview

This workspace isolates shared project configuration from application runtime code, ensuring clean separation of concerns and eliminating duplicated values across `docs` monorepo packages.

---

## 2. Structure

- [`src/project.config.ts`](./src/project.config.ts): Project variables including author metadata, domain constants, and portal settings.
- [`src/prettierrc.json`](./src/prettierrc.json): Standardized Prettier rules applied across the repository.
- [`src/.prettierignore`](./src/.prettierignore): Global formatting ignore list.
- [`src/tsconfig.base.json`](./src/tsconfig.base.json): Common TypeScript compiler base configuration.
- [`AGENTS.md`](./AGENTS.md): Bounded-context AI agent router.

---

## 3. Usage

Other workspaces consume these configurations via workspace dependencies:

```typescript
import projectConfig from "@tupynambalucas-dev/docs-config/project.config";
```

- [Docs Root Documentation](../README.md)
