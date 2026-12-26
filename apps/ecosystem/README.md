# Ecosystem Documentation Portal (`@tupynambalucas-dev/ecosystem-portal`)

Public Docusaurus v3 portal serving documentation for public ecosystem products, domain taxonomy, and organization shared package consumption at `https://docs-ecosystem.tupynambalucas.dev`.

---

## 1. Architecture & Content Mounting

`apps/ecosystem` operates strictly as a presentation and compilation shell. All `.mdx` documentation and localization bundles are mounted from `@tupynambalucas-dev/corporate-collections` (`collections/docs/ecosystem-portal/` and `collections/locales/`).

- [`docusaurus.config.ts`](./docusaurus.config.ts): Multi-locale (`en`, `pt-BR`) Docusaurus preset wiring.
- [`wrangler.jsonc`](./wrangler.jsonc): Cloudflare Workers Static Assets configuration (`tupynambalucas-docs-ecosystem`).
- [`AGENTS.md`](./AGENTS.md): Package-scoped AI agent context router.

---

## 2. Development & Verification Commands

```bash
# Development server (port 3003)
pnpm ecosystem:dev

# Production build
pnpm ecosystem:build

# Validate Cloudflare Workers Static Assets dry-run
pnpm ecosystem:deploy:dry-run
```

---

## 3. Deployment & Confidentiality Boundary

Deployed via Cloudflare Workers Static Assets (`tupynambalucas-docs-ecosystem`) configured in [`wrangler.jsonc`](./wrangler.jsonc). Private or confidential ecosystem projects are never documented here; they deploy isolated Cloudflare Zero Trust Workers from their own repositories.

- [Docs Root Documentation](../../README.md)
