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
      <Display className={s.headline} align="center" lines={["Pick up the signals", "that matter to you."]} />
      <div className={s.actions}>
        <Button size="l" href={`${family.nervi.repo}#quick-commands`} external>Get Nervi</Button>
        <Button kind="ghost" size="l" href="/docs/get-started/" arrow>Choose your surface</Button>
      </div>
      <p className={s.clone}><span>macOS menu bar</span><br /><code>{clone}</code></p>
    </section>
  );
}
