/** Every page: head, the shared nav and footer, the page's motion. Docs pages
 *  pass `chrome={false}` and draw their own bar. Fonts, tokens and the base
 *  styles are the theme's global CSS; the appearance is applied before paint
 *  by the head script (config.ts). */
import { useHead } from "@rspress/core/runtime";
import type { ReactNode } from "react";
import Nav, { type Link } from "../components/Nav";
import Footer from "../components/Footer";
import { family, type Product } from "../family";
import { useMotion } from "../scripts/motion";
import type { Theme } from "../scripts/appearance";

interface Props {
  product: Product;
  title: string;
  description: string;
  /** Site path of this page, e.g. "/docs/". */
  path: string;
  links?: readonly Link[];
  primary?: Link;
  chrome?: boolean;
  theme?: Theme;
  children: ReactNode;
}

export default function Base({ product, title, description, path, links = [], primary, chrome = true, theme = "dark", children }: Props) {
  useHead({
    title,
    // The server writes the page's register; in the browser the head script
    // owns data-theme, so it is never reset over the reader's choice.
    htmlAttrs: typeof window === "undefined"
      ? { lang: "en", "data-theme": theme, "data-default-theme": theme }
      : { lang: "en" },
    meta: [
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "theme-color", content: theme === "dark" ? "#08090a" : "#fbfbfc" },
    ],
    // The favicon link comes from Rsbuild, which serves public/favicon.png.
    link: [{ rel: "canonical", href: new URL(path, family[product].url).toString() }],
  });
  useMotion();

  return (
    <div data-product={product}>
      {chrome && primary && <Nav product={product} links={links} primary={primary} />}
      {children}
      {chrome && <Footer />}
    </div>
  );
}
