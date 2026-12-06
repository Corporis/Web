/** 01 · tmux (Figma 28:404): the inspector lists a host's tmux sessions and
 *  windows; picking one attaches the tab's own shell, and tmux draws its own
 *  status line. The picture is the app's snapshot (`cordis.sh --snapshot`). */
import AppShot from "@corporis/ui/components/AppShot";
import { CORDIS_LIGHTS } from "@corporis/ui/components/CordisWorkspace";
import FeatureText from "../components/FeatureText";
import Glass from "../components/Glass";
import tmuxMenu from "../assets/app/tmux-menu-dark.png";

export default function Tmux() {
  return (
    <section id="workspace" className="chapter" aria-label="tmux">
      <div className="container split">
        <FeatureText
          eyebrow="tmux"
          dot="var(--ember)"
          lines={["tmux,", "one click away."]}
          lede="Pick a session in the inspector. The tab’s own shell attaches."
          claims={["Attaches only at a real prompt.", "Scrollback is tmux’s own copy mode.", "Reconnects to the same session."]}
        />
        <Glass light="var(--ember)">
          <AppShot
            shot={{ src: tmuxMenu, width: 1800, height: 1120 }}
            alt="Cordis attached to the tmux session train on gpu-box: its windows python, squeue and gpu in the inspector, and tmux's own status line below the terminal."
            lights={CORDIS_LIGHTS}
            sizes="(max-width: 1100px) calc(100vw - 2 * var(--margin)), 700px"
          />
        </Glass>
      </div>
    </section>
  );
}
