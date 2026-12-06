/** A feature's words (Figma 01/03/06 text column): eyebrow, two-line display,
 *  lede and the ember-dashed claims. Centred for the full-width chapters. */
import type { CSSProperties } from "react";
import Eyebrow from "@corporis/ui/components/Eyebrow";
import Display from "@corporis/ui/components/Display";
import { cx } from "@corporis/ui/cx";
import s from "./FeatureText.module.css";

interface Props {
  eyebrow: string;
  dot: string;
  lines: string[];
  lede?: string;
  claims?: string[];
  align?: "start" | "center";
}

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function FeatureText({ eyebrow, dot, lines, lede, claims = [], align = "start" }: Props) {
  return (
    <div className={cx(s.feature, align === "center" && s.center)}>
      <div data-reveal=""><Eyebrow color={dot}>{eyebrow}</Eyebrow></div>
      <Display lines={lines} align={align} />
      {lede && <p className={cx(s.lede, "t-body-l")} data-reveal="" style={delay(120)}>{lede}</p>}
      {claims.length > 0 && (
        <ul className={cx(s.claims, "t-body-m")} data-reveal="" style={delay(200)}>
          {claims.map((c) => <li key={c}>{c}</li>)}
        </ul>
      )}
    </div>
  );
}
