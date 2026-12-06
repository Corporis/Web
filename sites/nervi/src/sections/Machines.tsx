/** 04 · Machines (Figma 27:226): one hub per machine, the local hub subscribed over
 *  SSH. Lines draw in (450ms, 180ms apart), then packets flow home (1s). */
import type { CSSProperties } from "react";
import StatusDot, { type Status } from "@corporis/ui/components/StatusDot";
import { cx } from "@corporis/ui/cx";
import SectionHead from "../components/SectionHead";
import Captions from "../components/Captions";
import Light from "../components/Light";
import s from "./Machines.module.css";

const remotes: { name: string; detail: string; dots: Status[]; offline?: boolean }[] = [
  { name: "gpu-box", detail: "nervi-hub  ·  2 jobs", dots: ["attention", "running"] },
  { name: "ci", detail: "nervi-hub  ·  2 jobs", dots: ["monitor", "idle"] },
  { name: "edge", detail: "last snapshot kept", dots: ["problem"], offline: true },
];
const facts = [
  { title: "One authority per machine", text: "Agents and tools report to their local hub." },
  { title: "A dropped machine stays", text: "Its last snapshot stays, marked offline." },
  { title: "Nothing installed for you", text: "You install nervi-hub. Nervi copies nothing." },
];
const wires = [s.h1, s.trunk, s.b1, s.b2, s.b3];

export default function Machines() {
  return (
    <section className={`chapter container ${s.machines}`} id="machines" aria-label="Machines">
      <SectionHead
        eyebrow="Machines"
        status="success"
        lines={["Follow the signals", "across machines."]}
        lede="Subscribe to the machines you choose over SSH. See their signals in tmux, VS Code, Cordis, or the macOS menu bar."
      />

      <div className={s.stage}>
        <Light x="3.33%" y="80px" w="43.3%" h="300px" color="var(--light-green)" strength={0.1} />
        <Light x="53.3%" y="40px" w="43.3%" h="360px" color="var(--light-stream)" strength={0.1} />

        <figure className={s.diagram} data-reveal="">
          <figcaption className="sr-only">
            The local machine (studio) runs nervi-hub on 127.0.0.1:17890 and subscribes over SSH to the hubs on gpu-box and ci;
            edge is offline and its last snapshot is kept.
          </figcaption>

          <div className={s.local} aria-hidden="true">
            <div className={s.node}>
              <p className={s.name}>Local hub · studio</p>
              <p className={s.mono}>nervi-hub{" "}127.0.0.1:17890</p>
              <p className={s.dots}><StatusDot status="running" size={7} /><StatusDot status="success" size={7} /><StatusDot status="idle" size={7} /></p>
              <p className={cx(s.mono, s.surfaces)}>→ tmux · VS Code · Cordis · menu bar</p>
            </div>
            <p className={cx(s.mono, s.note)}>ssh LocalForward<br />/v1/stream?localOnly=true</p>
          </div>

          <div className={s.wires} aria-hidden="true">
            <span className={cx(s.label, s.mono)}>subscribe</span>
            {wires.map((w, n) => <span key={n} className={cx(s.line, w)} style={{ "--n": n } as CSSProperties} />)}
            <span className={cx(s.packet, s.p1)} />
            <span className={cx(s.packet, s.p2)} />
          </div>

          <div className={s.remotes} aria-hidden="true">
            {remotes.map((r) => (
              <div key={r.name} className={cx(s.node, r.offline && s.offline)}>
                <p className={s.name}>{r.name}{r.offline && <span className={s.mono}>offline</span>}</p>
                <p className={s.mono}>{r.detail}</p>
                <p className={s.dots}>{r.dots.map((d) => <StatusDot key={d} status={d} size={7} />)}</p>
              </div>
            ))}
          </div>
        </figure>
      </div>

      <Captions className={s.captions} items={facts} />
    </section>
  );
}
