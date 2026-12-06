/** Shared action (Figma 02 · Button). Primary: one per view. Secondary: the
 *  alternate path. Ghost: nav and inline actions. `arrow` adds the → used by
 *  text links such as "Build from source →". */
import { withBase } from "@rspress/core/runtime";
import type { ReactNode } from "react";
import { cx } from "../cx";
import s from "./Button.module.css";

interface Props {
  href: string;
  kind?: "primary" | "secondary" | "ghost";
  size?: "m" | "l";
  arrow?: boolean;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

export default function Button({ href, kind = "primary", size = "m", arrow = false, external = false, className, children }: Props) {
  return (
    <a
      className={cx(s.button, s[kind], size === "l" && s.l, className)}
      href={href.startsWith("/") && !href.startsWith("//") ? withBase(href) : href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}{arrow && <span className={s.arrow} aria-hidden="true">→</span>}
    </a>
  );
}
