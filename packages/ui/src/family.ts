/** The two products and where each one lives. Site URLs come from the build
 *  environment (PUBLIC_NERVI_URL, PUBLIC_CORDIS_URL): `siteDefines` in
 *  config.ts bakes them into both bundles at build time. The defaults are the
 *  two dev servers, so the family switcher works locally. */
export type Product = "nervi" | "cordis";

export const family = {
  nervi: {
    name: "Nervi",
    url: process.env.PUBLIC_NERVI_URL || "http://localhost:4321",
    repo: "https://github.com/Corporis/Nervi",
  },
  cordis: {
    name: "Cordis",
    url: process.env.PUBLIC_CORDIS_URL || "http://localhost:4322",
    repo: "https://github.com/Corporis/Cordis",
  },
} as const satisfies Record<Product, { name: string; url: string; repo: string }>;

export const sibling = (product: Product): Product =>
  product === "nervi" ? "cordis" : "nervi";

/** An absolute link into a product's site, e.g. href("cordis", "/sdk/"). */
export const href = (product: Product, path = "/"): string =>
  new URL(path.replace(/^\/+/, ""), `${family[product].url.replace(/\/+$/, "")}/`).toString();
