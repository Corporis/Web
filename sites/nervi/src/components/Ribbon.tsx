/** The menu-bar ribbon as Nervi.app draws it (see `scripts/ribbon.ts`): solid
 *  status bands, each breathing at its own pace, a light gliding along the
 *  strip. Sized in ribbon points: `--ribbon-u` (CSS px per point) from the
 *  host. `live` steps through sample summaries; `jobs` pins one summary. */
import { useEffect } from "react";
import { mountRibbons, type StatusClass } from "../scripts/ribbon";
import s from "./Ribbon.module.css";

interface Props {
  live?: boolean;
  jobs?: StatusClass[];
  align?: "end" | "center";
  /** Extra resolution for large renders (multiplies device pixels). */
  zoom?: number;
}

/** mountRibbons wires every ribbon on the page at once; the first to mount
 *  runs it, after the whole page is in the document. */
let wired = false;

export default function Ribbon({ live = false, jobs, align = "end", zoom = 1 }: Props) {
  useEffect(() => {
    if (wired) return;
    wired = true;
    mountRibbons();
  }, []);
  return (
    <canvas
      className={s.ribbon}
      data-ribbon=""
      data-live={live ? "" : undefined}
      data-jobs={jobs ? JSON.stringify(jobs) : undefined}
      data-align={align}
      data-zoom={zoom}
      aria-hidden="true"
    />
  );
}
