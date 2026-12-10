import type { DocsConfig } from "@corporis/ui/docs";
import { family } from "@corporis/ui/family";

const changelog = `${family.cordis.repo}/commits`;

/** The Cordis app's user docs, in reading order. Each href is a file in
 *  src/content/docs ("/docs/" is index.mdx). */
export const docs: DocsConfig = {
  product: "cordis",
  label: "Docs",
  root: "/docs/",
  searchPlaceholder: "Search the docs…",
  changelog,
  sections: [
    {
      title: "Start",
      items: [
        { label: "Overview", href: "/docs/" },
        { label: "Build & install", href: "/docs/install/" },
        { label: "Connect via Cloudflare", href: "/docs/cloudflare/" },
      ],
    },
    {
      title: "Workspace",
      items: [
        { label: "Terminal", href: "/docs/terminal/" },
        { label: "Splits", href: "/docs/splits/" },
        { label: "tmux", href: "/docs/tmux/" },
        { label: "Quick Terminal", href: "/docs/quick-terminal/" },
        { label: "Key bindings", href: "/docs/key-bindings/" },
        { label: "Session history", href: "/docs/session-history/" },
      ],
    },
    {
      title: "Extensions",
      items: [
        { label: "Web plugins", href: "/docs/web-plugins/" },
        { label: "Tab indicators", href: "/docs/tab-indicators/" },
      ],
    },
    {
      title: "Reference",
      items: [
        { label: "Privacy", href: "/docs/privacy/" },
        { label: "Support", href: "/docs/support/" },
      ],
    },
  ],
};

/** The SDK: the guide, then one page per crate. Files in src/content/sdk. */
export const sdk: DocsConfig = {
  product: "cordis",
  label: "SDK",
  root: "/sdk/",
  searchPlaceholder: "Search the SDK…",
  changelog,
  sections: [
    {
      title: "Guide",
      items: [
        { label: "Overview", href: "/sdk/" },
        { label: "Embed a terminal", href: "/sdk/embed/" },
        { label: "Sessions & leases", href: "/sdk/sessions/" },
        { label: "Files", href: "/sdk/files/" },
      ],
    },
    {
      title: "Crates",
      items: [
        "cordis-core",
        "cordis-view",
        "cordis-ssh",
        "cordis-local",
        "cordis-terminal",
        "cordis-files",
        "cordis-render",
        "cordis-tunnel",
      ].map((name) => ({ label: name, href: `/sdk/${name}/`, mono: true })),
    },
  ],
};
