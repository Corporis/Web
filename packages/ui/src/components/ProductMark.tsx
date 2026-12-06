/** Family switcher atom (Figma 02 · Product mark). The current product is
 *  active; its sibling stays visible but muted, so every page links to both. */
import nerviMark from "../assets/nervi-mark-72.png";
import cordisMark from "../assets/cordis-mark-72.png";
import { cx } from "../cx";
import { family, type Product } from "../family";
import s from "./ProductMark.module.css";

interface Props {
  product: Product;
  muted?: boolean;
  href?: string;
  size?: number;
  className?: string;
}

export default function ProductMark({ product, muted = false, href, size = 20, className }: Props) {
  const src = product === "nervi" ? nerviMark : cordisMark;
  const Tag = href ? "a" : "span";
  return (
    <Tag className={cx(s.mark, muted && s.muted, className)} href={href}>
      <img className={s.img} src={src} alt="" width={size} height={size} loading="lazy" decoding="async" />
      <span>{family[product].name}</span>
    </Tag>
  );
}
