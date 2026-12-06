/** The shared Corporis theme, bound to the Nervi docs. */
import { createLayout } from "@corporis/ui/theme";
import { docs } from "../src/docs/nav";

export * from "@corporis/ui/theme";
export const Layout = createLayout({ product: "nervi", sections: [docs] });
