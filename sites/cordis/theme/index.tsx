/** The shared Corporis theme, bound to the Cordis docs and SDK. */
import { createLayout } from "@corporis/ui/theme";
import { docs, sdk } from "../src/docs/nav";

export * from "@corporis/ui/theme";
export const Layout = createLayout({ product: "cordis", sections: [docs, sdk] });
