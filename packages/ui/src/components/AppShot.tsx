/** A snapshot the app drew of itself (CLAUDE.md rule 3), at its own aspect
 *  ratio. macOS draws the window buttons, not the app, so the snapshot's top
 *  left is empty; `lights` puts the three traffic lights back there, placed
 *  in the snapshot's points so they scale with it. A `{ dark, light }` pair
 *  follows the page's appearance. */
import type { CSSProperties } from "react";
import { cx } from "../cx";
import s from "./AppShot.module.css";

export interface Snapshot {
  src: string;
  /** Pixels of the PNG. */
  width: number;
  height: number;
}

interface Props {
  shot: Snapshot | { dark: Snapshot; light: Snapshot };
  alt: string;
  /** Pixels per point: the apps draw their snapshots at 2×. */
  scale?: number;
  /** Centre of the close button, in points from the top left; false: none. */
  lights?: { x: number; y: number } | false;
  /** Draw the window's edge: hairline, rounded corners and its shadow. */
  frame?: boolean;
  sizes?: string;
  eager?: boolean;
  className?: string;
}

const LIGHT_PT = 12;
const LIGHT_PITCH_PT = 20;

export default function AppShot({ shot, alt, scale = 2, lights = false, frame = false, sizes, eager = false, className }: Props) {
  const pair = "dark" in shot ? shot : null;
  const base = pair ? pair.dark : (shot as Snapshot);
  const style = {
    aspectRatio: `${base.width} / ${base.height}`,
    "--w": base.width / scale,
    "--h": base.height / scale,
    ...(lights ? { "--lx": lights.x, "--ly": lights.y, "--ld": LIGHT_PT, "--lp": LIGHT_PITCH_PT } : {}),
  } as CSSProperties;
  const img = (sn: Snapshot, which?: "dark" | "light") => (
    <img
      className={cx(s.img, which && s[which])}
      src={sn.src}
      alt={which === "light" ? "" : alt}
      width={sn.width}
      height={sn.height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
  return (
    <div className={cx(s.shot, frame && s.frame, className)} style={style}>
      {pair ? <>{img(pair.dark, "dark")}{img(pair.light, "light")}</> : img(base)}
      {lights && (
        <span className={s.lights} aria-hidden="true">
          <span className={s.close} /><span className={s.minimize} /><span className={s.zoom} />
        </span>
      )}
    </div>
  );
}
