/** A note beside the prose (Figma 30:291 / 30:393): a bar and a tint in the
 *  product's accent, which the Docs layout sets as --docs-accent. */
import type { ReactNode } from "react";
import s from "./Callout.module.css";

interface Props { title: string; children: ReactNode; }

export default function Callout({ title, children }: Props) {
  return (
    <aside className={s.callout}>
      <span className={s.bar} aria-hidden="true" />
      <div className={s.text}>
        <p className={s.title}>{title}</p>
        <div className={s.body}>{children}</div>
      </div>
    </aside>
  );
}
