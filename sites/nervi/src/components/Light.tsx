/** Product light (Register A): a blurred ellipse of one hue behind a product
 *  frame, placed in its relatively positioned parent. Lengths are any CSS. */
import type { CSSProperties } from "react";
import { cx } from "@corporis/ui/cx";
import s from "./Light.module.css";

interface Props {
  x: string;
  y: string;
  w: string;
  h: string;
  color: string;
  /** Opacity at the centre, 0–1 (the frame's radial gradient stop). */
  strength: number;
  blur?: number;
  className?: string;
}

export default function Light({ x, y, w, h, color, strength, blur = 45, className }: Props) {
  const style = {
    left: x,
    top: y,
    width: w,
    height: h,
    "--c": `color-mix(in srgb, ${color} ${Math.round(strength * 100)}%, transparent)`,
    "--b": `${blur}px`,
  } as CSSProperties;
  return <span className={cx(s.light, className)} style={style} aria-hidden="true" />;
}
