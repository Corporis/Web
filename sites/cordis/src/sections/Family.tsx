/** 07 · With Nervi (Figma 29:415): the family card, Nervi's status panel lit
 *  in its own colours, linking across to the Nervi site. */
import Eyebrow from "@corporis/ui/components/Eyebrow";
import Display from "@corporis/ui/components/Display";
import NerviPanel from "@corporis/ui/components/NerviPanel";
import { href } from "@corporis/ui/family";
import s from "./Family.module.css";

export default function Family() {
  return (
    <section className={s.family} aria-label="Family">
      <div className="container">
        <div className={s.card} data-reveal="">
          <div className={s.lights} aria-hidden="true"><span className={s.blue} /><span className={s.amber} /></div>
          <div className={s.words}>
            <Eyebrow color="var(--files-blue)">Family</Eyebrow>
            <Display lines={["Your agents,", "one glance away."]} className={s.title} />
            <p className={`${s.lede} t-body-m`}>Your agents in the menu bar — and beside your sessions.</p>
            <a className={s.more} href={href("nervi")}>Meet Nervi<span aria-hidden="true">→</span></a>
          </div>
          <div className={s.panel}><NerviPanel /></div>
        </div>
      </div>
    </section>
  );
}
