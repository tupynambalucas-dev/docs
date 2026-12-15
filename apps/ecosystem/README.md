# Ecosystem Documentation Portal

Public Docusaurus portal (`@tupynambalucas-dev/ecosystem-portal`) serving documentation for
public ecosystem products, domain taxonomy, and organization shared package consumption at
`https://docs-ecosystem.tupynambalucas.dev`.

## Commands

```bash
# Development server (port 3003)
pnpm ecosystem:dev

# Production build
pnpm ecosystem:build

# Validate Cloudflare Workers Static Assets dry-run
pnpm ecosystem:deploy:dry-run
```

## Deployment

Deployed via Cloudflare Workers Static Assets (`tupynambalucas-docs-ecosystem`) configured in
[`wrangler.jsonc`](./wrangler.jsonc). Private/confidential ecosystem projects are never documented
here; they deploy isolated Zero Trust Workers from their own repositories.
