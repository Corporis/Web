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

## GitHub Pages

For the canonical `Corporis/Web` repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once. The **GitHub Pages** workflow builds both sites on PRs and publishes after a push to `master` (or a manual run on `master`).

The deployment has a [project index](https://corporis.github.io/Web/), [Nervi](https://corporis.github.io/Web/nervi/), and [Cordis](https://corporis.github.io/Web/cordis/). The configured site URLs include their path prefixes, so navigation, docs, search and assets stay under the project rather than using the domain root. No custom domain is needed.

## Refreshing product screenshots

Run the app's own snapshot command on a Mac when the product UI changes. No app build or screenshot generation runs in the Pages workflow.

- **Nervi:** `./scripts/nervi.sh --snapshot <dir>`. Copy each `panel-paired-{1,4,6}-dark.png` together with its matching `ribbon-{1,4,6}.png` into `sites/nervi/src/assets/app/`. The standalone panel captures used in Status live in `packages/ui/src/assets/app/nervi/`.
- **Cordis:** `./scripts/cordis.sh --snapshot <dir>`. Copy `files-panel-light.png` into `sites/cordis/src/assets/app/`. It shows the built-in Files plugin, not the terminal's file-link hint.

Review the new PNGs before checking them in. Use sample data, never a personal workspace.

## Design

Figma: *Nervi & Cordis — website v2* (`xeznl6Qow1q6bl2su0Y4Vp`). Tokens in
`packages/ui/src/styles/tokens.css` copy page 01 · Foundations; motion copies
the table on page 00 · Direction. Homepages are Register A (dark, lit by the
product); protocol, SDK and docs are Register B (paper, grid, monospace).
