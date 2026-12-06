import { withBase } from "@rspress/core/runtime";
/** 05 · Protocol (Figma 27:284), developer register: the page's appearance,
 *  60px grid, the three endpoints and a real snapshot POST. No glow, blur or tilt. */
import CodeWindow from "@corporis/ui/components/CodeWindow";
import { cx } from "@corporis/ui/cx";
import Report from "../code/report.mdx";
import Snapshot from "../code/snapshot.mdx";
import s from "./Protocol.module.css";

const endpoints = [
  { method: "POST", path: "/v1/hook", text: "raw producer events" },
  { method: "POST", path: "/v1/snapshot", text: "open snapshot contract" },
  { method: "GET", path: "/v1/stream", text: "SSE frames for surfaces" },
];

export default function Protocol() {
  return (
    <section className={`${s.protocol} register-dev`} id="protocol" aria-labelledby="protocol-title">
      <div className={`container ${s.split}`}>
        <div className={s.words}>
          <p className={`t-eyebrow ${s.kicker}`}>FOR BUILDERS{" / "}PROTOCOL v2</p>
          <h2 id="protocol-title" className={s.title}>Anything that<br />can POST.</h2>
          <p className={s.lede}>One loopback endpoint. Hooks are fail-open and never block the agent.</p>
          <dl className={s.endpoints}>
            {endpoints.map((e) => (
              <div key={e.path} className={s.endpoint}>
                <dt><span className={cx(s.method, e.method === "GET" ? s.get : s.post)}>{e.method}</span> <code className={s.path}>{e.path}</code></dt>
                <dd>{e.text}</dd>
              </div>
            ))}
          </dl>
          <a className={s.more} href={withBase("/docs/ingest-api/")}>Protocol reference<span aria-hidden="true">{" "}→</span></a>
        </div>
        <CodeWindow tabs={[{ label: "report.sh", code: Report }, { label: "snapshot.json", code: Snapshot }]} />
      </div>
    </section>
  );
}
