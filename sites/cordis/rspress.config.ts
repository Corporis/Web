import path from "node:path";
import { siteConfig } from "@corporis/ui/config";
import { site } from "./src/site";

export default siteConfig({
  product: "cordis",
  dir: path.dirname(new URL(import.meta.url).pathname),
  docsRoots: ["/docs/", "/sdk/"],
  title: site.title,
  description: site.description,
});
