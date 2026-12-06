/** The Corporis Rspress theme, shared by both sites. Rspress's own theme
 *  stays underneath for its runtime pieces (search, router, head); this
 *  replaces what draws: `Layout` (homepages are custom pages, docs use the
 *  Docs layout) and the appearance state, which follows `data-theme` rather
 *  than Rspress's `.dark` class. A site binds it to its docs sections in its
 *  own `theme/index.tsx`: `export const Layout = createLayout(...)`. */
import { Content, MDXProvider, useFrontmatter, usePage } from "./runtime";
import { useCallback, useEffect, useState } from "react";
import Docs from "../layouts/Docs";
import NotFound from "./NotFound";
import { mdxComponents } from "../components/docs/mdx";
import type { DocsConfig } from "../components/docs/config";
import type { Product } from "../family";
import { storeAppearance, type Theme } from "../scripts/appearance";

export * from "@rspress/core/theme-original";

interface LayoutOptions {
  product: Product;
  /** The site's docs sections; a page under a section's root uses its config. */
  sections: DocsConfig[];
}

/** The site's Layout: a docs page in its section, anything else as itself. */
export function createLayout({ product, sections }: LayoutOptions) {
  return function Layout() {
    const { page } = usePage();
    const { frontmatter } = useFrontmatter();
    if (page.pageType === "404") return <NotFound product={product} />;
    const path = page.routePath;
    const config = sections.find((section) => path.startsWith(section.root));
    if (!config) return <Content />;
    return (
      <Docs
        config={config}
        path={path}
        title={String(frontmatter.title ?? page.title)}
        lead={String(frontmatter.lead ?? "")}
        headings={page.toc}
      >
        <MDXProvider components={mdxComponents}>
          <Content />
        </MDXProvider>
      </Docs>
    );
  };
}

/** Rspress asks the theme for its appearance state; ours lives in
 *  `data-theme` (scripts/appearance.ts), so Rspress never writes its own
 *  `.dark` class or colour-scheme onto <html>. */
export function useThemeState(): readonly [Theme, (theme: Theme) => void] {
  const [theme, setThemeState] = useState<Theme>("dark");
  useEffect(() => {
    setThemeState((document.documentElement.dataset.theme as Theme | undefined) ?? "dark");
  }, []);
  const setTheme = useCallback((next: Theme) => {
    storeAppearance(next);
    setThemeState(next);
  }, []);
  return [theme, setTheme] as const;
}
