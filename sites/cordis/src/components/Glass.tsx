/** Glass frame for product pictures outside the hero (Register A): a faint
 *  pane on a 20px radius, the product's light blurred behind it, and the
 *  window inside it under a 19-point band, on the 700-point design grid. */
import type { CSSProperties, ReactNode } from "react";
import s from "./Glass.module.css";

interface Props {
  /** The light behind the frame, e.g. "var(--ember)". */
  light: string;
  children: ReactNode;
}

export default function Glass({ light, children }: Props) {
  return (
    <div className={`${s.wrap} glow`} style={{ "--light": light } as CSSProperties} data-reveal="">
      <div className={s.glass}>
        <div className={s.pane}>{children}</div>
      </div>
    </div>
  );
}
