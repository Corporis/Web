/** Display headline: two lines, the second in the white → grey gradient, words
 *  rising in on first view. Each word is its own span, delayed so it starts
 *  when the previous one is 40% in (motion.css plays them under html.motion). */
import type { CSSProperties } from "react";
import { cx } from "../cx";
import s from "./Display.module.css";

interface Props {
  lines: string[];
  as?: "h1" | "h2";
  size?: "xl" | "l";
  align?: "start" | "center";
  id?: string;
  className?: string;
}

const WORD_MS = 700;
const STEP_MS = WORD_MS * 0.4;

export default function Display({ lines, as: Tag = "h2", size = "l", align = "start", id, className }: Props) {
  let word = 0;
  return (
    <Tag id={id} className={cx(s.display, `t-display-${size}`, align === "center" && s.center, className)} data-words="">
      {lines.map((line, i) => (
        <span key={i} className={cx(s.line, i > 0 && "gradient-text")}>
          {line.split(/(\s+)/).filter(Boolean).map((part, j) =>
            /^\s+$/.test(part)
              ? part
              : <span key={j} className="word" style={{ transitionDelay: `${Math.round(word++ * STEP_MS)}ms` } as CSSProperties}>{part}</span>,
          )}
        </span>
      ))}
    </Tag>
  );
}
