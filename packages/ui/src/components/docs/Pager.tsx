/** Previous / next cards (Figma 30:308), in the nav config's reading order. */
import { withBase } from "@rspress/core/runtime";
import { cx } from "../../cx";
import type { DocsItem } from "./config";
import s from "./Pager.module.css";

interface Props { prev?: DocsItem; next?: DocsItem; }

export default function Pager({ prev, next }: Props) {
  if (!prev && !next) return null;
  return (
    <nav className={s.pager} aria-label="Previous and next page">
      {prev ? (
        <a className={s.card} href={withBase(prev.href)} rel="prev">
          <span className={s.hint}>Previous</span>
          <span className={cx(s.name, prev.mono && s.mono)}>{prev.label}</span>
        </a>
      ) : <span />}
      {next ? (
        <a className={cx(s.card, s.next)} href={withBase(next.href)} rel="next">
          <span className={s.hint}>Next</span>
          <span className={cx(s.name, next.mono && s.mono)}>{next.label}</span>
        </a>
      ) : <span />}
    </nav>
  );
}
