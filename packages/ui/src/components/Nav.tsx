/** One navigation for both sites (Figma 02 · Nav): family switcher, the
 *  product's sections, GitHub and one primary action. Sticky, 64px; it gets
 *  its backdrop once the page has moved. */
import ProductMark from "./ProductMark";
import Button from "./Button";
import { cx } from "../cx";
import { family, href, sibling, type Product } from "../family";
import { useScrolled } from "../scripts/motion";
import s from "./Nav.module.css";

export interface Link { label: string; href: string; }

interface Props {
  product: Product;
  links: readonly Link[];
  primary: Link;
}

export default function Nav({ product, links, primary }: Props) {
  const other = sibling(product);
  const scrolled = useScrolled(8);
  return (
    <header className={cx(s.nav, scrolled && s.scrolled)} data-nav="">
      <div className={s.inner}>
        <nav className={s.family} aria-label="Products">
          <ProductMark product={product} href={href(product)} />
          <span className={s.slash} aria-hidden="true">/</span>
          <ProductMark product={other} muted href={href(other)} />
        </nav>
        <nav className={s.links} aria-label="Sections">
          {links.map((l) => <a key={l.href} href={href(product, l.href)}>{l.label}</a>)}
        </nav>
        <div className={s.actions}>
          <Button kind="ghost" href={family[product].repo} external className={s.github}>GitHub</Button>
          <Button href={primary.href}>{primary.label}</Button>
        </div>
      </div>
    </header>
  );
}
