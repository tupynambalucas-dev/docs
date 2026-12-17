<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the collections bounded context (docs/collections). If you have not read "../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# Collections Bounded Context Agent Context Router (`@tupynambalucas-dev/collections`)

Layer-2 context router for `@tupynambalucas-dev/collections`, hosting modular Diataxis `.mdx` documentation collections and Crowdin locale files consumed by `apps/portal` (`docs-core`) and `apps/ecosystem` (`docs-ecosystem`).

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/docs-portal build
pnpm --filter @tupynambalucas-dev/docs-ecosystem build
```

## Directory Layout

| Collection | Path | Target Portal |
| :--- | :--- | :--- |
| **Core Portal Docs** | [`docs/docs-portal/`](./docs/docs-portal/) | `docs-core.tupynambalucas.dev` |
| **Ecosystem Portal Docs** | [`docs/ecosystem-portal/`](./docs/ecosystem-portal/) | `docs-ecosystem.tupynambalucas.dev` |
| **Community Portal Docs** | [`docs/community-portal/`](./docs/community-portal/) | Community Diataxis collection |
| **Locales** | [`locales/`](./locales/) | Crowdin localization bundles (`messages-portal`, `messages-ecosystem`) |
| **Manifest** | [`package.json`](./package.json) | Subpath exports for portal consumers |

## Scoped Guardrails

- **MDX v3 Strictness**: Use `.mdx` extension, escape bare `<` / `{` outside code fences, and ensure unique `"key"` fields in `_category_.json` across sibling quadrants to prevent Docusaurus `pt-BR` sidebar key collisions.
- **Per-Project Zero Trust Confidentiality**: Private commercial/client repositories MUST NOT store confidential `.mdx` content in this public repository.
- **Layer 4+ Prohibition**: NEVER create `AGENTS.md` inside Diataxis quadrants (`tutorials/`, `guides/`, `reference/`, `explanation/`).

## Required Skills

- `docusaurus-architect`, `docusaurus-mdx-architect`, `docusaurus-auditor`.
