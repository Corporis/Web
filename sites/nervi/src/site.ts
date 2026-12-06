import { family } from "@corporis/ui/family";

export const site = {
  product: "nervi",
  title: "Nervi — every agent, one glance",
  description: "Every agent and job, in one strip of colour in your menu bar.",
  links: [
    { label: "Surfaces", href: "/#surfaces" },
    { label: "Protocol", href: "/#protocol" },
    { label: "Machines", href: "/#machines" },
    { label: "Docs", href: "/docs/" },
  ],
  // No release yet: "Get Nervi" goes to building from source until v0.1.0.
  primary: { label: "Get Nervi", href: "/#get" },
  repo: family.nervi.repo,
} as const;
