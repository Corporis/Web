/** 08 · Get Nervi (Figma 27:476). No release yet: both actions lead to
 *  building from source; the clone line is the real one. */
import Display from "@corporis/ui/components/Display";
import Button from "@corporis/ui/components/Button";
import { family } from "@corporis/ui/family";
import Light from "../components/Light";
import Ribbon from "../components/Ribbon";
import s from "./GetNervi.module.css";

const clone = "git clone https://github.com/Corporis/Nervi && cd Nervi && ./scripts/nervi.sh --run";

export default function GetNervi() {
  return (
    <section className={`${s.get} container`} id="get" aria-label="Get Nervi">
      <Light x="22.9%" y="120px" w="29.2%" h="260px" color="var(--light-blue)" strength={0.2} />
      <Light x="47.9%" y="140px" w="29.2%" h="260px" color="var(--light-amber)" strength={0.14} />
      <div className={s.ribbon}><Ribbon live align="center" zoom={2} /></div>
      <Display className={s.headline} align="center" lines={["Put every agent", "in your menu bar."]} />
      <div className={s.actions}>
        <Button size="l" href={`${family.nervi.repo}#quick-commands`} external>Get Nervi</Button>
        <Button kind="ghost" size="l" href="/docs/" arrow>Build from source</Button>
      </div>
      <code className={s.clone}>{clone}</code>
    </section>
  );
}
