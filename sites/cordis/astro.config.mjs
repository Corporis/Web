import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { family } from "@corporis/ui/family";
import { docsShiki } from "@corporis/ui/components/docs/shiki.ts";

export default defineConfig({
  site: family.cordis.url,
  integrations: [mdx()],
  markdown: { shikiConfig: docsShiki },
});
