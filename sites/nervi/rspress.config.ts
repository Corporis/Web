import path from "node:path";
import { siteConfig } from "@corporis/ui/config";
import { site } from "./src/site";

export default siteConfig({
  product: "nervi",
  dir: path.dirname(new URL(import.meta.url).pathname),
  docsRoots: ["/docs/"],
  title: site.title,
  description: site.description,
});
