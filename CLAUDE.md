# CLAUDE.md

Corporis web: the Nervi and Cordis websites in one pnpm workspace (Rspress 2
on Rspack, React + TSX, static HTML, no Tailwind — CSS Modules with the CSS
tokens). Docs search is Rspress's own.

| Zone | Path |
|------|------|
| Tokens, type, base, motion | `packages/ui/src/styles/`, `packages/ui/src/scripts/` |
| Shared components | `packages/ui/src/components/` (Nav, Footer, Button, ProductMark, StatusDot, Display, NerviPanel, AppShot, CordisWorkspace, CodeWindow, docs/) |
| Layouts | `packages/ui/src/layouts/` (Base, Docs) |
| Rspress theme and config | `packages/ui/src/theme/` (Layout, 404), `packages/ui/src/config.ts` (`siteConfig`), `packages/ui/src/shiki.ts` |
| Product names, repos, cross-site links | `packages/ui/src/family.ts` |
| Nervi site | `sites/nervi/` (`rspress.config.ts`, `theme/`, `src/site.ts`, `src/sections/`, `src/content/`) |
| Cordis site | `sites/cordis/` (same shape; docs and SDK under `src/content/`) |

A site's `src/content/` is the Rspress root: `index.tsx` is the homepage, and
each docs page is `<section>/<slug>/index.mdx` (trailing-slash URLs). Homepage
code samples are one-block MDX files in `src/code/`, highlighted at build time.

## Rules

1. **One codebase, two sites.** Anything both sites draw lives in
   `packages/ui`; a site holds only its content. Never copy a component into a
   site to tweak it — give the shared one a prop.
2. **The design is the source.** Figma file `xeznl6Qow1q6bl2su0Y4Vp`; tokens
   come from page 01, motion from page 00. No value without a token.
3. **Product pictures are the real apps.** Every picture of Nervi or Cordis is
   a PNG the app draws of itself with sample data — `./scripts/nervi.sh
   --snapshot | --snapshot-tmux | --snapshot-vscode` and `./scripts/cordis.sh
   --snapshot` — copied into `assets/app/` (shared ones in
   `packages/ui/src/assets/app/`) and shown with `AppShot`, which adds the
   window's traffic lights. Never redraw product UI in HTML.
   The one exception is the Nervi ribbon, which moves: `sites/nervi/src/scripts/ribbon.ts`
   is a line-for-line port of the app's `ribbon.rs` (motion "Full"); change
   both together.
4. **Copy is true to the repos** (`~/work/Nervi`, `~/work/Cordis`): commands,
   crate names, endpoints and requirements are checked against the code.
5. **Reduced motion** shows everything static and flat.

## Commands

```bash
pnpm dev                                   # both sites (:4321 Nervi, :4322 Cordis)
pnpm dev:nervi | pnpm dev:cordis           # one site
pnpm build                                 # tsc --noEmit + rspress build, both → sites/*/dist
pnpm check                                 # tsc --noEmit, both
prek install                               # the commit gate, once per clone: pnpm check and file checks; CI runs it too
pnpm --filter @corporis/nervi-site build   # one site
```
