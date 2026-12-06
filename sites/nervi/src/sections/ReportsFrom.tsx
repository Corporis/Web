/** Reports from (Figma 25:226): the producers that already speak the protocol. */
import s from "./ReportsFrom.module.css";

const producers = ["Claude Code", "Codex", "Grok"];

export default function ReportsFrom() {
  return (
    <section className={`${s.reports} container`} aria-labelledby="reports-title">
      <h2 id="reports-title" className={s.label}>Reports from</h2>
      <ul className={s.names} data-reveal="">
        {producers.map((p) => <li key={p}>{p}</li>)}
        <li className={s.integration}>
          <a href="https://github.com/Corporis/Nervi/tree/master/plugins/molq">MolCrafts/MolQ</a>
        </li>
      </ul>
    </section>
  );
}
