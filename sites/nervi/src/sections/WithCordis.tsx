/** 07 · With Cordis (Figma 27:367): the family card, into the Cordis site.
 *  The picture is Cordis's own workspace snapshot. */
import CordisWorkspace from "@corporis/ui/components/CordisWorkspace";
import { href } from "@corporis/ui/family";
import SectionHead from "../components/SectionHead";
import Light from "../components/Light";
import s from "./WithCordis.module.css";

export default function WithCordis() {
  return (
    <section className={`${s.family} container`} aria-label="With Cordis">
      <div className={s.card} data-reveal="">
        <Light x="51.6%" y="18%" w="58.3%" h="95.5%" color="var(--cordis-ember)" strength={0.22} blur={50} />
        <div className={s.words}>
          <SectionHead
            align="start"
            eyebrow="Family"
            color="var(--cordis-ember)"
            lines={["Nervi, inside", "your terminal."]}
            lede="The SSH terminal from the same hands. Your jobs sit beside your sessions."
            className={s.head}
            displayClass={s.display}
            ledeClass={s.lede}
          />
          <a className={s.more} href={href("cordis")}>Meet Cordis<span aria-hidden="true">{" "}→</span></a>
        </div>
        <div className={s.picture}>
          <CordisWorkspace frame sizes="(max-width: 640px) 560px, 744px" />
        </div>
      </div>
    </section>
  );
}
