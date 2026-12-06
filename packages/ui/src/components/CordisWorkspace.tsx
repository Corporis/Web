/** The Cordis workspace as the app draws it (`./scripts/cordis.sh
 *  --snapshot`, copied into `assets/app/cordis/`): a tmux session split in
 *  three, the tmux sessions in the inspector. `appearance="page"` follows the
 *  site's appearance with the light snapshot; the default stays dark. */
import AppShot, { type Snapshot } from "./AppShot";
import dark from "../assets/app/cordis/workspace-hero-dark.png";
import light from "../assets/app/cordis/workspace-hero-light.png";

const DARK: Snapshot = { src: dark, width: 2560, height: 1520 };
const LIGHT: Snapshot = { src: light, width: 2560, height: 1520 };
/** Cordis keeps AppKit's own buttons in its 32-pt tab strip. */
export const CORDIS_LIGHTS = { x: 14, y: 16 };

interface Props {
  appearance?: "dark" | "page";
  eager?: boolean;
  sizes?: string;
  frame?: boolean;
  className?: string;
}

export default function CordisWorkspace({ appearance = "dark", eager, sizes, frame, className }: Props) {
  return (
    <AppShot
      shot={appearance === "page" ? { dark: DARK, light: LIGHT } : DARK}
      alt="Cordis: a tmux session on gpu-box split in three panes, with the host's tmux sessions in the inspector."
      lights={CORDIS_LIGHTS}
      eager={eager}
      frame={frame}
      sizes={sizes}
      className={className}
    />
  );
}
