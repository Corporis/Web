/** Reaches (Figma 28:395): what Cordis connects through, set as a quiet row. */
import s from "./Reaches.module.css";

const reaches = ["~/.ssh/config", "ProxyJump", "Cloudflare Tunnel", "tmux", "SFTP", "localhost"];

export default function Reaches() {
  return (
    <section className={s.reaches} aria-labelledby="reaches-title">
      <div className={`container ${s.inner}`} data-reveal="">
        <h2 id="reaches-title" className={`${s.title} t-label`}>Connects through</h2>
        <ul className={s.list}>{reaches.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>
    </section>
  );
}
