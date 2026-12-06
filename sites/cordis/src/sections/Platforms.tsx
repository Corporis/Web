/** 06 · Platforms (Figma 29:389): where Cordis runs, said plainly. */
import StatusDot, { type Status } from "@corporis/ui/components/StatusDot";
import FeatureText from "../components/FeatureText";
import s from "./Platforms.module.css";

const platforms: { name: string; status: Status; state: string; note: string }[] = [
  { name: "macOS", status: "success", state: "Ships", note: "Everything above." },
  { name: "Windows", status: "attention", state: "In progress", note: "Chrome runs. Terminal next." },
  { name: "Everything else", status: "idle", state: "Not decided", note: "No dates." },
];

export default function Platforms() {
  return (
    <section className={`chapter ${s.platforms}`} aria-label="Platforms">
      <div className={`container split ${s.top}`}>
        <FeatureText eyebrow="Platforms" dot="var(--status-success)" lines={["Mac today.", "Windows next."]} />
        <dl data-reveal="">
          {platforms.map((p) => (
            <div key={p.name} className={s.row}>
              <dt className={s.name}>{p.name}</dt>
              <dd className={s.state}><StatusDot status={p.status} size={6} />{p.state}</dd>
              <dd className={`${s.note} t-body-s`}>{p.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
