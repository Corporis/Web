import type { DocsConfig } from "@corporis/ui/components/docs/config.ts";
import { family } from "@corporis/ui/family";

/** The Nervi docs sidebar, in reading order. Each href is a file in
 *  src/content/docs ("/docs/" is index.mdx). */
export const docs: DocsConfig = {
  product: "nervi",
  label: "Docs",
  root: "/docs/",
  searchPlaceholder: "Search the docs…",
  changelog: `${family.nervi.repo}/blob/HEAD/CHANGELOG.md`,
  sections: [
    {
      title: "Start",
      items: [
        { label: "Overview", href: "/docs/" },
        { label: "Get started", href: "/docs/get-started/" },
        { label: "Agent plugins", href: "/docs/agent-plugins/" },
        { label: "Machines & remotes", href: "/docs/machines/" },
      ],
    },
    {
      title: "Surfaces",
      items: [
        { label: "tmux plugin", href: "/docs/tmux/" },
        { label: "VS Code extension", href: "/docs/vscode/" },
      ],
    },
    {
      title: "Reference",
      items: [
        { label: "Status & lifecycle", href: "/docs/status/" },
        { label: "Ingest API", href: "/docs/ingest-api/" },
        { label: "Privacy", href: "/docs/privacy/" },
      ],
    },
  ],
};
