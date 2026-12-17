# Docs Studio Assets (`@tupynambalucas-dev/studio-assets`)

Publishable build-time package providing canonical CSS color tokens (`tokens.css`, `theme.css`), brand SVG logos, and React icon components consumed by `@tupynambalucas-dev/corporate-theme` and organizational Docusaurus v3 portals.

---

## 1. Overview & Responsibilities

`@tupynambalucas-dev/studio-assets` bridges organizational visual identity into static documentation builds (`docs-core.tupynambalucas.dev`, `docs-ecosystem.tupynambalucas.dev`, and private per-project portals) without runtime CDN coupling for CSS theme variables.

---

## 2. Structure & Exports

| Export Subpath | Target | Purpose |
| :--- | :--- | :--- |
| `./tokens.css` | `src/tokens/tokens.css` | Core brand palette CSS custom properties (`#4c4d9a`, `#2e55a3`, `#aa77a7`, `#1c1c21`). |
| `./theme.css` | `src/tokens/theme.css` | Light/dark theme semantic CSS variables. |
| `./logos/*` | `src/brand/logos/*` | Canonical horizontal and mark SVG logos. |
| `./icons` | `src/icons/index.tsx` | Typed React icon exports. |
| `./assets-manifest.json` | `src/assets-manifest.json` | Declarative asset metadata catalog. |

---

## 3. Configuration & Usage

```css
@import '@tupynambalucas-dev/studio-assets/tokens.css';
@import '@tupynambalucas-dev/studio-assets/theme.css';
```

---

## 4. Development & Verification

```bash
pnpm --filter @tupynambalucas-dev/studio-assets typecheck
pnpm --filter @tupynambalucas-dev/studio-assets lint
```

- [Package Context Router](./AGENTS.md)
- [Docs Root Documentation](../../README.md)
