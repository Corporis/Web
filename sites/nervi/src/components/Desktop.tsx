/** The Mac the hero shows (Figma 23:543): menu bar with the Nervi ribbon open,
 *  a terminal waiting on an approval, and the Nervi panel. Drawn on a 1200-pt
 *  canvas that scales with its own width (--u is one point). `intro` plays
 *  the hero's entrance (Figma 32:207); `height` stretches the canvas; `bare`
 *  drops the screen's own frame when a window already frames it. */
import type { CSSProperties } from "react";
import NerviPanel from "@corporis/ui/components/NerviPanel";
import { cx } from "@corporis/ui/cx";
import Ribbon from "./Ribbon";
import s from "./Desktop.module.css";

interface Props {
  intro?: boolean;
  height?: number;
  bare?: boolean;
  className?: string;
}

const menus = ["Shell", "Edit", "View", "Window", "Help"];
type Tone = "path" | "bright" | "dim" | "ask";
const terminal: ([Tone, string] | null)[] = [
  ["path", "~/work/edge  main"],
  ["bright", "❯ claude"],
  null,
  ["dim", "● Reading deploy/health.rs"],
  ["dim", "● cargo test -p edge-health  ✓ 41 passed"],
  null,
  ["bright", "Bash(kubectl rollout status deploy/edge)"],
  ["bright", "Do you want to proceed?"],
  ["ask", "❯ 1. Yes"],
  ["dim", "  2. No, and tell Claude what to do"],
];

export default function Desktop({ intro = false, height = 580.5, bare = false, className }: Props) {
  let printed = 0;
  return (
    <div className={cx(s.desktop, intro && s.intro, className)} style={{ "--h": height } as CSSProperties} aria-hidden="true">
      <div className={cx(s.screen, bare && s.bare)}>
        <div className={s.menubar}>
          <span className={s.app}>Terminal</span>
          {menus.map((m) => <span key={m}>{m}</span>)}
          <span className={s.statusItem}><Ribbon live /></span>
          <span className={s.clock}>Sun 6 Dec{" "} 12:51</span>
        </div>

        <div className={s.terminal}>
          <span className={cx(s.light, s.red)} /><span className={cx(s.light, s.yellow)} /><span className={cx(s.light, s.green)} />
          <div className={s.lines}>
            {terminal.map((l, i) => l
              ? <span key={i} className={cx(s.ln, s[l[0]])} style={{ "--i": printed++ } as CSSProperties}>{l[1]}</span>
              : <span key={i} className={s.ln}> </span>)}
          </div>
        </div>

        <div className={s.panelWrap}><NerviPanel /></div>
      </div>
    </div>
  );
}
