/** Status dot (Figma 02). The six states are product meaning, never decoration. */
import type { CSSProperties } from "react";
import { cx } from "../cx";
import s from "./StatusDot.module.css";

export type Status = "problem" | "attention" | "running" | "monitor" | "success" | "idle";

interface Props { status: Status; size?: number; className?: string; }

export default function StatusDot({ status, size = 8, className }: Props) {
  const style = { "--c": `var(--status-${status})`, "--s": `${size}px` } as CSSProperties;
  return <span className={cx(s.dot, className)} style={style} aria-hidden="true" />;
}
