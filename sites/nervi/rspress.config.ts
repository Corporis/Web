import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "@corporis/ui/config";
import { site } from "./src/site";

export default siteConfig({
  product: "nervi",
  dir: path.dirname(fileURLToPath(import.meta.url)),
  docsRoots: ["/docs/"],
  title: site.title,
  description: site.description,
});
