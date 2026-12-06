/** A row of short facts under a picture: a medium title and one line each. */
import type { CSSProperties } from "react";
import { cx } from "@corporis/ui/cx";
import s from "./Captions.module.css";

interface Props {
  items: { title: string; text: string }[];
  className?: string;
}

export default function Captions({ items, className }: Props) {
  return (
    <ul className={cx(s.captions, className)} style={{ "--n": items.length } as CSSProperties}>
      {items.map((it) => (
        <li key={it.title} className={s.item}>
          <p className={s.title}>{it.title}</p>
          <p className={s.text}>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}
