/** Hero (Figma 23:508): the promise, two actions and a macOS example,
 *  tilted 20° and flattening over the first 600px of scroll. */
import Display from "@corporis/ui/components/Display";
import Button from "@corporis/ui/components/Button";
import Desktop from "../components/Desktop";
import Light from "../components/Light";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <span className={s.topLight} aria-hidden="true" />
      <div className={s.lights} aria-hidden="true">
        <Light className={s.glowIn} x="6.94%" y="478px" w="38.9%" h="300px" color="var(--light-blue)" strength={0.26} blur={30} />
        <Light className={s.glowIn} x="26.39%" y="478px" w="33.3%" h="300px" color="var(--light-violet)" strength={0.18} blur={30} />
        <Light className={s.glowIn} x="41.67%" y="478px" w="36.1%" h="300px" color="var(--light-amber)" strength={0.14} blur={30} />
        <Light className={s.glowIn} x="58.33%" y="478px" w="33.3%" h="300px" color="var(--light-green)" strength={0.12} blur={30} />
      </div>

      <div className={`${s.copy} container`}>
        <a className={s.eyebrow} href="#get">Nervi 0.1{" · "}Build from source{" "}→</a>
        <div id="hero-title" className={s.title}><Display as="h1" size="xl" align="center" lines={["A nervous system", "for your work."]} className={s.display} /></div>
        <p className={s.sub}>Subscribe to signals from agents, builds, and batch jobs. Anything that speaks the open Nervi protocol can report in.</p>
        <div className={s.actions}>
          <Button size="l" href="#get">Get Nervi</Button>
          <Button kind="ghost" size="l" href="/docs/" arrow>Read the docs</Button>
        </div>
      </div>

      <div className={`${s.stage} container`}>
        <div className={s.tilt} data-tilt="">
          <Desktop intro className={s.desktop} />
        </div>
      </div>
      <span className={s.fade} data-tilt="" aria-hidden="true" />
    </section>
  );
}
