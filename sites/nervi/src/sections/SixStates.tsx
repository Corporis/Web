/** 01 · Six states (Figma 25:235): the six statuses beside the panel that shows them. */
import type { CSSProperties } from "react";
import StatusDot, { type Status } from "@corporis/ui/components/StatusDot";
import NerviPanel from "@corporis/ui/components/NerviPanel";
import { cx } from "@corporis/ui/cx";
import SectionHead from "../components/SectionHead";
import Light from "../components/Light";
import s from "./SixStates.module.css";

const states: { status: Status; name: string; text: string; on?: boolean }[] = [
  { status: "problem", name: "Problem", text: "Failed, or cannot continue" },
  { status: "attention", name: "Needs you", text: "Approval or input, or stuck", on: true },
  { status: "running", name: "Running", text: "In flight" },
  { status: "monitor", name: "Monitor", text: "Watching a background stream" },
  { status: "success", name: "Completed", text: "Finished this turn" },
  { status: "idle", name: "Ready / idle", text: "Ready, quiet" },
];

export default function SixStates() {
  return (
    <section className="chapter container" id="states" aria-label="Six states">
      <div className={s.split}>
        <div className={s.words}>
          <SectionHead
            align="start"
            eyebrow="Status"
            status="attention"
            lines={["Six states.", "Nothing else to read."]}
            lede="Each job is in one of six states. The colour tells you whether to look."
            displayClass={s.display}
          />
          <ul className={s.states} data-reveal="">
            {states.map((st) => (
              <li key={st.status} className={cx(s.state, st.on && s.on)} style={{ "--c": `var(--status-${st.status})` } as CSSProperties}>
                <StatusDot status={st.status} className={s.dot} />
                <span className={s.name}>{st.name}</span>
                <span className={s.text}>{st.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.visual} data-reveal="">
          <Light x="-7.5%" y="10%" w="115%" h="95%" color="var(--light-amber)" strength={0.38} />
          <div className={s.glass}>
            <NerviPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
