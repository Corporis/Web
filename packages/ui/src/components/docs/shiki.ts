/** Syntax colouring for docs code blocks, shared by both sites' astro.config.
 *  Light is GitHub's (the design's palette); dark is read from Shiki's
 *  `--shiki-dark` variables by the Docs layout. A fence's `title="…"` meta
 *  becomes the block header (`data-title`), e.g. a file path. */
import type { ShikiConfig } from "astro";

type Transformer = NonNullable<ShikiConfig["transformers"]>[number];

const titleFromMeta: Transformer = {
  name: "corporis-docs-title",
  pre(node) {
    const meta: unknown = this.options.meta;
    const raw =
      typeof meta === "string" ? meta : (meta as { __raw?: string } | undefined)?.__raw ?? "";
    const title = /title="([^"]+)"/.exec(raw)?.[1];
    if (title) node.properties["data-title"] = title;
  },
};

export const docsShiki: Partial<ShikiConfig> = {
  themes: { light: "github-light-default", dark: "github-dark-default" },
  transformers: [titleFromMeta],
};
