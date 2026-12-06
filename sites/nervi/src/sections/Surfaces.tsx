/** 03 · Surfaces (Figma 25:339): one stream, four surfaces; the switcher swaps
 *  the picture. tmux and VS Code are the apps' own snapshots; Cordis has no
 *  snapshot with the Nervi plugin open yet, so its tab shows the Cordis
 *  workspace snapshot the plugin runs in. */
import { useRef, useState, type KeyboardEvent } from "react";
import AppShot from "@corporis/ui/components/AppShot";
import CordisWorkspace from "@corporis/ui/components/CordisWorkspace";
import { nextTab } from "@corporis/ui/scripts/tabs";
import SectionHead from "../components/SectionHead";
import Captions from "../components/Captions";
import Light from "../components/Light";
import Desktop from "../components/Desktop";
import tmuxCapture from "../assets/app/tmux-dark.png";
import vscodeCapture from "../assets/app/vscode-dark.png";
import s from "./Surfaces.module.css";

const surfaces = [
  { id: "menu-bar", label: "Menu bar", text: "A ribbon of colour, a panel on click." },
  { id: "tmux", label: "tmux", text: "A status-line segment and a picker." },
  { id: "vscode", label: "VS Code", text: "Activity Bar view and a status item." },
  { id: "cordis", label: "Cordis", text: "A plugin beside your SSH sessions." },
];
const INITIAL = 1; // tmux, as in the design
const SIZES = "(max-width: 944px) calc(100vw - 2 * var(--margin)), 864px";

function Picture({ id }: { id: string }) {
  switch (id) {
    case "menu-bar":
      return <div className={s.fill}><Desktop height={755} bare /></div>;
    case "tmux":
      return (
        <img
          className={s.cover}
          src={tmuxCapture}
          alt="The Nervi tmux surface: a sidebar of jobs grouped by machine, with the selected job's prompt below it."
          width={1712}
          height={960}
          sizes={SIZES}
          loading="lazy"
          decoding="async"
        />
      );
    case "vscode":
      return (
        <AppShot
          className={s.shot}
          shot={{ src: vscodeCapture, width: 2560, height: 1600 }}
          alt="The Nervi view in VS Code: jobs grouped by machine in the side bar, and a status bar item for the job waiting on you."
          lights={{ x: 18, y: 18 }}
          sizes={SIZES}
        />
      );
    default:
      return <CordisWorkspace className={s.shot} sizes={SIZES} />;
  }
}

export default function Surfaces() {
  const [active, setActive] = useState(INITIAL);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: KeyboardEvent, i: number): void => {
    const next = nextTab(event.key, i, surfaces.length);
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className={`chapter container ${s.surfaces}`} id="surfaces" aria-label="Surfaces">
      <SectionHead
        eyebrow="Surfaces"
        status="running"
        lines={["One stream.", "Every surface."]}
        lede="One stream from the hub. Every surface shows the same jobs."
      />

      <div className={s.switcher}>
        <div className={s.segmented} role="tablist" aria-label="Surfaces">
          {surfaces.map((sf, i) => (
            <button
              key={sf.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              className={s.tab}
              id={`surface-tab-${sf.id}`}
              aria-controls={`surface-${sf.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >{sf.label}</button>
          ))}
        </div>

        <div className={s.showcase} data-reveal="">
          <Light x="12.5%" y="27%" w="75%" h="69%" color="var(--light-stream)" strength={0.16} blur={50} />
          <div className={s.window}>
            {surfaces.map((sf, i) => (
              <div key={sf.id} className={s.pane} role="tabpanel" id={`surface-${sf.id}`} aria-labelledby={`surface-tab-${sf.id}`} hidden={i !== active}>
                <Picture id={sf.id} />
              </div>
            ))}
          </div>
          <span className={s.fade} aria-hidden="true" />
        </div>
      </div>

      <Captions className={s.captions} items={surfaces.map((sf) => ({ title: sf.label, text: sf.text }))} />
    </section>
  );
}
