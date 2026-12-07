import { family } from "@corporis/ui/family";

export const site = {
  product: "cordis",
  title: "Cordis — the heartbeat of your remote work",
  description: "A native connection hub for your shells, tmux sessions, files and ports on macOS, Windows, and iPhone.",
  links: [
    { label: "Workspace", href: "/#workspace" },
    { label: "Files", href: "/#files" },
    { label: "Agent SDK", href: "/sdk/" },
    { label: "Docs", href: "/docs/" },
  ],
  // No release yet: "Get Cordis" goes to building from source until v0.1.0.
  primary: { label: "Get Cordis", href: "/#get" },
  repo: family.cordis.repo,
} as const;
