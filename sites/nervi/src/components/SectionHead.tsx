/** A chapter's opening: status-dot eyebrow, two-line display, one-line lede.
 *  `displayClass` and `ledeClass` let a chapter resize its own lines. */
import Eyebrow from "@corporis/ui/components/Eyebrow";
import Display from "@corporis/ui/components/Display";
import type { Status } from "@corporis/ui/components/StatusDot";
import { cx } from "@corporis/ui/cx";
import s from "./SectionHead.module.css";

interface Props {
  eyebrow: string;
  status?: Status;
  color?: string;
  lines: string[];
  lede?: string;
  align?: "start" | "center";
  className?: string;
  displayClass?: string;
  ledeClass?: string;
}

export default function SectionHead({ eyebrow, status, color, lines, lede, align = "center", className, displayClass, ledeClass }: Props) {
  return (
    <header className={cx(s.head, align === "center" && s.center, className)}>
      <Eyebrow status={status} color={color}>{eyebrow}</Eyebrow>
      <Display lines={lines} align={align} className={displayClass} />
      {lede && <p className={cx("lede", s.lede, ledeClass)}>{lede}</p>}
    </header>
  );
}
