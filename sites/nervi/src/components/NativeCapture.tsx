/** Matching menu-bar and panel snapshots captured by Nervi itself.
 * A single index swaps both images. No UI or status is drawn in the browser. */
import { useEffect, useState } from "react";
import { cx } from "@corporis/ui/cx";
import ribbon1 from "../assets/app/ribbon-1.png";
import ribbon4 from "../assets/app/ribbon-4.png";
import ribbon6 from "../assets/app/ribbon-6.png";
import panel1 from "../assets/app/panel-paired-1-dark.png";
import panel4 from "../assets/app/panel-paired-4-dark.png";
import panel6 from "../assets/app/panel-paired-6-dark.png";
import s from "./NativeCapture.module.css";

const frames = [
  { count: 6, ribbon: ribbon6, panel: panel6, panelHeight: 474 },
  { count: 1, ribbon: ribbon1, panel: panel1, panelHeight: 170 },
  { count: 4, ribbon: ribbon4, panel: panel4, panelHeight: 352 },
];

export default function NativeCapture({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % frames.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <figure className={cx(s.capture, className)}>
      <div className={s.frames}>
        {frames.map(({ count, ribbon, panel, panelHeight }, index) => (
          <div
            key={count}
            className={cx(s.frame, index !== active && s.inactive)}
            aria-hidden={index !== active}
            data-capture-jobs={count}
          >
            <img className={s.ribbon} src={ribbon} width={240} height={36} alt="" decoding="async" />
            <img className={s.panel} src={panel} width={920} height={panelHeight} alt={`Nervi status panel with ${count} sample ${count === 1 ? "job" : "jobs"}.`} decoding="async" />
          </div>
        ))}
      </div>
      <figcaption className={s.caption}>
        <span>Captured from Nervi for macOS</span>
        <button type="button" onClick={() => setPlaying((current) => !current)}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={() => {
          setPlaying(false);
          setActive((current) => (current + 1) % frames.length);
        }}>Next state</button>
      </figcaption>
    </figure>
  );
}
