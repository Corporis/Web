/** Nervi's status panel as the app draws it: the PNGs that
 *  `./scripts/nervi.sh --snapshot` renders from the app's own views over the
 *  hub's sample jobs (regenerate there, copy into `assets/app/nervi/`). The
 *  light picture shows in the light appearance. Width follows the host:
 *  `--panel-u` is CSS px per 340-pt panel unit, as the layouts size it. */
import dark from "../assets/app/nervi/panel-dark.png";
import light from "../assets/app/nervi/panel-light.png";
import expanded from "../assets/app/nervi/panel-expanded-dark.png";
import { cx } from "../cx";
import s from "./NerviPanel.module.css";

interface Props {
  /** `expanded` shows the details of the job that needs you. */
  expanded?: boolean;
  className?: string;
}

const ALT = "Nervi's status panel: one job possibly stuck, one waiting on you, three running, one finished.";
const SIZES = "(max-width: 640px) 90vw, 560px";

export default function NerviPanel({ expanded: isExpanded = false, className }: Props) {
  return (
    <div className={cx(s.panel, className)}>
      {isExpanded
        ? <img className={s.img} src={expanded} alt={ALT} width={920} height={720} sizes={SIZES} loading="lazy" decoding="async" />
        : <>
            <img className={cx(s.img, s.dark)} src={dark} alt={ALT} width={920} height={474} sizes={SIZES} loading="lazy" decoding="async" />
            <img className={cx(s.img, s.light)} src={light} alt="" width={920} height={474} sizes={SIZES} loading="lazy" decoding="async" />
          </>}
    </div>
  );
}
