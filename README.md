# Corporis web

The two product sites, side by side: **Nervi** (agent status in your menu bar)
and **Cordis** (the native SSH terminal). One design, one codebase; only the
content differs.

```
packages/ui/      shared tokens, type, motion, layouts, components,
                  the Rspress theme and the shared site config
sites/nervi/      Nervi: homepage + /docs/
sites/cordis/     Cordis: homepage + /docs/ + /sdk/
```

## Develop

```bash
pnpm install
pnpm dev            # both sites: Nervi on :4321, Cordis on :4322
pnpm dev:nervi      # one site (or dev:cordis)
pnpm build          # tsc --noEmit + rspress build of both → sites/*/dist
pnpm check          # type-check both
```

The family switcher and footer link across sites. Their URLs come from
`PUBLIC_NERVI_URL` and `PUBLIC_CORDIS_URL` at build time (defaults: the two dev
servers), so set both when building for production.

Built with [Rspress](https://rspress.rs) 2 (Rspack): React components with CSS
Modules, MDX docs, static HTML out, and Rspress's own full-text search.

## Design

Figma: *Nervi & Cordis — website v2* (`xeznl6Qow1q6bl2su0Y4Vp`). Tokens in
`packages/ui/src/styles/tokens.css` copy page 01 · Foundations; motion copies
the table on page 00 · Direction. Homepages are Register A (dark, lit by the
product); protocol, SDK and docs are Register B (paper, grid, monospace).
