import { withBase } from "@rspress/core/runtime";
/** Hero (Figma 28:261): the promise, two actions and the Cordis window (the
 *  app's own snapshot, in the page's appearance), tilted 20° in ember light
 *  and flattening as the page scrolls. */
import Display from "@corporis/ui/components/Display";
import Button from "@corporis/ui/components/Button";
import CordisWorkspace from "@corporis/ui/components/CordisWorkspace";
import { cx } from "@corporis/ui/cx";
import { site } from "../site";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={s.hero} aria-label="Cordis">
      <div className={s.lights} aria-hidden="true">
        <span className={s.topLight} />
        <span className={cx(s.light, s.red)} />
        <span className={cx(s.light, s.ember)} />
        <span className={cx(s.light, s.amber)} />
      </div>

      <div className={`${s.copy} container`}>
        <a className={`${s.eyebrow} t-label`} href={withBase("/sdk/")}>macOS · Windows · iOS<span aria-hidden="true">·</span>Agent SDK<span aria-hidden="true">→</span></a>
        <Display as="h1" size="xl" align="center" lines={["The heartbeat of", "your remote work."]} className={s.headline} />
        <p className={`${s.subhead} t-body-l`}>{site.description}</p>
        <div className={s.actions}>
          <Button size="l" href={site.primary.href}>{site.primary.label}</Button>
          <Button size="l" kind="ghost" href="/sdk/" arrow>Explore the Agent SDK</Button>
        </div>
      </div>

      <div className={s.stage}>
        <div className={s.rise}>
          <div className={s.tilt} data-tilt="">
            <CordisWorkspace appearance="page" frame eager sizes="(max-width: 640px) 620px, min(1200px, 100vw - 2 * var(--margin))" />
          </div>
        </div>
      </div>
      <div className={s.fade} aria-hidden="true" />
    </section>
  );
}
