import { withBase } from "@rspress/core/runtime";
/** 05 · SDK (Figma 29:313), developer register: the page's appearance, 60px
 *  grid, no light. The crates and the code are the repo's (crates/,
 *  cordis-view/examples/embed.rs, condensed); the code is in ../code. */
import type { CSSProperties } from "react";
import CodeWindow from "@corporis/ui/components/CodeWindow";
import Embed from "../code/embed.mdx";
import Cargo from "../code/cargo.mdx";
import s from "./Sdk.module.css";

// The SDK's crates. cordis-ui and cordis-ui-gpui are the app's chrome, not SDK.
const crates = [
  { name: "cordis-core", role: "Sessions, leases, files, errors" },
  { name: "cordis-view", role: "The view a GPUI program places" },
  { name: "cordis-ssh", role: "Transport, auth, host trust, channels" },
  { name: "cordis-local", role: "A shell on this machine" },
  { name: "cordis-tunnel", role: "Proxy CONNECT and WebSocket streams" },
  { name: "cordis-terminal", role: "Bytes to screen state" },
  { name: "cordis-files", role: "SFTP over any byte stream" },
  { name: "cordis-render", role: "Terminal state to GPU draw" },
];

export default function Sdk() {
  return (
    <section id="sdk" className={`register-dev ${s.sdk}`} aria-labelledby="sdk-title">
      <div className={`container split ${s.top}`}>
        <div className={s.words} data-reveal="">
          <p className={`${s.eyebrow} t-eyebrow`}>AGENT-FRIENDLY SDK</p>
          <h2 id="sdk-title" className={`${s.title} t-display-l`}>Give your agent<br />a real terminal.</h2>
          <p className={`${s.lede} t-body-m`}>Embed a working SSH terminal in an agent or its host app. Use cordis-core for sessions, files and errors, and add cordis-view for a native GPUI terminal. Open source under MIT.</p>
          <dl className={s.crates}>
            {crates.map((c) => (
              <div key={c.name} className={s.crate}>
                <dt>{c.name}</dt>
                <dd>{c.role}</dd>
              </div>
            ))}
          </dl>
          <p className={`${s.built} t-eyebrow`}>Built on russh · libghostty-vt · aws-lc-rs · wgpu</p>
          <a className={s.more} href={withBase("/sdk/")}>Agent SDK reference<span aria-hidden="true">→</span></a>
        </div>
        <div data-reveal="" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <CodeWindow tabs={[{ label: "examples/embed.rs", code: Embed }, { label: "Cargo.toml", code: Cargo }]} />
        </div>
      </div>
    </section>
  );
}
