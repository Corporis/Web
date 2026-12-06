/** One Rspress config for both sites (node side). A site passes its product,
 *  its folders and its docs roots; everything else — the shared theme, the
 *  global CSS, Shiki, the appearance head script and the cross-site URLs —
 *  is the same on both. */
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { UserConfig } from "@rspress/core";
import remarkSmartypants from "remark-smartypants";
import { family, type Product } from "./family";
import { appearanceScript } from "./scripts/appearance";
import { codeThemes, heredocJson, type ShikiThemes } from "./shiki";

const here = path.dirname(fileURLToPath(import.meta.url));

interface SiteOptions {
  product: Product;
  /** The site folder (holds theme/ and public/). */
  dir: string;
  /** Docs sections' roots; their pages are light by default. */
  docsRoots: string[];
  title: string;
  description: string;
}

/** The cross-site URLs, baked into every bundle (see family.ts). */
const siteDefines = (): Record<string, string> => ({
  "process.env.PUBLIC_NERVI_URL": JSON.stringify(family.nervi.url),
  "process.env.PUBLIC_CORDIS_URL": JSON.stringify(family.cordis.url),
});

/** Rspress's default-theme stylesheet (reset, `--rp-*` variables, Shiki
 *  line padding). Nothing draws with it, so it is swapped for an empty one
 *  and the tokens and base.css are the only global CSS. */
const RSPRESS_THEME_STYLES = /@rspress[\\/]core[\\/]dist[\\/]theme[\\/]styles[\\/]index\.js$/;

/** Shiki for every fenced block: each token gets one colour per theme as a
 *  CSS variable. Docs read GitHub's pair (--shiki-light / --shiki-dark), the
 *  homepage code windows the design's (--shiki-code-light / --shiki-code-dark). */
const shiki: ShikiThemes = {
  themes: {
    light: "github-light-default",
    dark: "github-dark-default",
    "code-light": codeThemes.light,
    "code-dark": codeThemes.dark,
  },
  defaultColor: false,
  langs: ["shellscript", "json", heredocJson, "rust", "toml", "js"],
};

type RspackTool = Extract<NonNullable<NonNullable<UserConfig["builderConfig"]>["tools"]>["rspack"], (...args: never[]) => unknown>;

/** Two changes to Rspress's bundles. Its default-theme stylesheet becomes an
 *  empty module. And the browser bundle gets no `import.meta.url`: Rspack
 *  would bake in the build machine's file path, which the search library's
 *  (unused) worker fallback reads, so every site would ship a local path. */
const rspackTweaks: RspackTool = (_config, { rspack, appendPlugins, isServer }) => {
  appendPlugins(new rspack.NormalModuleReplacementPlugin(RSPRESS_THEME_STYLES, path.join(here, "theme/empty.js")));
  if (!isServer) appendPlugins(new rspack.DefinePlugin({ "import.meta.url": JSON.stringify("") }));
};

export function siteConfig({ product, dir, docsRoots, title, description }: SiteOptions): UserConfig {
  const { pathname: base, origin: siteOrigin } = new URL(family[product].url);
  const basePath = base.endsWith("/") ? base : `${base}/`;
  return {
    base: basePath,
    root: path.join(dir, "src/content"),
    outDir: path.join(dir, "dist"),
    themeDir: path.join(dir, "theme"),
    globalStyles: path.join(here, "styles/index.css"),
    title,
    description,
    lang: "en",
    siteOrigin,
    themeConfig: { darkMode: false, fallbackHeadingTitle: false },
    // Typographic quotes and dashes in prose, as the docs were written.
    markdown: { shiki, remarkPlugins: [remarkSmartypants] },
    search: { codeBlocks: true },
    ssg: true,
    llms: false,
    webMcp: false,
    sitemap: false,
    mediumZoom: false,
    builderConfig: {
      source: { define: siteDefines() },
      // The page's register before first paint, in dev and in the built
      // pages alike: docs light, the rest dark, unless the reader chose
      // otherwise (scripts/appearance.ts). First in <head>, before the CSS.
      html: { tags: [{ tag: "script", children: appearanceScript(docsRoots.map((root) => basePath + root.slice(1))), head: true, append: false }] },
      // Images ship as files, never inlined into every page's HTML.
      output: { dataUriLimit: { image: 0 } },
      server: { publicDir: { name: path.join(dir, "public") } },
      tools: { rspack: rspackTweaks },
    },
  };
}
