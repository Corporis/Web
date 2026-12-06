import Button from "@corporis/ui/components/Button";
import SectionHead from "../components/SectionHead";
import s from "./KeepAwake.module.css";

export default function KeepAwake() {
  return (
    <section className={`container ${s.section}`} id="keep-awake" aria-label="Keep awake on macOS">
      <div className={s.card}>
        <SectionHead
          eyebrow="Keep Awake on macOS"
          status="monitor"
          lines={["Work finishes.", "Your Mac can sleep."]}
          lede="Nervi follows your local agents and keeps your Mac awake while they work. When the last one finishes, it lets macOS sleep normally. With the optional closed-lid helper, a shut Mac can go to sleep on its own."
          displayClass={s.headline}
        />
        <Button kind="ghost" href="/docs/get-started/#keep-awake-on-macos" arrow>Set up Keep Awake</Button>
      </div>
    </section>
  );
}
