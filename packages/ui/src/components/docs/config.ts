/** A docs section's shape, declared once per site (e.g. sites/nervi/src/docs/nav.ts).
 *  The sidebar, breadcrumb and previous/next cards all read from it. */
import type { Product } from "../../family";

export interface DocsItem {
  label: string;
  /** Site path with trailing slash, e.g. "/docs/ingest-api/". */
  href: string;
  /** Set in Geist Mono — crate names, endpoints. */
  mono?: boolean;
}

export interface DocsSection {
  title: string;
  items: DocsItem[];
}

export interface DocsConfig {
  product: Product;
  /** "Docs" or "SDK": the bar label and the breadcrumb root. */
  label: string;
  /** The section's root path, e.g. "/docs/". */
  root: string;
  searchPlaceholder: string;
  changelog: string;
  sections: DocsSection[];
}

export interface DocsPlace {
  section?: DocsSection;
  item?: DocsItem;
  prev?: DocsItem;
  next?: DocsItem;
}

const trailing = (path: string): string => (path.endsWith("/") ? path : `${path}/`);

/** Where `path` sits in the config: its section, and its neighbours in reading order. */
export function locate(config: DocsConfig, path: string): DocsPlace {
  const order = config.sections.flatMap((section) =>
    section.items.map((item) => ({ section, item })),
  );
  const index = order.findIndex(({ item }) => item.href === trailing(path));
  if (index < 0) return {};
  return {
    section: order[index]?.section,
    item: order[index]?.item,
    prev: order[index - 1]?.item,
    next: order[index + 1]?.item,
  };
}
