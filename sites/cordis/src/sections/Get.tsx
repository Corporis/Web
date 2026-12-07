/** 08 · Get Cordis (Figma 29:494). No release exists yet, so getting Cordis
 *  means building it from source (README § Building). */
import type { CSSProperties } from "react";
import Display from "@corporis/ui/components/Display";
import Button from "@corporis/ui/components/Button";
import { site } from "../site";
import appIcon from "../assets/cordis-app-icon-216.png";
import s from "./Get.module.css";

const build = "/docs/install/";

export default function Get() {
  return (
    <section id="get" className={s.get} aria-label="Get Cordis">
      <div className={`container ${s.inner}`}>
        <span className={s.light} aria-hidden="true" />
        <img className={s.icon} src={appIcon} alt="Cordis app icon" width={72} height={72} loading="lazy" decoding="async" data-reveal="" />
        <Display lines={["Your hosts.", "With you on iPhone."]} align="center" className={s.title} />
        <p className={`${s.lede} t-body-l`} data-reveal="">Save a host once. With iCloud enabled, your host library syncs between your Mac and iPhone on the same Apple Account.</p>
        <div className={s.actions} data-reveal="" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <Button size="l" href={build}>{site.primary.label}</Button>
          <Button size="l" kind="ghost" href={site.repo} external arrow>View the source</Button>
        </div>
      </div>
    </section>
  );
}
