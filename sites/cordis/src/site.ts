import { family } from "@corporis/ui/family";

export const site = {
  product: "cordis",
  title: "Cordis — every host, one quiet window",
  description: "A native SSH terminal. tmux one click away, files over the same connection.",
  links: [
    { label: "Workspace", href: "/#workspace" },
    { label: "Files", href: "/#files" },
    { label: "SDK", href: "/sdk/" },
    { label: "Docs", href: "/docs/" },
  ],
  // No release yet: "Get Cordis" goes to building from source until v0.1.0.
  primary: { label: "Get Cordis", href: "/#get" },
  repo: family.cordis.repo,
} as const;
