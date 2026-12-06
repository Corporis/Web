/** The two products and where each one lives. Site URLs come from the
 *  build environment (PUBLIC_NERVI_URL, PUBLIC_CORDIS_URL); the defaults are
 *  the two dev servers, so the family switcher works locally. */
export type Product = "nervi" | "cordis";

const env: Record<string, string | undefined> =
  typeof process === "undefined" ? {} : process.env;

export const family = {
  nervi: {
    name: "Nervi",
    url: env.PUBLIC_NERVI_URL ?? "http://localhost:4321",
    repo: "https://github.com/Corporis/Nervi",
  },
  cordis: {
    name: "Cordis",
    url: env.PUBLIC_CORDIS_URL ?? "http://localhost:4322",
    repo: "https://github.com/Corporis/Cordis",
  },
} as const satisfies Record<Product, { name: string; url: string; repo: string }>;

export const sibling = (product: Product): Product =>
  product === "nervi" ? "cordis" : "nervi";

/** An absolute link into a product's site, e.g. href("cordis", "/sdk/"). */
export const href = (product: Product, path = "/"): string =>
  new URL(path, family[product].url).toString();
