/** Section eyebrow: a softly glowing dot and a short label ("• Surfaces").
 *  The dot is a status hue (`status`) or any CSS colour (`color`). */
import type { CSSProperties, ReactNode } from "react";
import type { Status } from "./StatusDot";
import s from "./Eyebrow.module.css";

interface Props { status?: Status; color?: string; children: ReactNode; }

export default function Eyebrow({ status, color, children }: Props) {
  const c = status ? `var(--status-${status})` : color;
  return (
    <p className={s.eyebrow}>
      {c && <span className={s.dot} style={{ "--c": c } as CSSProperties} aria-hidden="true" />}
      <span>{children}</span>
    </p>
  );
}
